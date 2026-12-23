import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['app', 'components', 'data', 'lib', 'styles', 'public'];
const SCAN_ROOT_FILES = ['README.md', 'next.config.ts', 'AGENTS.md'];
const INCLUDE_OUT = fs.existsSync(path.join(ROOT, 'out'));
if (INCLUDE_OUT) {
  SCAN_DIRS.push('out');
}

const TEXT_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.css',
  '.html',
  '.xml',
  '.txt',
  '.json',
  '.svg',
  '.md',
]);

const SAFE_PUBLIC_EXTENSIONS = new Set(['.svg', '.png', '.webp', '.ico']);
const SAFE_PUBLIC_FILENAMES = new Set(['.nojekyll', 'robots.txt']);

const FORBIDDEN_PUBLIC_SEGMENTS = [
  'internship',
  'extra',
  'online course',
  'photo high quality',
  'my-avatar',
  'vj.pdf',
  'og-vj',
  'favicon-vp',
];

const ALLOW_RESUME_PDF = process.env.ALLOW_RESUME_PDF === 'true';

// Optional comma-separated denylist injected in CI/local env so real PII is never committed here.
const ENV_DENYLIST = (process.env.PRIVACY_DENYLIST ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter((s) => s.length >= 2);

const CONTENT_PATTERNS = [
  {
    name: 'mailto link',
    regex: /mailto:/gi,
  },
  {
    name: 'non-placeholder email address',
    // Allows synthetic RFC 2606 *.example placeholders inside form hints/docs.
    regex: /[a-zA-Z0-9._%+-]+@(?!example\b|company\.example\b|yourdomain\.example\b)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
  },
  {
    name: 'international phone number (+XX ...)',
    regex: /\+\d{1,3}[\s-]?\d{4,5}[\s-]?\d{4,6}\b/g,
  },
  {
    name: 'legacy personal asset reference',
    regex: /\b(VJ\.pdf|og-vj\.png|favicon-vp\.svg|photo high quality\.jpeg)\b/gi,
  },
  {
    name: 'disallowed role label',
    regex: /ai\s*(?:&|&amp;|and)\s*software\s*engineer/gi,
  },
];

function walkFiles(dirPath, collected = []) {
  if (!fs.existsSync(dirPath)) return collected;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, collected);
    } else if (entry.isFile()) {
      collected.push(full);
    }
  }
  return collected;
}

const findings = [];

// 1. Strict allowlist audit on public/
const publicDir = path.join(ROOT, 'public');
for (const file of walkFiles(publicDir)) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const lowerRel = rel.toLowerCase();
  const base = path.basename(file).toLowerCase();
  const ext = path.extname(file).toLowerCase();

  for (const forbidden of FORBIDDEN_PUBLIC_SEGMENTS) {
    if (lowerRel.includes(forbidden)) {
      findings.push(`${rel}: forbidden personal asset path segment "${forbidden}"`);
    }
  }

  if (SAFE_PUBLIC_FILENAMES.has(base)) continue;
  if (ext === '.pdf' && ALLOW_RESUME_PDF && base === 'resume.pdf') continue;

  if (!SAFE_PUBLIC_EXTENSIONS.has(ext)) {
    findings.push(`${rel}: disallowed file extension "${ext || '(none)'}" inside public/`);
  }
}

// 2. Content scan across source, public, docs, and static export output/
const filesToScan = [];
for (const dir of SCAN_DIRS) {
  walkFiles(path.join(ROOT, dir), filesToScan);
}
for (const rootFile of SCAN_ROOT_FILES) {
  const full = path.join(ROOT, rootFile);
  if (fs.existsSync(full)) filesToScan.push(full);
}

for (const file of filesToScan) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  // Skip Next.js compiled framework JS chunks for generic regex false positives (still check denylist).
  const isCompiledChunk = rel.startsWith('out/_next/static/chunks/');
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXTENSIONS.has(ext)) continue;

  const content = fs.readFileSync(file, 'utf8');

  if (!isCompiledChunk) {
    for (const rule of CONTENT_PATTERNS) {
      rule.regex.lastIndex = 0;
      const match = rule.regex.exec(content);
      if (match) {
        // Ignore RFC 2606 / XML / W3C / font metadata strings commonly appearing in SVG or HTML.
        const val = match[0];
        if (val.toLowerCase().endsWith('.example') || val.toLowerCase().includes('@w3.org')) {
          continue;
        }
        // Ignore SVG namespace attributes and CSS @font-face / @import edge matches.
        if (rule.name === 'non-placeholder email address' && /\.(png|svg|webp|jpg|css|js)$/i.test(val)) {
          continue;
        }
        findings.push(`${rel}: matched ${rule.name} ("${val}")`);
      }
    }
  }

  for (const denied of ENV_DENYLIST) {
    if (content.toLowerCase().includes(denied.toLowerCase())) {
      findings.push(`${rel}: matched PRIVACY_DENYLIST entry`);
    }
  }
}

if (findings.length > 0) {
  console.error('\nPrivacy gate FAILED with the following findings:\n');
  for (const item of findings) {
    console.error(`  - ${item}`);
  }
  console.error('\nRemove personal files/strings before publishing.\n');
  process.exit(1);
}

console.log(
  `Privacy gate PASSED (${filesToScan.length} files scanned${INCLUDE_OUT ? ', including out/' : ''}).`,
);
