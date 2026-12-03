import { FormEvent, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

interface LogLine {
  id: number;
  cmd: string;
  out: string;
}

const QUICK_CMDS = ['help', 'projects', 'skills', 'github', 'clear'] as const;

export default function CommandTerminal() {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: 1,
      cmd: 'whoami',
      out: `${PROFILE.name} (${PROFILE.brand}) — ${PROFILE.roleLine} · ${PROFILE.educationShort}`,
    },
  ]);

  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    let out = '';
    switch (cmd) {
      case 'help':
        out = 'Commands: whoami | projects | skills | github | resume | contact | clear';
        break;
      case 'whoami':
        out = `${PROFILE.name} (${PROFILE.brand}) — ${PROFILE.status}`;
        break;
      case 'projects':
        out = PROJECTS.slice(0, 4)
          .map((p) => `• ${p.title}: ${p.subtitle}`)
          .join('\n');
        break;
      case 'skills':
        out = 'AI/ML (Python, RAG, MCP, Agentic AI) · Dev (React, TS, FastAPI, Flutter) · DB (Postgres, MongoDB) · Security';
        break;
      case 'github':
        out = `${PROFILE.githubUrl} (208+ public repositories)`;
        break;
      case 'resume':
        window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
        out = 'Opened VJ.pdf in a new tab.';
        break;
      case 'contact':
        out = `Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedinUrl}`;
        break;
      default:
        out = `Unknown command "${cmd}". Try "help".`;
    }

    setLogs((prev) => [...prev.slice(-3), { id: Date.now(), cmd, out }]);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    runCommand(input);
    setInput('');
  }

  return (
    <div className="surface-card flex flex-col justify-between rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
          <TerminalIcon className="h-3.5 w-3.5 text-electric" />
          <span>maji@portfolio:~</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CMDS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => runCommand(c)}
              className="rounded-md border border-white/10 bg-void/70 px-2 py-0.5 font-mono text-[10px] text-slate-400 hover:border-electric/40 hover:text-white"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="my-3 min-h-[96px] max-h-36 overflow-y-auto space-y-2 font-mono text-xs">
        {logs.map((item) => (
          <div key={item.id}>
            <div className="text-electric">$ {item.cmd}</div>
            <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed font-mono text-[11px]">{item.out}</pre>
          </div>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 pt-2.5">
        <span className="font-mono text-xs text-electric">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help' or 'projects'..."
          aria-label="Interactive portfolio terminal"
          className="w-full bg-transparent font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
