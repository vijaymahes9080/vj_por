import { MARQUEE_ITEMS } from '../data/site';

export default function TechMarquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="overflow-hidden border-y border-ink/20 bg-paper py-3.5 text-ink" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-8 motion-reduce:animate-none sm:gap-10">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-8 sm:gap-10">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
              {item}
            </span>
            <span className="text-[13px] text-flare">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
