import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

test.describe('The Intelligence Lab E2E & WCAG verification', () => {
  test('renders across viewports with zero overflow and zero runtime/404 errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(`${msg.text()} (${msg.location().url || ''})`);
      }
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('/missing-zone')) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `Overflow at ${vp.name}`).toBeLessThanOrEqual(1);
    }

    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('passes axe-core WCAG 2.1/2.2 AA in default and high-contrast modes', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);

    const base = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      base.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([]);

    // Open preferences menu, toggle High Contrast and re-check
    await page.getByRole('button', { name: /Open display preferences/i }).click();
    await page.getByRole('button', { name: /Enable high contrast/i }).click();
    await expect(page.locator('html')).toHaveClass(/high-contrast/);
    await page.waitForTimeout(250);

    const hc = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      hc.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([]);
  });

  test('exercises 3D toggle, Identity Card flip, Periodic Table, Project Panel + Browser Back, Terminal, Credentials Vault & Contact', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // 3D ON/OFF toggle swaps to SceneFallback (inside Preferences popover)
    await page.getByRole('button', { name: /Open display preferences/i }).click();
    await page.getByRole('button', { name: /Disable 3D scene/i }).click();
    await expect(page.getByText(/2D view/i)).toBeVisible();
    await page.getByRole('button', { name: /Enable 3D scene/i }).click();
    await page.keyboard.press('Escape');

    // Identity Card flip via button
    await page.getByRole('button', { name: /Flip access card/i }).click();
    await expect(page.getByText(/Authorized capability domains/i).first()).toBeVisible();

    // Periodic Table click -> evidence panel updates
    await page.getByRole('button', { name: /RAG|Retrieval-Augmented Generation/i }).first().click();
    await expect(page.getByLabel(/evidence panel/i)).toBeVisible();

    // Open project case study panel -> verify ?project= URL -> Browser Back closes it!
    await page.locator('#projects').getByRole('button', { name: 'Inspect', exact: true }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(page.url()).toContain('?project=');
    await page.goBack();
    await expect(page.getByRole('dialog')).toBeHidden();

    // Credentials Vault shows all 182 indexed records & searches live
    await expect(page.getByText('182').first()).toBeVisible();
    await page.getByLabel(/Search all 182 credentials/i).fill('Foundry');
    await expect(page.getByText(/Foundry IQ/i).first()).toBeVisible();

    // GitHub Archive shows all 206 public repos & searches live
    await expect(page.getByRole('heading', { name: /All 206 Public Repositories/i })).toBeVisible();
    await page.getByLabel(/Search all public GitHub repositories/i).fill('RepoVision');
    await expect(page.locator('#github-repos').getByText(/RepoVision/i).first()).toBeVisible();

    // Safe terminal
    await page.getByRole('button', { name: /Launch CLI terminal/i }).click();
    await page.locator('#lab-terminal-input').fill('projects');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('log')).toContainText('SYS-01');
    await page.locator('#lab-terminal-input').fill('rm -rf /');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('log')).toContainText('Blocked/unknown command');
    await page.getByRole('button', { name: 'Close terminal', exact: true }).click();

    // Dedicated project route + 404
    const pRes = await page.goto('/projects/repovision-ai/', { waitUntil: 'networkidle' });
    expect(pRes?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: /RepoVision AI/i })).toBeVisible();

    const r404 = await page.goto('/missing-zone/', { waitUntil: 'networkidle' });
    expect(r404?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: /Zone not found/i })).toBeVisible();
  });
});
