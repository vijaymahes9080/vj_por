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
          'Available safe commands (read-only sandbox):',
          '  help          Show command index',
          '  about         Identity & education overview',
          '  skills        List Periodic Table elements',
          '  projects      List featured & archived systems',
          '  architecture  Show 9-stage engineering pipeline',
          '  lab           Summarize AI evaluation modules',
          '  contact       Show verified links & endpoint status',
          '  clear         Clear terminal output',
        ],
      };
    case 'about':
      return {
        lines: [
          `${PORTFOLIO.brand.ownerName} — ${PORTFOLIO.brand.title}`,
          `${PORTFOLIO.brand.education} · ${PORTFOLIO.brand.location}`,
          PORTFOLIO.hero.supporting,
          'Zero raw personal email, phone number, or offer-letter IDs exposed.',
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
        'THE INTELLIGENCE LAB // READ-ONLY COMMAND INTERFACE',
        'Type "help" (Tab to autocomplete). Every command mirrors visible site sections.',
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
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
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
            className="absolute inset-0 bg-[#121a2e]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#2b3550] bg-[#121a2e] text-[#f8f5ee] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#f8f5ee]/15 px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#f8f5ee]">
                <TerminalIcon className="h-4 w-4 text-[#c8a97e]" aria-hidden="true" />
                <span>lab-terminal (read-only sandbox)</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close terminal"
                className="inline-flex size-8 items-center justify-center rounded-full border border-[#f8f5ee]/25 text-[#f8f5ee]/80 hover:border-[#f8f5ee] hover:text-[#f8f5ee]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-[#f8f5ee]/10 px-5 py-2.5">
              {TERMINAL_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="rounded-full border border-[#f8f5ee]/20 px-2.5 py-1 font-mono text-[10px] text-[#f8f5ee]/85 hover:border-[#c8a97e] hover:text-[#c8a97e]"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div
              role="log"
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto p-5 font-mono text-xs leading-relaxed"
            >
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <p className="text-[#c8a97e]">
                    <span className="text-[#f8f5ee]/50">lab&gt;</span> {entry.command}
                  </p>
                  {entry.lines.map((line, i) => (
                    <p key={i} className="whitespace-pre-wrap text-[#f8f5ee]/90">
                      {line}
                    </p>
                  ))}
                  {entry.jumpTarget ? (
                    <Link
                      href={isHome ? entry.jumpTarget : `/${entry.jumpTarget}`}
                      prefetch={false}
                      onClick={() => setOpen(false)}
                      className="inline-block pt-1 text-[11px] text-[#c8a97e] underline"
                    >
                      Jump to {entry.jumpTarget}
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#f8f5ee]/15 px-5 py-3.5"
            >
              <label htmlFor="lab-terminal-input" className="font-mono text-xs text-[#c8a97e]">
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
                className="flex-1 bg-transparent font-mono text-xs text-[#f8f5ee] placeholder:text-[#f8f5ee]/45 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#f8f5ee] px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#121a2e] hover:bg-[#e8e1d4]"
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
