'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, Box, Layers, ShieldCheck } from 'lucide-react';
import type { AccentTone, SystemAnnotation, SystemLayerNode } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { trackEvent } from '@/lib/analytics';

const SystemStack3D = dynamic(
  () => import('@/components/diagrams/SystemStack3D'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] items-center justify-center rounded-2xl border border-line bg-canvas font-mono text-xs text-ink-muted sm:h-[440px]">
        Loading 3D isometric stack…
      </div>
    ),
  },
);

const LAYER_STYLES: Record<AccentTone, string> = {
  blue: 'border-accent-blue/35 bg-accent-blue-soft/60',
  violet: 'border-accent-violet/35 bg-accent-violet-soft/60',
  emerald: 'border-accent-emerald/35 bg-accent-emerald-soft/60',
  slate: 'border-line-strong bg-surface-muted/80',
};

interface SystemDesignDiagramProps {
  layers: SystemLayerNode[];
  annotations: SystemAnnotation[];
}

export function SystemDesignDiagram({ layers, annotations }: SystemDesignDiagramProps) {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [selectedLayerId, setSelectedLayerId] = useState<string>(layers[3]?.id ?? layers[0]?.id ?? '');
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string | null>(
    annotations[5]?.id ?? null,
  );

  const activeLayer = layers.find((layer) => layer.id === selectedLayerId) ?? layers[0];
  const activeAnnotation =
    annotations.find((item) => item.id === selectedAnnotationId) ?? null;

  function handleSelectLayer(layerId: string) {
    setSelectedLayerId(layerId);
    const matching = annotations.find((a) => a.layerId === layerId);
    setSelectedAnnotationId(matching?.id ?? null);
    trackEvent('system_layer_select', { layerId });
  }

  function handleSelectAnnotation(annotation: SystemAnnotation) {
    setSelectedAnnotationId(annotation.id);
    setSelectedLayerId(annotation.layerId);
    trackEvent('system_layer_select', { annotationId: annotation.id });
  }

  if (!activeLayer) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-ink-muted">
          View mode: inspect the flat layer hierarchy or orbit the exploded 3D stack
        </p>
        <div
          role="group"
          aria-label="System design view mode"
          className="inline-flex items-center rounded-lg border border-line bg-surface p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === '2d'}
            onClick={() => setViewMode('2d')}
            className={cn(
              'inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors',
              viewMode === '2d'
                ? 'bg-accent-blue text-white'
                : 'text-ink-secondary hover:text-ink',
            )}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            2D Blueprint
          </button>
          <button
            type="button"
            aria-pressed={viewMode === '3d'}
            onClick={() => setViewMode('3d')}
            className={cn(
              'inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors',
              viewMode === '3d'
                ? 'bg-accent-blue text-white'
                : 'text-ink-secondary hover:text-ink',
            )}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            3D Isometric Stack
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left column: 2D blueprint or interactive 3D exploded stack */}
        <div className="lg:col-span-7">
          {viewMode === '3d' ? (
            <div className="space-y-4">
              <SystemStack3D
                layers={layers}
                selectedLayerId={activeLayer.id}
                onSelectLayer={handleSelectLayer}
              />
              {/* Compact keyboard-accessible layer selector strip for 3D mode */}
              <div
                role="group"
                aria-label="Keyboard layer selector"
                className="flex flex-wrap gap-1.5"
              >
                {layers.map((layer, index) => {
                  const isSelected = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectLayer(layer.id)}
                      className={cn(
                        'min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors',
                        isSelected
                          ? 'border-accent-blue bg-accent-blue-soft text-accent-blue-text'
                          : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink',
                      )}
                    >
                      L{index + 1} · {layer.label.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div role="list" aria-label="System design layers" className="flex flex-col items-stretch">
              {layers.map((layer, index) => {
                const isSelected = layer.id === activeLayer.id;
                return (
                  <div key={layer.id} role="listitem" className="flex flex-col items-center">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectLayer(layer.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-150',
                        isSelected
                          ? cn(LAYER_STYLES[layer.tone], 'ring-2 ring-accent-blue/30')
                          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-muted/40',
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                            L{index + 1}
                          </span>
                          <span className="text-sm font-semibold text-ink">{layer.label}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-ink-muted">{layer.sublabel}</p>
                      </div>
                      <Badge
                        tone={isSelected ? layer.tone : 'slate'}
                        className="hidden shrink-0 sm:inline-flex"
                      >
                        {isSelected ? 'Inspecting' : 'Inspect'}
                      </Badge>
                    </button>
                    {index < layers.length - 1 ? (
                      <div
                        className="flex h-6 items-center justify-center text-ink-muted"
                        aria-hidden="true"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Annotations & live inspector */}
        <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
          <motion.div
            key={activeLayer.id}
            initial={{ opacity: 0.75, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="surface-elevated rounded-2xl border border-line bg-surface p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <Badge tone={activeLayer.tone} mono>
                Active Layer
              </Badge>
              <ShieldCheck className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </div>
            <h3 className="mt-3 text-lg font-semibold text-ink">{activeLayer.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {activeLayer.responsibility}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeLayer.keyControls.map((ctrl) => (
                <span
                  key={ctrl}
                  className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                >
                  {ctrl}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
              Cross-cutting controls
            </p>
            <div
              role="group"
              aria-label="Architecture control annotations"
              className="mt-3 flex flex-wrap gap-2"
            >
              {annotations.map((annotation) => {
                const selected = activeAnnotation?.id === annotation.id;
                return (
                  <button
                    key={annotation.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleSelectAnnotation(annotation)}
                    className={cn(
                      'min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                      selected
                        ? 'border-accent-blue bg-accent-blue-soft text-accent-blue-text'
                        : 'border-line bg-canvas text-ink-secondary hover:border-line-strong hover:text-ink',
                    )}
                  >
                    {annotation.title}
                  </button>
                );
              })}
            </div>

            {activeAnnotation ? (
              <motion.div
                key={activeAnnotation.id}
                initial={{ opacity: 0.75, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-4 space-y-2 border-t border-line pt-4 text-sm"
              >
                <h4 className="font-semibold text-ink">{activeAnnotation.title}</h4>
                <p className="leading-relaxed text-ink-secondary">{activeAnnotation.summary}</p>
                <p className="text-xs leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink-secondary">Implementation:</strong>{' '}
                  {activeAnnotation.implementationNote}
                </p>
                <p className="text-xs leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink-secondary">Trade-off:</strong>{' '}
                  {activeAnnotation.tradeoff}
                </p>
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
