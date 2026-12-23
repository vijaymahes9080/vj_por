# Engineering Portfolio — Privacy-Safe Build

A production-ready, strictly privacy-safe portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**, configured for **GitHub Pages** static export.

## Privacy Guarantees

- Uses a strictly neutral title (**`Engineering Portfolio`**) with zero personal identity markers.
- Contains **no** real name, age, gender, photograph, phone number, home address, educational institution, location, registration number, or raw email address in application code, `public/`, metadata, Open Graph tags, JSON-LD, or static output.
- All editable content, technology toggles, project records, evaluation slots, and optional links live in one documented file: **`data/portfolio.ts`**.
- Unverified project metrics automatically render **`Evaluation in progress`**, and AI Lab cards never display fabricated numbers.
- Automated static privacy gate (`npm run check:privacy`) inspects source files, `public/`, and compiled `out/` before deployment.

> **Sample Records Notice:** Project entries, journey milestones, and architectural snippets are anonymized reference/sample records clearly flagged in `data/portfolio.ts`. Replace them with verified links and reproducible measurements before sharing publicly.

## Project Structure

```text
app/
  layout.tsx                 # Fonts, anti-FOUC theme init, SEO/OG/JSON-LD, landmarks
  page.tsx                   # Composes all portfolio sections
  projects/[slug]/page.tsx   # Static 10-part featured case-study routes
  resume/page.tsx            # Printable privacy-safe technical profile
  privacy/page.tsx           # Privacy notice
  accessibility/page.tsx     # Accessibility statement
  not-found.tsx              # Custom 404 page
  error.tsx                  # Route error boundary
  global-error.tsx           # Root error boundary
  loading.tsx                # Non-blocking loading skeleton
  sitemap.ts                 # Static sitemap.xml generator
  robots.ts                  # Static robots.txt generator
components/
  layout/                    # Navbar, Footer, ThemeProvider, SkipLink, SectionWrapper
  sections/                  # Hero, Value, Expertise, Projects, AI Lab, Engineering, etc.
  projects/                  # ProjectCard, ProjectFilterBar, CaseStudyView
  diagrams/                  # HeroWorkflowDiagram, HeroIntelligence3D, ProjectArchDiagram, SystemDesignDiagram, SystemStack3D
  ui/                        # Button, Badge, CodeBlock, SectionHeader, LiveRegion, EmptyState
data/
  portfolio.ts               # Single editable source of truth
lib/
  types.ts                   # Strict TypeScript configuration schema
  contact.ts                 # Zod validation, honeypot, cooldown, HTTPS form adapter
  seo.ts                     # Privacy-safe Metadata & JSON-LD helpers
  theme.ts                   # Anti-FOUC light/dark persistence script
  analytics.ts               # Cookieless no-op analytics hook
  utils.ts                   # Shared helpers
public/
  icon.svg                   # Geometric node mark (no initials or photo)
  og-image.svg               # Privacy-safe social preview card
  .nojekyll                  # Ensures GitHub Pages serves `_next/` assets
styles/
  globals.css                # Tailwind v4 tokens, dark theme, motion & print styles
scripts/
  check-privacy.mjs          # Automated PII & forbidden-asset scanner
  serve-out.mjs              # Local static preview server for Playwright E2E
tests/
  unit/                      # Vitest suites
  e2e/                       # Playwright + @axe-core/playwright accessibility tests
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification & Quality Gates

```bash
npm run typecheck       # Next.js typegen + strict TypeScript check
npm run lint            # ESLint (Next.js + accessibility rules)
npm run test            # Vitest unit tests (data integrity + contact validation)
npm run build           # Static export build into ./out
npm run check:privacy   # PII & unapproved public/ asset gate
npm run test:e2e        # Playwright + axe-core WCAG 2.1/2.2 AA verification
```

Run `npm run verify` to execute typecheck, lint, unit tests, static build, and the privacy gate together.

### Custom Privacy Denylist

To block specific personal strings without committing them into source control, pass a comma-separated list via environment variable (or GitHub Actions secret `PRIVACY_DENYLIST`):

```bash
PRIVACY_DENYLIST="term1,term2,term3" npm run check:privacy
```

## Customizing Content

1. Open **`data/portfolio.ts`**.
2. Set `enabled: true | false` under `expertiseSection.categories` to show only technologies you genuinely use.
3. Update `projectsSection.projects` with verified URLs and add `measuredResult` **only** when backed by reproducible evidence.
4. Set `flags.experienceMode` to `'professional'` only when adding verified employer roles.
5. Keep personal PDFs out of `public/`. If you later publish a **redacted**, privacy-safe PDF at `public/resume.pdf`, set `resumeSection.downloadUrl: '/resume.pdf'` and build with `ALLOW_RESUME_PDF=true`.

## Contact Form Configuration

No personal email address is embedded in source code. To enable live submissions:

1. Provision an HTTPS form receiver (e.g., Formspree, Web3Forms, or your own serverless endpoint).
2. Add the repository variable **`NEXT_PUBLIC_CONTACT_ENDPOINT`** in GitHub → **Settings → Secrets and variables → Actions → Variables**.
3. Without this variable, the form validates normally and displays an explicit configuration notice rather than faking delivery.

## GitHub Pages Deployment

The included workflow `.github/workflows/deploy.yml` runs on pushes to `main`:

1. Enables **Typecheck → Lint → Unit Tests → Static Build (`./out`) → Privacy Gate**.
2. Automatically sets `NEXT_PUBLIC_BASE_PATH` to `/<repo-name>` (or empty string for `<owner>.github.io` repos).
3. Publishes `./out` via `actions/deploy-pages@v4`.

Enable GitHub Pages in repository settings: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Cleaning Historical Repository Files (Optional Manual Step)

This migration removes personal assets from `public/` so nothing personal enters the compiled `./out` bundle. If older commits or root-level archive folders remain in your repository, review and relocate or purge them manually outside Git before making the repository public.
