import type { AccentTone, ArchDiagramNode, ProjectArchitectureDiagram } from '@/lib/types';
import { cn } from '@/lib/utils';

const NODE_COLORS: Record<AccentTone, { fill: string; stroke: string; badge: string }> = {
  blue: {
    fill: 'var(--accent-blue-soft)',
    stroke: 'var(--accent-blue)',
    badge: 'var(--accent-blue-text)',
  },
  violet: {
    fill: 'var(--accent-violet-soft)',
    stroke: 'var(--accent-violet)',
    badge: 'var(--accent-violet-text)',
  },
  emerald: {
    fill: 'var(--accent-emerald-soft)',
    stroke: 'var(--accent-emerald)',
    badge: 'var(--accent-emerald-text)',
  },
  slate: {
    fill: 'var(--surface-muted)',
    stroke: 'var(--border-strong)',
    badge: 'var(--text-secondary)',
  },
};

function getCenter(node: ArchDiagramNode) {
  const w = node.width ?? 150;
  const h = node.height ?? 60;
  return { cx: node.x + w / 2, cy: node.y + h / 2, w, h };
}

function getEdgePath(
  fromNode: ArchDiagramNode,
  toNode: ArchDiagramNode,
  curve: 'straight' | 'up' | 'down' | undefined,
): { d: string; lx: number; ly: number } {
  const a = getCenter(fromNode);
  const b = getCenter(toNode);
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;

  if (curve === 'down') {
    const startX = a.cx;
    const startY = fromNode.y + a.h;
    const endX = b.cx;
    const endY = toNode.y + b.h;
    const ctrlY = Math.max(startY, endY) + 52;
    return {
      d: `M ${startX} ${startY} C ${startX} ${ctrlY}, ${endX} ${ctrlY}, ${endX} ${endY}`,
      lx: (startX + endX) / 2,
      ly: ctrlY - 8,
    };
  }

  if (curve === 'up') {
    const startX = a.cx;
    const startY = fromNode.y;
    const endX = b.cx;
    const endY = toNode.y;
    const ctrlY = Math.min(startY, endY) - 48;
    return {
      d: `M ${startX} ${startY} C ${startX} ${ctrlY}, ${endX} ${ctrlY}, ${endX} ${endY}`,
      lx: (startX + endX) / 2,
      ly: ctrlY + 6,
    };
  }

  let sx = a.cx;
  let sy = a.cy;
  let ex = b.cx;
  let ey = b.cy;

  if (Math.abs(dx) >= Math.abs(dy)) {
    sx = dx >= 0 ? fromNode.x + a.w : fromNode.x;
    ex = dx >= 0 ? toNode.x : toNode.x + b.w;
  } else {
    sy = dy >= 0 ? fromNode.y + a.h : fromNode.y;
    ey = dy >= 0 ? toNode.y : toNode.y + b.h;
  }

  const midX = (sx + ex) / 2;
  const midY = (sy + ey) / 2;
  return {
    d: `M ${sx} ${sy} L ${ex} ${ey}`,
    lx: midX,
    ly: midY - 6,
  };
}

interface ProjectArchDiagramProps {
  diagram: ProjectArchitectureDiagram;
  title: string;
  compact?: boolean;
  className?: string;
}

export function ProjectArchDiagram({
  diagram,
  title,
  compact = false,
  className,
}: ProjectArchDiagramProps) {
  const nodeMap = new Map(diagram.nodes.map((node) => [node.id, node]));
  const markerId = `arrow-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-canvas',
        compact ? 'p-3' : 'p-4 sm:p-5',
        className,
      )}
    >
      <div
        tabIndex={0}
        role="region"
        aria-label={`Scrollable architecture diagram for ${title}`}
        className="overflow-x-auto rounded-lg"
      >
        <svg
          viewBox={`0 0 ${diagram.viewBoxWidth} ${diagram.viewBoxHeight}`}
          role="img"
          aria-label={`Architecture diagram for ${title}: ${diagram.caption}`}
          className={cn(
            'h-auto w-full',
            compact ? 'min-w-[360px] sm:min-w-0' : 'min-w-[460px] lg:min-w-0',
          )}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {diagram.edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;
            const { d, lx, ly } = getEdgePath(fromNode, toNode, edge.curve);
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1.6"
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                  markerEnd={`url(#${markerId})`}
                />
                {edge.label ? (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    {edge.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {diagram.nodes.map((node) => {
            const w = node.width ?? 150;
            const h = node.height ?? 60;
            const palette = NODE_COLORS[node.tone ?? 'slate'];
            return (
              <g key={node.id}>
                <rect
                  x={node.x}
                  y={node.y}
                  width={w}
                  height={h}
                  rx="10"
                  fill="var(--surface-card)"
                  stroke={palette.stroke}
                  strokeWidth="1.4"
                />
                <rect
                  x={node.x + 1}
                  y={node.y + 1}
                  width={w - 2}
                  height="6"
                  rx="3"
                  fill={palette.fill}
                />
                <text
                  x={node.x + w / 2}
                  y={node.y + 28}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + w / 2}
                  y={node.y + 45}
                  textAnchor="middle"
                  fill={palette.badge}
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {!compact ? (
        <figcaption className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted">
          {diagram.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
