import { ProjectItem } from '../data/projects';

const ART_META: Record<string, { accent: string; code: string }> = {
  'agrilink-ai': { accent: '#b7d18c', code: 'IOT / 01' },
  'repovision-ai': { accent: '#f06a3a', code: 'AI / 02' },
  'ai-job-hunter': { accent: '#efc06e', code: 'AI / 03' },
  'finshield-360': { accent: '#e98b78', code: 'SEC / 04' },
  'foundryiq-rag': { accent: '#b4b2f2', code: 'RAG / 05' },
  solarconnect: { accent: '#ecd06f', code: 'FULL / 06' },
};

function Glyph({ id, accent }: { id: string; accent: string }) {
  const paper = '#f4f0e8';

  if (id === 'agrilink-ai') {
    return (
      <>
        <circle cx="200" cy="118" r="44" stroke={accent} strokeWidth="1.4" />
        <ellipse
          cx="200"
          cy="118"
          rx="96"
          ry="27"
          stroke={paper}
          strokeOpacity="0.3"
          transform="rotate(-16 200 118)"
        />
        <ellipse
          cx="200"
          cy="118"
          rx="72"
          ry="20"
          stroke={accent}
          strokeOpacity="0.45"
          transform="rotate(24 200 118)"
        />
        <circle cx="130" cy="92" r="4" fill={accent} />
        <circle cx="277" cy="145" r="4" fill={accent} />
        <circle cx="200" cy="118" r="8" fill={paper} />
        <circle cx="200" cy="118" r="14" stroke={paper} strokeOpacity="0.35" />
        <path d="M60 210 L92 196 L124 204 L156 180 L188 192 L220 172 L252 184 L284 166 L316 178 L348 158" stroke={accent} strokeWidth="1.6" />
        <path d="M60 222 L92 214 L124 218 L156 206 L188 214 L220 200 L252 210 L284 198 L316 206 L348 194" stroke={paper} strokeOpacity="0.2" />
        <text x="58" y="62" fill={paper} fillOpacity="0.4" fontFamily="monospace" fontSize="8" letterSpacing="2">FIELD SIGNAL</text>
        <text x="286" y="62" fill={accent} fontFamily="monospace" fontSize="8" letterSpacing="2">LIVE</text>
      </>
    );
  }

  if (id === 'repovision-ai') {
    return (
      <>
        <path d="M154 70 H130 V190 H154" stroke={paper} strokeOpacity="0.4" />
        <path d="M246 70 H270 V190 H246" stroke={paper} strokeOpacity="0.4" />
        <rect x="168" y="82" width="64" height="7" fill={accent} />
        <rect x="168" y="100" width="96" height="4" fill={paper} fillOpacity="0.28" />
        <rect x="168" y="112" width="78" height="4" fill={paper} fillOpacity="0.28" />
        <rect x="168" y="124" width="88" height="4" fill={paper} fillOpacity="0.28" />
        <rect x="168" y="136" width="52" height="4" fill={paper} fillOpacity="0.28" />
        <circle cx="246" cy="164" r="18" stroke={accent} />
        <path d="M238 164 L244 170 L256 156" stroke={accent} strokeWidth="2" />
        <path d="M60 118 H112" stroke={paper} strokeOpacity="0.25" strokeDasharray="2 4" />
        <path d="M288 118 H340" stroke={paper} strokeOpacity="0.25" strokeDasharray="2 4" />
        <text x="60" y="112" fill={paper} fillOpacity="0.35" fontFamily="monospace" fontSize="8" letterSpacing="2">SCAN</text>
        <text x="296" y="112" fill={accent} fontFamily="monospace" fontSize="8" letterSpacing="2">VERIFY</text>
      </>
    );
  }

  if (id === 'ai-job-hunter') {
    return (
      <>
        {[80, 120, 160].map((y, index) => (
          <g key={y}>
            <rect x="72" y={y} width="182" height="24" stroke={paper} strokeOpacity="0.18" />
            <circle cx="88" cy={y + 12} r="4" fill={index === 0 ? accent : paper} fillOpacity={index === 0 ? 1 : 0.25} />
            <rect x="100" y={y + 8} width={index === 0 ? 84 : index === 1 ? 104 : 68} height="4" fill={paper} fillOpacity="0.35" />
            <rect x="100" y={y + 16} width={index === 0 ? 48 : 60} height="2" fill={paper} fillOpacity="0.18" />
          </g>
        ))}
        <path d="M286 88 V182" stroke={paper} strokeOpacity="0.2" />
        <path d="M286 182 V128" stroke={accent} strokeWidth="3" />
        <circle cx="286" cy="128" r="4" fill={accent} />
        <text x="302" y="124" fill={accent} fontFamily="monospace" fontSize="18">86</text>
        <text x="302" y="138" fill={paper} fillOpacity="0.35" fontFamily="monospace" fontSize="7">MATCH</text>
        <text x="72" y="62" fill={paper} fillOpacity="0.4" fontFamily="monospace" fontSize="8" letterSpacing="2">OPEN ROLES</text>
        <text x="286" y="62" fill={paper} fillOpacity="0.4" fontFamily="monospace" fontSize="8" letterSpacing="2">SCORE</text>
      </>
    );
  }

  if (id === 'finshield-360') {
    return (
      <>
        <path
          d="M200 54 L266 80 V142 C266 174 236 196 200 208 C164 196 134 174 134 142 V80 Z"
          stroke={accent}
          strokeWidth="1.6"
        />
        <path
          d="M200 70 L252 90 V140 C252 164 228 182 200 192 C172 182 148 164 148 140 V90 Z"
          stroke={paper}
          strokeOpacity="0.18"
        />
        <circle cx="200" cy="132" r="15" stroke={paper} strokeOpacity="0.55" />
        <path d="M200 147 V168" stroke={paper} strokeOpacity="0.55" />
        <path d="M62 96 H114" stroke={paper} strokeOpacity="0.2" strokeDasharray="2 5" />
        <path d="M286 96 H338" stroke={paper} strokeOpacity="0.2" strokeDasharray="2 5" />
        <path d="M62 168 H114" stroke={paper} strokeOpacity="0.2" strokeDasharray="2 5" />
        <path d="M286 168 H338" stroke={paper} strokeOpacity="0.2" strokeDasharray="2 5" />
        <text x="62" y="90" fill={paper} fillOpacity="0.35" fontFamily="monospace" fontSize="8" letterSpacing="2">THREAT</text>
        <text x="300" y="90" fill={accent} fontFamily="monospace" fontSize="8" letterSpacing="2">DEFEND</text>
      </>
    );
  }

  if (id === 'foundryiq-rag') {
    return (
      <>
        <rect x="138" y="58" width="124" height="34" stroke={paper} strokeOpacity="0.3" />
        <text x="200" y="79" textAnchor="middle" fill={paper} fillOpacity="0.6" fontFamily="monospace" fontSize="8" letterSpacing="1">QUERY</text>
        <path d="M200 92 V112" stroke={accent} />
        <rect x="110" y="112" width="80" height="34" stroke={accent} strokeOpacity="0.6" />
        <text x="150" y="133" textAnchor="middle" fill={accent} fontFamily="monospace" fontSize="8" letterSpacing="1">VECTOR</text>
        <rect x="210" y="112" width="80" height="34" stroke={paper} strokeOpacity="0.3" />
        <text x="250" y="133" textAnchor="middle" fill={paper} fillOpacity="0.6" fontFamily="monospace" fontSize="8" letterSpacing="1">KEYWORD</text>
        <path d="M150 146 V166 H200" stroke={paper} strokeOpacity="0.3" />
        <path d="M250 146 V166 H200" stroke={paper} strokeOpacity="0.3" />
        <rect x="138" y="166" width="124" height="34" stroke={accent} />
        <text x="200" y="187" textAnchor="middle" fill={paper} fontFamily="monospace" fontSize="8" letterSpacing="1">GROUNDED ANSWER</text>
        <circle cx="150" cy="129" r="2" fill={accent} />
        <circle cx="250" cy="129" r="2" fill={paper} fillOpacity="0.35" />
      </>
    );
  }

  return (
    <>
      <circle cx="272" cy="82" r="24" stroke={accent} />
      <path d="M272 58 V50 M272 114 V106 M248 82 H240 M304 82 H296 M255 65 L249 59 M289 99 L295 105 M289 65 L295 59 M255 99 L249 105" stroke={accent} />
      <path d="M96 190 V136 L160 96 L224 136 V190" stroke={paper} strokeOpacity="0.6" />
      <path d="M120 190 V146 L160 120 L200 146 V190" stroke={paper} strokeOpacity="0.22" />
      <path d="M144 190 H220 L246 166 H170 Z" stroke={accent} />
      <path d="M158 178 H232 M170 166 H244" stroke={paper} strokeOpacity="0.18" />
      <path d="M160 96 V78" stroke={paper} strokeOpacity="0.25" />
      <text x="72" y="62" fill={paper} fillOpacity="0.4" fontFamily="monospace" fontSize="8" letterSpacing="2">SIZING</text>
      <text x="300" y="62" fill={accent} fontFamily="monospace" fontSize="8" letterSpacing="2">ROI</text>
    </>
  );
}

export default function CaseArt({
  project,
  index,
  className = '',
}: {
  project: ProjectItem;
  index: number;
  className?: string;
}) {
  const meta = ART_META[project.id] ?? ART_META['repovision-ai'];
  const ordinal = String(index + 1).padStart(2, '0');

  return (
    <div className={`case-grid relative overflow-hidden border border-paper/15 bg-ink text-paper ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-8 select-none font-display text-[10rem] leading-none text-paper/[0.045]"
      >
        {ordinal}
      </div>

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.18em]">
          <span className="text-paper/40">Fig. {ordinal} / {project.category}</span>
          <span style={{ color: meta.accent }}>{meta.code}</span>
        </div>

        <svg
          viewBox="0 0 400 250"
          className="my-4 w-full"
          fill="none"
          role="img"
          aria-label={`Abstract architecture diagram for ${project.title}`}
        >
          <Glyph id={project.id} accent={meta.accent} />
        </svg>

        <div className="flex items-end justify-between gap-4">
          <p className="max-w-[78%] font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-paper/35">
            {project.title} / {project.year}
          </p>
          <span className="h-2.5 w-12 shrink-0" style={{ backgroundColor: meta.accent }} />
        </div>
      </div>
    </div>
  );
}
