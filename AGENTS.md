# Privacy-Safe Portfolio Invariants

- **Identity**: Present strictly as `Engineering Portfolio`. Never use the disallowed combined role phrase (`AI` + ampersand + `Software Engineer`), and never introduce a real name, age, gender, photograph, phone number, home address, college/university, location, registration number, personal email, or identifying social handle in source files, `public/`, metadata, Open Graph tags, JSON-LD, sitemap, or `README.md`.
- **Single Source of Truth**: Keep all editable portfolio content, feature toggles, technology flags, metrics, and links inside `data/portfolio.ts`. Only render technologies and links explicitly enabled there.
- **No Fabricated Proof**: Never invent employers, testimonials, client logos, certifications, metrics, or project outcomes. When verified measurements are unavailable, render `Evaluation in progress`.
- **Static Privacy Gate**: Never place personal PDFs, photos, offer letters, or certificates inside `public/`. Run `npm run check:privacy` alongside `npm run typecheck` and `npm run build` before declaring any change complete.
