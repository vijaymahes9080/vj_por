'use client';

interface ProjectArtworkProps {
  slug: string;
}

/**
 * Six bespoke architectural visualizations — one unique graphic identity
 * per featured project (replacing repetitive wireframe cubes).
 */
export function ProjectArtwork({ slug }: ProjectArtworkProps) {
  switch (slug) {
    case 'repovision-ai':
      return (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <g stroke="#2b3550" strokeWidth="1.5" opacity="0.6">
            <line x1="70" y1="65" x2="180" y2="110" />
            <line x1="70" y1="155" x2="180" y2="110" />
            <line x1="180" y1="110" x2="290" y2="65" />
            <line x1="180" y1="110" x2="290" y2="155" />
            <line x1="180" y1="110" x2="290" y2="110" strokeDasharray="5 5" />
          </g>
          <rect x="28" y="42" width="84" height="46" rx="10" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.5" />
          <text x="70" y="69" textAnchor="middle" fill="#121a2e" fontSize="10" fontFamily="monospace">AST SNAP</text>
          <rect x="28" y="132" width="84" height="46" rx="10" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.5" />
          <text x="70" y="159" textAnchor="middle" fill="#121a2e" fontSize="10" fontFamily="monospace">EVIDENCE</text>
          <circle cx="180" cy="110" r="34" fill="#121a2e" />
          <text x="180" y="114" textAnchor="middle" fill="#f8f5ee" fontSize="10" fontFamily="monospace">ROUTER</text>
          <rect x="248" y="42" width="88" height="36" rx="8" fill="#efe8db" stroke="#8a6d46" strokeWidth="1.5" />
          <text x="292" y="64" textAnchor="middle" fill="#121a2e" fontSize="9" fontFamily="monospace">VERIFIER</text>
          <rect x="248" y="92" width="88" height="36" rx="8" fill="#32604e" />
          <text x="292" y="114" textAnchor="middle" fill="#f8f5ee" fontSize="9" fontFamily="monospace">GROUNDED</text>
          <rect x="248" y="142" width="88" height="36" rx="8" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.5" />
          <text x="292" y="164" textAnchor="middle" fill="#121a2e" fontSize="9" fontFamily="monospace">PKCE EXPORT</text>
        </svg>
      );

    case 'agrilink-iot':
      return (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          {[148, 128, 108, 88].map((y, i) => (
            <path
              key={y}
              d={`M 20 ${y} Q 100 ${y - 26 + i * 4}, 180 ${y - 6} T 340 ${y - 12}`}
              fill="none"
              stroke={i === 0 ? '#121a2e' : i === 2 ? '#32604e' : '#8a6d46'}
              strokeWidth={i === 0 ? 2 : 1.3}
              opacity={0.85 - i * 0.14}
            />
          ))}
          {[
            { cx: 88, cy: 132, label: 'N-01' },
            { cx: 180, cy: 102, label: 'ESP32' },
            { cx: 274, cy: 118, label: 'N-15' },
          ].map((node) => (
            <g key={node.label}>
              <circle cx={node.cx} cy={node.cy} r="22" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.5" />
              <circle cx={node.cx} cy={node.cy} r="5" fill="#32604e" />
              <text x={node.cx} y={node.cy + 36} textAnchor="middle" fill="#121a2e" fontSize="9" fontFamily="monospace">{node.label}</text>
            </g>
          ))}
          <path d="M 88 132 L 180 102 L 274 118" fill="none" stroke="#121a2e" strokeDasharray="4 4" strokeWidth="1.5" />
          <rect x="118" y="24" width="124" height="32" rx="16" fill="#121a2e" />
          <text x="180" y="44" textAnchor="middle" fill="#f8f5ee" fontSize="9.5" fontFamily="monospace">LSTM + AUTOENCODER</text>
          <line x1="180" y1="56" x2="180" y2="80" stroke="#32604e" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );

    case 'job-hunter':
      return (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <rect x="24" y="64" width="90" height="92" rx="12" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.5" />
          <text x="69" y="96" textAnchor="middle" fill="#58554f" fontSize="8.5" fontFamily="monospace">STAGE 01</text>
          <text x="69" y="118" textAnchor="middle" fill="#121a2e" fontSize="11" fontWeight="700" fontFamily="sans-serif">Prepared</text>
          <line x1="42" y1="134" x2="96" y2="134" stroke="#ddd5c6" strokeWidth="3" strokeLinecap="round" />

          <line x1="114" y1="110" x2="135" y2="110" stroke="#121a2e" strokeWidth="2" />
          <rect x="135" y="54" width="90" height="112" rx="12" fill="#121a2e" />
          <text x="180" y="92" textAnchor="middle" fill="#c8a97e" fontSize="8.5" fontFamily="monospace">HUMAN GATE</text>
          <text x="180" y="116" textAnchor="middle" fill="#f8f5ee" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">Approved</text>
          <circle cx="180" cy="142" r="9" fill="#32604e" />

          <line x1="225" y1="110" x2="246" y2="110" stroke="#32604e" strokeWidth="2" />
          <rect x="246" y="64" width="90" height="92" rx="12" fill="#efe8db" stroke="#32604e" strokeWidth="1.5" />
          <text x="291" y="96" textAnchor="middle" fill="#32604e" fontSize="8.5" fontFamily="monospace">AUDITED</text>
          <text x="291" y="118" textAnchor="middle" fill="#121a2e" fontSize="11" fontWeight="700" fontFamily="sans-serif">Submitted</text>
          <line x1="264" y1="134" x2="318" y2="134" stroke="#32604e" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'whatsapp-crm-agent':
      return (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <rect x="26" y="88" width="76" height="44" rx="22" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.5" />
          <text x="64" y="114" textAnchor="middle" fill="#121a2e" fontSize="9.5" fontFamily="monospace">INBOUND</text>
          <path d="M 102 110 L 146 110" stroke="#121a2e" strokeWidth="1.5" />
          <polygon points="180,68 220,110 180,152 140,110" fill="#121a2e" />
          <text x="180" y="108" textAnchor="middle" fill="#f8f5ee" fontSize="9" fontFamily="monospace">AGENT</text>
          <text x="180" y="121" textAnchor="middle" fill="#c8a97e" fontSize="8" fontFamily="monospace">ROUTER</text>
          <path d="M 220 96 L 256 64 L 332 64" fill="none" stroke="#32604e" strokeWidth="1.6" />
          <path d="M 220 124 L 256 156 L 332 156" fill="none" stroke="#8a6d46" strokeWidth="1.6" strokeDasharray="4 4" />
          <rect x="256" y="42" width="80" height="38" rx="10" fill="#32604e" />
          <text x="296" y="65" textAnchor="middle" fill="#f8f5ee" fontSize="9" fontFamily="monospace">CRM SLOT</text>
          <rect x="256" y="138" width="80" height="38" rx="10" fill="#efe8db" stroke="#8a6d46" strokeWidth="1.5" />
          <text x="296" y="161" textAnchor="middle" fill="#121a2e" fontSize="9" fontFamily="monospace">HANDOFF</text>
        </svg>
      );

    case 'foundryiq-rag':
      return (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          {[42, 92, 142].map((y, idx) => (
            <g key={y}>
              <rect x="28" y={y} width="66" height="34" rx="6" fill="#fbf8f2" stroke="#121a2e" strokeWidth="1.3" />
              <line x1="40" y1={y + 12} x2="82" y2={y + 12} stroke="#8a6d46" strokeWidth="2" />
              <line x1="40" y1={y + 22} x2="72" y2={y + 22} stroke="#ddd5c6" strokeWidth="2" />
              <line x1="94" y1={y + 17} x2="178" y2={idx === 1 ? 110 : idx === 0 ? 74 : 146} stroke="#2b3550" strokeDasharray="3 3" strokeWidth="1.4" />
            </g>
          ))}
          <rect x="148" y="54" width="66" height="36" rx="10" fill="#121a2e" />
          <text x="181" y="76" textAnchor="middle" fill="#f8f5ee" fontSize="9" fontFamily="monospace">VECTOR</text>
          <rect x="148" y="128" width="66" height="36" rx="10" fill="#efe8db" stroke="#121a2e" strokeWidth="1.5" />
          <text x="181" y="150" textAnchor="middle" fill="#121a2e" fontSize="9" fontFamily="monospace">BM25</text>
          <path d="M 214 72 L 260 110 M 214 146 L 260 110" stroke="#32604e" strokeWidth="1.8" />
          <circle cx="294" cy="110" r="36" fill="#32604e" />
          <text x="294" y="106" textAnchor="middle" fill="#f8f5ee" fontSize="9.5" fontFamily="monospace">FUSION</text>
          <text x="294" y="120" textAnchor="middle" fill="#f8f5ee" opacity="0.8" fontSize="8" fontFamily="monospace">PINNED</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          {[
            { x: 24, label: 'LOAD', bg: '#fbf8f2', fg: '#121a2e' },
            { x: 106, label: 'CHUNK', bg: '#efe8db', fg: '#121a2e' },
            { x: 188, label: 'CHAIN', bg: '#121a2e', fg: '#f8f5ee' },
            { x: 270, label: 'JSON', bg: '#32604e', fg: '#f8f5ee' },
          ].map((block, i) => (
            <g key={block.label}>
              <rect x={block.x} y="76" width="66" height="68" rx="12" fill={block.bg} stroke="#121a2e" strokeWidth="1.4" />
              <text x={block.x + 33} y="114" textAnchor="middle" fill={block.fg} fontSize="10" fontFamily="monospace">{block.label}</text>
              {i < 3 ? <line x1={block.x + 66} y1="110" x2={block.x + 82} y2="110" stroke="#121a2e" strokeWidth="1.8" /> : null}
            </g>
          ))}
          <path d="M 221 76 C 221 38, 139 38, 139 76" fill="none" stroke="#8a6d46" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="180" y="34" textAnchor="middle" fill="#8a6d46" fontSize="8.5" fontFamily="monospace">TYPED RETRY LOOP</text>
        </svg>
      );
  }
}
