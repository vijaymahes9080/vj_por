'use client';

import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAnnounce } from '@/components/ui/LiveRegion';
import { trackEvent } from '@/lib/analytics';

interface CodeBlockProps {
  code: string;
  language: 'python' | 'typescript' | 'sql';
  filename: string;
  className?: string;
}

const KEYWORD_SETS: Record<CodeBlockProps['language'], Set<string>> = {
  python: new Set([
    'from', 'import', 'class', 'def', 'async', 'await', 'return', 'if', 'not', 'for', 'in', 'raise',
    'True', 'False', 'None', 'set', 'list', 'tuple', 'str', 'int', 'bool',
  ]),
  typescript: new Set([
    'import', 'from', 'const', 'let', 'function', 'return', 'new', 'expect', 'describe', 'it', 'true', 'false',
  ]),
  sql: new Set([
    'CREATE', 'TABLE', 'INDEX', 'PRIMARY', 'KEY', 'NOT', 'NULL', 'CHECK', 'IN', 'DEFAULT', 'NOW',
    'REFERENCES', 'ON', 'DELETE', 'CASCADE', 'UNIQUE', 'UUID', 'TEXT', 'BOOLEAN', 'TIMESTAMPTZ',
  ]),
};

function tokenizeLine(line: string, language: CodeBlockProps['language']): ReactNode[] {
  const trimmed = line.trimStart();
  if (
    (language === 'python' && trimmed.startsWith('#')) ||
    (language === 'typescript' && trimmed.startsWith('//')) ||
    (language === 'sql' && trimmed.startsWith('--'))
  ) {
    return [
      <span key="comment" className="text-slate-600 dark:text-slate-400 italic">
        {line}
      </span>,
    ];
  }

  const tokens = line.split(/(\s+|"[^"]*"|'[^']*'|@[a-zA-Z_.]+|[()[\]{}:,.;=<>+-]+)/g);
  const keywords = KEYWORD_SETS[language];

  return tokens.map((tok, index) => {
    if (!tok) return null;
    if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
      return (
        <span key={index} className="text-emerald-700 dark:text-emerald-300">
          {tok}
        </span>
      );
    }
    if (tok.startsWith('@')) {
      return (
        <span key={index} className="text-violet-700 dark:text-violet-300">
          {tok}
        </span>
      );
    }
    if (keywords.has(tok)) {
      return (
        <span key={index} className="font-medium text-blue-700 dark:text-blue-300">
          {tok}
        </span>
      );
    }
    if (/^\d+$/.test(tok)) {
      return (
        <span key={index} className="text-amber-700 dark:text-amber-300">
          {tok}
        </span>
      );
    }
    return <span key={index}>{tok}</span>;
  });
}

export function CodeBlock({ code, language, filename, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const announce = useAnnounce();
  const lines = code.split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      trackEvent('code_copy', { filename });
      announce(`Copied ${filename} to clipboard.`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      announce('Clipboard access was unavailable. Select the snippet manually to copy.');
    }
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-slate-50 dark:bg-[#0f172a]',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line bg-surface-muted/80 px-4 py-2.5 dark:bg-slate-900/90">
        <span className="min-w-0 truncate font-mono text-xs text-ink-secondary">
          {filename}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? `Copied ${filename}` : `Copy ${filename}`}
          className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent-emerald-text" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label={`Code snippet: ${filename}`}
        className="overflow-x-auto p-4 sm:p-5"
      >
        <pre className="font-mono text-[13px] leading-6 text-slate-800 dark:text-slate-100">
          <code>
            {lines.map((line, index) => (
              <span key={index} className="grid grid-cols-[2.25rem_1fr] gap-3">
                <span
                  aria-hidden="true"
                  className="select-none text-right text-xs leading-6 text-slate-600 tabular-nums dark:text-slate-400"
                >
                  {index + 1}
                </span>
                <span className="whitespace-pre">{tokenizeLine(line, language)}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
