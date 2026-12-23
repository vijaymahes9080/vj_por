'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { FormEvent, KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { useLabStore } from '@/lib/store';
import { PROJECTS } from '@/data/projects';
import { SKILL_ELEMENTS } from '@/data/skills';
import { PORTFOLIO } from '@/data/portfolio';
import {
  TERMINAL_COMMANDS,
  isAllowedTerminalCommand,
  type TerminalCommand,
} from '@/lib/validation';

interface LogEntry {
  id: number;
  command: string;
  lines: string[];
  jumpTarget?: string;
}

function runSafeCommand(cmd: TerminalCommand): { lines: string[]; jumpTarget?: string } {
  switch (cmd) {
    case 'help':
      return {
        lines: [
          'Available safe commands (no real shell execution):',
          '  help          Show command index',
          '  about         System identity & lab objective',
          '  skills        List Periodic Table element groups',
          '  projects      Summarize flagship systems',
          '  architecture  Show production pipeline stages',
          '  lab           Summarize AI evaluation modules',
          '  contact       Show contact terminal & platforms',
          '  clear         Clear terminal output',
        ],
      };
    case 'about':
      return {
        lines: [
          `${PORTFOLIO.brand.ownerName} — ${PORTFOLIO.brand.title}`,
          `${PORTFOLIO.brand.education} · ${PORTFOLIO.brand.location}`,
          PORTFOLIO.hero.supporting,
          'No raw personal email, phone number, or offer-letter IDs exposed.',
        ],
        jumpTarget: '#identity-card',
      };
    case 'skills':
      return {
        lines: [
          `Total elements: ${SKILL_ELEMENTS.filter((s) => s.enabled).length}`,
          SKILL_ELEMENTS.filter((s) => s.enabled)
            .map((s) => `[${s.symbol}] ${s.name}`)
            .join(' · '),
        ],
        jumpTarget: '#capabilities',
      };
    case 'projects':
      return {
        lines: PROJECTS.map((p) => `${p.code}  ${p.title} (${p.category})`),
        jumpTarget: '#projects',
      };
    case 'architecture':
      return {
        lines: PORTFOLIO.pipeline.stages.map(
          (st) => `${st.number}  ${st.title} — ${st.principle}`,
        ),
        jumpTarget: '#pipeline',
      };
    case 'lab':
      return {
        lines: [
          `Workflow: ${PORTFOLIO.aiLab.workflow.join(' -> ')}`,
          ...PORTFOLIO.aiLab.modules.map((m) => `  ${m.shortLabel}  ${m.label}`),
        ],
        jumpTarget: '#lab',
      };
    case 'contact':
      return {
        lines: [
          PORTFOLIO.contact.headline,
          ...PORTFOLIO.contact.platformLinks
            .filter((p) => p.enabled && p.url)
            .map((p) => `  ${p.label}: ${p.url}`),
          'Endpoint: configurable via NEXT_PUBLIC_CONTACT_ENDPOINT.',
        ],
        jumpTarget: '#contact',
      };
    case 'clear':
      return { lines: [] };
  }
}

export function Terminal() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';
  const open = useLabStore((s) => s.terminalOpen);
  const setOpen = useLabStore((s) => s.setTerminalOpen);

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 0,
      command: 'boot',
      lines: [
        'THE INTELLIGENCE LAB // SAFE COMMAND INTERFACE v1.0',
        'Type "help" (or press Tab to autocomplete). All GUI links mirror these commands.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const counterRef = useRef(1);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, setOpen]);

  function execute(raw: string) {
    const trimmed = raw.trim().toLowerCase();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);
    setInput('');

    if (trimmed === 'clear') {
      setLogs([]);
      return;
    }

    if (!isAllowedTerminalCommand(trimmed)) {
      setLogs((prev) => [
        ...prev,
        {
          id: counterRef.current++,
          command: trimmed,
          lines: [
            `Blocked/unknown command "${trimmed}". Only predefined safe commands are allowed. Try: ${TERMINAL_COMMANDS.join(', ')}`,
          ],
        },
      ]);
      return;
    }

    const res = runSafeCommand(trimmed);
    setLogs((prev) => [
      ...prev,
      { id: counterRef.current++, command: trimmed, lines: res.lines, jumpTarget: res.jumpTarget },
    ]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    execute(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const match = TERMINAL_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, history.length - 1);
      if (history[next]) {
        setHistoryIdx(next);
        setInput(history[next]!);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = historyIdx - 1;
      if (next < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(next);
        setInput(history[next] ?? '');
      }
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Safe engineering terminal"
        >
          <motion.button
            type="button"
            aria-label="Close terminal backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-[#07090d] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-line bg-carbon px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-alabaster">
                <TerminalIcon className="h-4 w-4 text-lime" aria-hidden="true" />
                <span>lab-terminal (read-only sandbox)</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close terminal"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-line-strong text-muted hover:border-lime hover:text-lime"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-line bg-void px-4 py-2">
              {TERMINAL_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="rounded border border-line bg-carbon px-2 py-1 font-mono text-[10px] text-cyan hover:border-cyan"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div
              role="log"
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <p className="text-lime">
                    <span className="text-muted">lab&gt;</span> {entry.command}
                  </p>
                  {entry.lines.map((line, i) => (
                    <p key={i} className="whitespace-pre-wrap text-alabaster/90">
                      {line}
                    </p>
                  ))}
                  {entry.jumpTarget ? (
                    <Link
                      href={isHome ? entry.jumpTarget : `/${entry.jumpTarget}`}
                      prefetch={false}
                      onClick={() => setOpen(false)}
                      className="inline-block pt-1 text-[11px] text-electric underline"
                    >
                      Jump to {entry.jumpTarget}
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-line bg-carbon px-4 py-3">
              <label htmlFor="lab-terminal-input" className="font-mono text-xs text-lime">
                lab&gt;
              </label>
              <input
                ref={inputRef}
                id="lab-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="help (Tab to autocomplete)"
                autoComplete="off"
                spellCheck={false}
                className="flex-1 bg-transparent font-mono text-xs text-alabaster placeholder:text-dim focus:outline-none"
              />
              <button
                type="submit"
                className="rounded border border-electric/50 bg-electric/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-cyan hover:bg-electric/25"
              >
                Run
              </button>
            </form>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
