import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

test.describe('Privacy-safe portfolio E2E verification', () => {
  test('renders cleanly across viewports without console errors or horizontal overflow', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const loc = msg.location().url || '';
        consoleErrors.push(`${msg.text()} (${loc})`);
      }
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('/nonexistent')) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `Horizontal overflow at ${vp.name}`).toBeLessThanOrEqual(1);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test('passes WCAG 2.1/2.2 AA axe-core checks in both light and dark modes', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const lightResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      lightResults.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([]);

    // Toggle dark mode and verify persistence + contrast (wait for CSS color transition to settle)
    await page.getByRole('button', { name: /switch to dark theme/i }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.waitForTimeout(400);

    const darkResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      darkResults.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([]);

    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveClass(/dark/);
  });

  test('exercises navigation, mobile menu, filters, diagrams, code tabs, and contact form', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Hero workflow node switch & 3D shading breakdown toggle
    await page.getByRole('button', { name: /Decision/i }).click();
    await expect(page.getByText(/Verification & Policy/i)).toBeVisible();
    const clayBtn = page.getByRole('group', { name: /Hero 3D shading mode/i }).getByRole('button', { name: /clay/i });
    if (await clayBtn.isVisible()) {
      await clayBtn.click();
      await expect(clayBtn).toHaveAttribute('aria-pressed', 'true');
    }

    // Project filters
    const filterBar = page.getByRole('tablist', { name: /Filter projects/i });
    await filterBar.getByRole('tab', { name: /Research/i }).click();
    await expect(page.getByRole('heading', { name: /Hybrid RAG Documentation Assistant/i })).toBeVisible();
    await filterBar.getByRole('tab', { name: /All/i }).click();

    // System design annotation inspector & 3D Isometric Stack toggle
    await page.getByRole('button', { name: 'Rate limiting' }).click();
    await expect(page.getByText(/Token-bucket quotas/i)).toBeVisible();
    const stack3dBtn = page.getByRole('button', { name: /3D Isometric Stack/i });
    await stack3dBtn.click();
    await expect(stack3dBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: /L1 · Client/i })).toBeVisible();

    // Code quality keyboard tabs
    const apiTab = page.getByRole('tab', { name: 'API' });
    await apiTab.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'AI pipeline' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByText('pipeline/verify_claims.py')).toBeVisible();

    // Contact form validation + unconfigured safe handling
    await page.waitForTimeout(2100);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByText(/Provide a work email/i)).toBeVisible();

    await page.getByLabel(/Reply email or profile URL/i).fill('team@company.example');
    await page
      .getByLabel(/^Message/i)
      .fill('Interested in discussing an AI and backend engineering opportunity.');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(
      page.getByRole('status').filter({ hasText: /NEXT_PUBLIC_CONTACT_ENDPOINT/i }).first(),
    ).toBeVisible();

    // Case study route renders all 10 sections
    await page.goto('/projects/evidence-verified-repo-analyzer/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: '1. Context' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '10. Next iteration' })).toBeVisible();

    // Mobile menu open & Escape close
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const toggle = page.getByRole('button', { name: /Open navigation menu/i });
    await toggle.click();
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();
  });

  test('verifies 404 route and privacy/accessibility/resume pages load cleanly', async ({ page }) => {
    for (const route of ['/resume/', '/privacy/', '/accessibility/']) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
    }

    const res404 = await page.goto('/does-not-exist/', { waitUntil: 'networkidle' });
    expect(res404?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });
});
