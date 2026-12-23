'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2 } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export function CodeQualitySection() {
  const { codeQualitySection } = PORTFOLIO;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab = codeQualitySection.tabs[activeIndex] ?? codeQualitySection.tabs[0];

  function selectTab(index: number) {
    setActiveIndex(index);
    const target = codeQualitySection.tabs[index];
    if (target) trackEvent('code_tab_switch', { tab: target.id });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const count = codeQualitySection.tabs.length;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (activeIndex + 1) % count;
      selectTab(next);
      tabRefs.current[next]?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = (activeIndex - 1 + count) % count;
      selectTab(prev);
      tabRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectTab(0);
      tabRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      selectTab(count - 1);
      tabRefs.current[count - 1]?.focus();
    }
  }

  if (!activeTab) return null;

  return (
    <SectionWrapper id="code-quality" labelledBy="code-quality-heading" tone="surface">
      <SectionHeader
        id="code-quality-heading"
        label="Code quality"
        title={codeQualitySection.title}
        subtitle={codeQualitySection.subtitle}
        action={
          <Link
            href={codeQualitySection.verifiedLinkHref}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-line-strong bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            <Code2 className="h-4 w-4 text-accent-blue-text" aria-hidden="true" />
            {codeQualitySection.verifiedLinkLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mt-8 rounded-2xl border border-line bg-canvas p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div
            role="tablist"
            aria-label="Architectural code examples"
            onKeyDown={handleKeyDown}
            className="flex flex-wrap gap-2"
          >
            {codeQualitySection.tabs.map((tab, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`code-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`code-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(index)}
                  className={cn(
                    'min-h-[38px] rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors',
                    selected
                      ? 'border-accent-blue bg-accent-blue text-white'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink',
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab.isArchitecturalExample ? (
            <Badge tone="violet" mono>
              Architectural example
            </Badge>
          ) : null}
        </div>

        <div
          role="tabpanel"
          id={`code-panel-${activeTab.id}`}
          aria-labelledby={`code-tab-${activeTab.id}`}
          className="mt-4 space-y-3"
        >
          <p className="text-xs leading-relaxed text-ink-muted">{activeTab.caption}</p>
          <CodeBlock
            code={activeTab.code}
            language={activeTab.language}
            filename={activeTab.filename}
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
