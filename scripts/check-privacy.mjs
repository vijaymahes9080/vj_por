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
  '.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.html', '.xml', '.txt', '.json', '.svg', '.md',
]);

const SAFE_PUBLIC_EXTENSIONS = new Set(['.svg', '.png', '.webp', '.jpg', '.ico']);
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

const ENV_DENYLIST = (process.env.PRIVACY_DENYLIST ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter((s) => s.length >= 2);

const CONTENT_PATTERNS = [
  { name: 'mailto link', regex: /mailto:/gi },
  {
    name: 'non-placeholder email address',
    regex: /[a-zA-Z0-9._%+-]+@(?!example\b|company\.example\b|yourdomain\.example\b)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
  },
  {
    name: 'international phone number (+XX ...)',
    regex: /\+\d{1,3}[\s-]?\d{4,5}[\s-]?\d{4,6}\b/g,
  },
  {
    name: 'offer-letter or registration ID leak',
    regex: /\b(EWB-INT-\d{4}-\d{4}|EWB-PYAI-\d{4}-\d{4}|EDB-\d{4}-[A-Z]+-\d{4}|STU\d[a-z0-9]{10,})\b/gi,
  },
  {
    name: 'legacy personal asset reference',
    regex: /\b(VJ\.pdf|og-vj\.png|favicon-vp\.svg|photo high quality\.jpeg)\b/gi,
  },
];

function walkFiles(dirPath, collected = []) {
  if (!fs.existsSync(dirPath)) return collected;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) walkFiles(full, collected);
    else if (entry.isFile()) collected.push(full);
  }
  return collected;
}

const findings = [];

// 1. Keep public/ strictly free of personal PDFs, photos, and certificate folders
for (const file of walkFiles(path.join(ROOT, 'public'))) {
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
  if (!SAFE_PUBLIC_EXTENSIONS.has(ext)) {
    findings.push(`${rel}: disallowed file extension "${ext || '(none)'}" inside public/`);
  }
}

// 2. Scan source, data, public, docs, and static export output/ for emails, phones, and IDs
const filesToScan = [];
for (const dir of SCAN_DIRS) walkFiles(path.join(ROOT, dir), filesToScan);
for (const rf of SCAN_ROOT_FILES) {
  const full = path.join(ROOT, rf);
  if (fs.existsSync(full)) filesToScan.push(full);
}

for (const file of filesToScan) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const isCompiledChunk = rel.startsWith('out/_next/static/chunks/');
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXTENSIONS.has(ext)) continue;

  const content = fs.readFileSync(file, 'utf8');
  if (!isCompiledChunk) {
    for (const rule of CONTENT_PATTERNS) {
      rule.regex.lastIndex = 0;
      const match = rule.regex.exec(content);
      if (match) {
        const val = match[0];
        if (val.toLowerCase().endsWith('.example') || val.toLowerCase().includes('@w3.org')) continue;
        if (rule.name === 'non-placeholder email address' && /\.(png|svg|webp|jpg|css|js)$/i.test(val)) continue;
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
  console.error('\nPrivacy & secret gate FAILED:\n');
  for (const item of findings) console.error(`  - ${item}`);
  process.exit(1);
}

console.log(
  `Privacy & secret gate PASSED (${filesToScan.length} files scanned${INCLUDE_OUT ? ', including out/' : ''}).`,
);
