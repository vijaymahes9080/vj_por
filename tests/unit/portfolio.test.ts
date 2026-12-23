import { describe, expect, it } from 'vitest';
import { PORTFOLIO } from '@/data/portfolio';
import { formatMeasuredResult, safeExternalUrl } from '@/lib/utils';

describe('PORTFOLIO data integrity', () => {
  it('uses strictly privacy-safe role identity', () => {
    expect(PORTFOLIO.identity.roleTitle).toBe('Engineering Portfolio');
    expect(PORTFOLIO.identity.roleTitle.toLowerCase()).not.toContain('ai & software engineer');
  });

  it('has unique project slugs and valid architecture graph edges', () => {
    const slugs = PORTFOLIO.projectsSection.projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const project of PORTFOLIO.projectsSection.projects) {
      const nodeIds = new Set(project.architectureDiagram.nodes.map((n) => n.id));
      for (const edge of project.architectureDiagram.edges) {
        expect(nodeIds.has(edge.from)).toBe(true);
        expect(nodeIds.has(edge.to)).toBe(true);
      }
    }
  });

  it('ensures selected resume project slugs exist', () => {
    const validSlugs = new Set(PORTFOLIO.projectsSection.projects.map((p) => p.slug));
    for (const slug of PORTFOLIO.resumeSection.selectedProjectSlugs) {
      expect(validSlugs.has(slug)).toBe(true);
    }
  });

  it('renders Evaluation in progress whenever measuredResult is absent', () => {
    expect(formatMeasuredResult(undefined)).toEqual({
      text: 'Evaluation in progress',
      isVerified: false,
    });
    expect(formatMeasuredResult('   ')).toEqual({
      text: 'Evaluation in progress',
      isVerified: false,
    });
    expect(formatMeasuredResult('92% precision on held-out set')).toEqual({
      text: '92% precision on held-out set',
      isVerified: true,
    });
  });

  it('ensures AI lab cards contain zero fabricated measurements by default', () => {
    for (const metric of PORTFOLIO.aiLabSection.metrics) {
      expect(metric.measuredValue).toBeUndefined();
    }
  });

  it('sanitizes unsafe external URL protocols', () => {
    expect(safeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(safeExternalUrl('data:text/html,<script>')).toBeNull();
    expect(safeExternalUrl('')).toBeNull();
    expect(safeExternalUrl('https://github.com/example/repo')).toBe(
      'https://github.com/example/repo',
    );
  });
});
