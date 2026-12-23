import { describe, expect, it } from 'vitest';
import { PORTFOLIO } from '@/data/portfolio';
import { PROJECTS } from '@/data/projects';
import { SKILL_ELEMENTS } from '@/data/skills';
import { ALL_CREDENTIALS, CREDENTIAL_TOTALS } from '@/data/credentials';
import { GITHUB_REPOS, GITHUB_REPO_COUNT } from '@/data/github-repos';
import { formatVerifiedResult, safeExternalUrl } from '@/lib/utils';

describe('The Intelligence Lab data invariants', () => {
  it('keeps unique Periodic Table symbols with TS=TypeScript and TE=Testing', () => {
    const symbols = SKILL_ELEMENTS.map((e) => e.symbol);
    expect(new Set(symbols).size).toBe(symbols.length);
    expect(SKILL_ELEMENTS.find((e) => e.symbol === 'TS')?.name).toBe('TypeScript');
    expect(SKILL_ELEMENTS.find((e) => e.symbol === 'TE')?.name).toBe('Testing');
  });

  it('indexes all 182 credentials cleanly (32 internships + 140 courses + 10 events)', () => {
    expect(ALL_CREDENTIALS.length).toBe(182);
    expect(CREDENTIAL_TOTALS).toEqual({
      total: 182,
      internships: 32,
      courses: 140,
      competitions: 10,
    });
  });

  it('has unique project slugs and valid skill-to-project references', () => {
    const slugs = new Set(PROJECTS.map((p) => p.slug));
    expect(slugs.size).toBe(PROJECTS.length);

    for (const el of SKILL_ELEMENTS) {
      for (const slug of el.projectSlugs) {
        expect(slugs.has(slug), `Missing project ${slug} referenced by ${el.symbol}`).toBe(true);
      }
    }
  });

  it('returns Evaluation in progress for unverified results and sanitizes URLs', () => {
    expect(formatVerifiedResult(undefined)).toEqual({
      text: 'Evaluation in progress',
      verified: false,
    });
    expect(safeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(safeExternalUrl('https://github.com/vijaymahes9080')).toBe(
      'https://github.com/vijaymahes9080',
    );
  });

  it('keeps AI lab metrics unfabricated and includes GitHub + LinkedIn links + 206 repos', () => {
    for (const mod of PORTFOLIO.aiLab.modules) {
      expect(mod.verifiedValue).toBeUndefined();
    }
    const ids = PORTFOLIO.contact.platformLinks.map((p) => p.id);
    expect(ids).toContain('github');
    expect(ids).toContain('linkedin');
    expect(PORTFOLIO.brand.title).toBe('AI & Software Engineer');
    expect(GITHUB_REPOS.length).toBe(GITHUB_REPO_COUNT);
    expect(GITHUB_REPO_COUNT).toBeGreaterThanOrEqual(200);
  });
});
