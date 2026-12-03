import { ProjectItem } from '../data/projects';
import { ARCHITECTURES, ARCH_NODE_H, ARCH_NODE_W, ArchNode } from '../data/architectures';

const ART_META: Record<string, { accent: string; code: string }> = {
  'agrilink-ai': { accent: '#b7d18c', code: 'IOT / 01' },
  'repovision-ai': { accent: '#f06a3a', code: 'AI / 02' },
  'ai-job-hunter': { accent: '#efc06e', code: 'AI / 03' },
  'finshield-360': { accent: '#e98b78', code: 'SEC / 04' },
  'foundryiq-rag': { accent: '#b4b2f2', code: 'RAG / 05' },
  solarconnect: { accent: '#ecd06f', code: 'FULL / 06' },
};

type CaseArtVariant = 'cover' | 'thumb' | 'plate';

interface CaseArtProps {
  project: ProjectItem;
  index: number;
  variant?: CaseArtVariant;
  className?: string;
}

function nodeSize(node: ArchNode) {
  return { w: node.w ?? ARCH_NODE_W, h: node.h ?? ARCH_NODE_H };
}

function edgePath(from: ArchNode, to: ArchNode) {
  const a = nodeSize(from);
  const b = nodeSize(to);
  const fromCenter = { x: from.x + a.w / 2, y: from.y + a.h / 2 };
  const toCenter = { x: to.x + b.w / 2, y: to.y + b.h / 2 };

  if (Math.abs(fromCenter.y - toCenter.y) < 8) {
    const goesRight = toCenter.x > fromCenter.x;
    const startX = goesRight ? from.x + a.w : from.x;
    const endX = goesRight ? to.x : to.x + b.w;
    return {
      d: `M${startX} ${fromCenter.y} H${endX}`,
      labelX: (startX + endX) / 2,
      labelY: fromCenter.y - 6,
    };
  }

  const goesDown = toCenter.y > fromCenter.y;
  const startY = goesDown ? from.y + a.h : from.y;
  const endY = goesDown ? to.y : to.y + b.h;
  const midY = (startY + endY) / 2;

  return {
    d: `M${fromCenter.x} ${startY} V${midY} H${toCenter.x} V${endY}`,
    labelX: toCenter.x + 6,
    labelY: midY - 5,
  };
}

function ArchitectureDiagram({
  projectId,
  accent,
  labels,
}: {
  projectId: string;
  accent: string;
  labels: boolean;
}) {
  const spec = ARCHITECTURES[projectId];
  if (!spec) return null;

  const byId = new Map(spec.nodes.map((node) => [node.id, node]));

  return (
    <svg
      viewBox="0 0 560 320"
      className="h-full w-full"
      fill="none"
      role="img"
      aria-label={`Architecture diagram for ${projectId}`}
    >
      <defs>
        <marker id={`arrow-${projectId}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="rgba(244,240,232,0.4)" />
        </marker>
        <pattern id={`grid-${projectId}`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0 H0 V28" stroke="rgba(244,240,232,0.06)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="560" height="320" fill="url(#grid)" />

      {spec.edges.map((edge) => {
        const from = byId.get(edge.from);
        const to = byId.get(edge.to);
        if (!from || !to) return null;
        const path = edgePath(from, to);
        return (
          <g key={`${edge.from}-${edge.to}`}>
            <path
              d={path.d}
              stroke="rgba(244,240,232,0.26)"
              strokeWidth="1"
              strokeDasharray={edge.dashed ? '3 5' : undefined}
              markerEnd={`url(#arrow-${projectId})`}
            />
            {labels && edge.label ? (
              <text
                x={path.labelX}
                y={path.labelY}
                fill="rgba(244,240,232,0.42)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="6"
                letterSpacing="0.8"
                textAnchor="middle"
                stroke="#14120e"
                strokeWidth="4"
                paintOrder="stroke"
              >
                {edge.label.toUpperCase()}
              </text>
            ) : null}
          </g>
        );
      })}

      {spec.nodes.map((node, nodeIndex) => {
        const { w, h } = nodeSize(node);
        return (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={w}
              height={h}
              fill={node.accent ? accent : '#191610'}
              fillOpacity={node.accent ? 0.1 : 0.92}
              stroke={node.accent ? accent : 'rgba(244,240,232,0.2)'}
              strokeWidth={node.accent ? 1.4 : 1}
            />
            <text
              x={node.x + 10}
              y={node.y + 16}
              fill={node.accent ? accent : 'rgba(244,240,232,0.3)'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="6"
              letterSpacing="1.4"
            >
              {String(nodeIndex + 1).padStart(2, '0')}
            </text>

            {labels ? (
              <>
                <text
                  x={node.x + 10}
                  y={node.y + 33}
                  fill={node.accent ? '#f4f0e8' : 'rgba(244,240,232,0.86)'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.2"
                  letterSpacing="1.1"
                >
                  {node.label.toUpperCase()}
                </text>
                <text
                  x={node.x + 10}
                  y={node.y + 45}
                  fill="rgba(244,240,232,0.42)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="6.2"
                  letterSpacing="0.3"
                >
                  {node.sub}
                </text>
              </>
            ) : (
              <rect
                x={node.x + 10}
                y={node.y + 26}
                width={Math.min(w - 20, node.label.length * 3.4)}
                height="3"
                fill={node.accent ? accent : 'rgba(244,240,232,0.3)'}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function CaseArt({ project, index, variant = 'cover', className = '' }: CaseArtProps) {
  const meta = ART_META[project.id] ?? ART_META['repovision-ai'];
  const ordinal = String(index + 1).padStart(2, '0');
  const cover = variant !== 'plate' ? project.cover : undefined;

  return (
    <div
      className={`case-grid relative isolate flex flex-col overflow-hidden border border-paper/15 bg-ink text-paper ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-8 z-0 select-none font-display text-[9rem] leading-none text-paper/[0.045]"
      >
        {ordinal}
      </div>

      {cover ? (
        <>
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 z-0 h-full w-full object-cover object-top opacity-95"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/45"
          />
          <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div className="flex items-start justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.16em]">
              <span className="border border-paper/25 bg-ink/70 px-2 py-1 text-paper/65">
                Fig. {ordinal} / {cover.kind}
              </span>
              <span className="bg-ink/60 px-1.5 py-1" style={{ color: meta.accent }}>
                {meta.code}
              </span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <p className="max-w-[76%] font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-paper/60">
                {project.title} / {project.year}
              </p>
              <span className="h-1.5 w-9 shrink-0" style={{ backgroundColor: meta.accent }} />
            </div>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.16em] sm:text-[9px]">
            <span className="text-paper/40">
              Fig. {ordinal} / {variant === 'plate' ? 'Architecture' : project.category}
            </span>
            <span style={{ color: meta.accent }}>{meta.code}</span>
          </div>

          <div className="my-2 min-h-0 flex-1">
            <ArchitectureDiagram projectId={project.id} accent={meta.accent} labels={variant === 'plate'} />
          </div>

          <div className="flex items-end justify-between gap-4">
            <p className="max-w-[78%] font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-paper/40 sm:text-[9px]">
              {project.title} / {variant === 'plate' ? ARCHITECTURES[project.id]?.note : project.year}
            </p>
            <span className="h-2 w-9 shrink-0 sm:h-2.5 sm:w-12" style={{ backgroundColor: meta.accent }} />
          </div>
        </div>
      )}
    </div>
  );
}
