'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, Box, RefreshCw } from 'lucide-react';
import type { AccentTone, HeroWorkflowNode } from '@/lib/types';
import type { ShadingMode } from '@/lib/webgl';
import { cn } from '@/lib/utils';

const HeroIntelligence3D = dynamic(
  () => import('@/components/diagrams/HeroIntelligence3D'),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-[210px] w-full items-center justify-center rounded-xl border border-line bg-canvas text-xs font-mono text-ink-muted sm:h-[235px]"
      >
        Initializing 3D loop…
      </div>
    ),
  },
);

const NODE_RING_STYLES: Record<AccentTone, { active: string; dot: string; text: string }> = {
  blue: {
    active: 'border-accent-blue bg-accent-blue-soft text-accent-blue-text',
    dot: 'bg-accent-blue',
    text: 'text-accent-blue-text',
  },
  violet: {
    active: 'border-accent-violet bg-accent-violet-soft text-accent-violet-text',
    dot: 'bg-accent-violet',
    text: 'text-accent-violet-text',
  },
  emerald: {
    active: 'border-accent-emerald bg-accent-emerald-soft text-accent-emerald-text',
    dot: 'bg-accent-emerald',
    text: 'text-accent-emerald-text',
  },
  slate: {
    active: 'border-line-strong bg-surface-muted text-ink',
    dot: 'bg-ink-muted',
    text: 'text-ink-secondary',
  },
};

interface HeroWorkflowDiagramProps {
  title: string;
  caption: string;
  nodes: HeroWorkflowNode[];
}

export function HeroWorkflowDiagram({ title, caption, nodes }: HeroWorkflowDiagramProps) {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [shadingMode, setShadingMode] = useState<ShadingMode>('final');
  const activeNode = nodes[selectedIndex] ?? nodes[0];

  if (!activeNode) return null;
  const activeTone = NODE_RING_STYLES[activeNode.tone];

  return (
    <div className="surface-elevated rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
          <p className="font-mono text-xs font-medium text-ink">{title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {viewMode === '3d' ? (
            <div
              role="group"
              aria-label="Hero 3D shading mode"
              className="inline-flex items-center rounded-md border border-line bg-canvas p-0.5"
            >
              {(['final', 'clay', 'wireframe'] as ShadingMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={shadingMode === mode}
                  onClick={() => setShadingMode(mode)}
                  className={cn(
                    'min-h-[26px] rounded px-2 font-mono text-[10px] font-medium capitalize transition-colors',
                    shadingMode === mode
                      ? 'bg-accent-blue text-white'
                      : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {mode === 'final' ? 'PBR' : mode}
                </button>
              ))}
            </div>
          ) : null}

          <div
            role="group"
            aria-label="Workflow visual mode"
            className="inline-flex items-center rounded-md border border-line bg-canvas p-0.5"
          >
            <button
              type="button"
              aria-pressed={viewMode === '3d'}
              onClick={() => setViewMode('3d')}
              className={cn(
                'inline-flex min-h-[26px] items-center gap-1 rounded px-2 font-mono text-[10px] font-medium transition-colors',
                viewMode === '3d' ? 'bg-ink text-canvas' : 'text-ink-muted hover:text-ink',
              )}
            >
              <Box className="h-3 w-3" aria-hidden="true" />
              3D
            </button>
            <button
              type="button"
              aria-pressed={viewMode === '2d'}
              onClick={() => setViewMode('2d')}
              className={cn(
                'inline-flex min-h-[26px] items-center gap-1 rounded px-2 font-mono text-[10px] font-medium transition-colors',
                viewMode === '2d' ? 'bg-ink text-canvas' : 'text-ink-muted hover:text-ink',
              )}
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              2D
            </button>
          </div>
        </div>
      </div>

      {/* Primary visual: interactive 3D loop (falls back cleanly to 2D SVG if WebGL fails) */}
      <div className="mt-4">
        {viewMode === '3d' ? (
          <HeroIntelligence3D
            nodes={nodes}
            selectedIndex={selectedIndex}
            shadingMode={shadingMode}
            onSelectNode={setSelectedIndex}
            onFallback={() => setViewMode('2d')}
          />
        ) : (
          <div className="overflow-x-auto rounded-xl border border-line bg-canvas px-3 py-6">
            <svg
              viewBox="0 0 560 44"
              className="h-12 w-full min-w-[300px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="hero-signal-grad"
                  x1="20"
                  y1="22"
                  x2="540"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#2563EB" />
                  <stop offset="0.5" stopColor="#7C3AED" />
                  <stop offset="1" stopColor="#059669" />
                </linearGradient>
              </defs>
              <path
                d="M 520 14 C 460 -2, 100 -2, 40 14"
                fill="none"
                className="stroke-line-strong signal-dash"
                strokeWidth="1.5"
              />
              <line
                x1="40"
                y1="26"
                x2="520"
                y2="26"
                stroke="url(#hero-signal-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />
              <line
                x1="40"
                y1="26"
                x2="520"
                y2="26"
                stroke="url(#hero-signal-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="signal-dash"
              />
              {nodes.map((node, index) => {
                const x = 40 + index * 120;
                const isSelected = index === selectedIndex;
                const strokeColor =
                  node.tone === 'violet'
                    ? '#7C3AED'
                    : node.tone === 'emerald'
                      ? '#059669'
                      : node.tone === 'slate'
                        ? '#64748B'
                        : '#2563EB';
                return (
                  <g key={node.id}>
                    <circle
                      cx={x}
                      cy="26"
                      r={isSelected ? 10 : 7}
                      fill="var(--surface-card)"
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 3 : 2}
                    />
                    {isSelected ? <circle cx={x} cy="26" r="3.5" fill={strokeColor} /> : null}
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>

      {/* Accessible interactive node buttons synced bidirectionally with 3D scene */}
      <div
        role="group"
        aria-label="Workflow stages"
        className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5"
      >
        {nodes.map((node, index) => {
          const isSelected = index === selectedIndex;
          const style = NODE_RING_STYLES[node.tone];
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                'flex min-h-[44px] min-w-0 flex-col items-start justify-center rounded-lg border px-2 py-2 text-left transition-colors',
                isSelected
                  ? style.active
                  : 'border-line bg-canvas text-ink-secondary hover:border-line-strong hover:text-ink',
              )}
            >
              <span className="flex w-full min-w-0 items-center gap-1 text-[11px] font-semibold leading-tight">
                <span
                  className={cn('h-1.5 w-1.5 shrink-0 rounded-full', isSelected ? style.dot : 'bg-line-strong')}
                  aria-hidden="true"
                />
                <span className="truncate">{node.label}</span>
              </span>
              <span className="mt-0.5 font-mono text-[10px] leading-tight">
                0{index + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage inspector */}
      <motion.div
        key={activeNode.id}
        initial={{ opacity: 0.75, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 rounded-xl border border-line bg-canvas p-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink">
            {activeNode.label}: <span className={activeTone.text}>{activeNode.role}</span>
          </h3>
          <span className="font-mono text-[11px] text-ink-muted tabular-nums">
            Stage {selectedIndex + 1} / {nodes.length}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{activeNode.detail}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-3 font-mono text-[11px] text-ink-muted">
          <span className="text-ink-secondary">{activeNode.inputHint}</span>
          <ArrowRight className="h-3 w-3 shrink-0 text-accent-blue-text" aria-hidden="true" />
          <span className="text-ink-secondary">{activeNode.outputHint}</span>
        </div>
      </motion.div>

      <p className="mt-3 text-xs text-ink-muted">{caption}</p>
    </div>
  );
}
