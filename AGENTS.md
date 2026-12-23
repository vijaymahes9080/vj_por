# Portfolio Invariants — THE INTELLIGENCE LAB

- **Identity**: Present as **Vijay Pradhap S** — **`AI & Software Engineer`** (MCA & B.Sc. Computer Science, Gandhigram Rural Institute, Tamil Nadu, India). Use the neutral, faceless, stylized 3D engineer hologram avatar (no real photograph on the public site).
- **Real Proof Only**: Never invent employers, clients, testimonials, certifications, or project metrics. Unverified metrics render **`Evaluation in progress`**.
- **Contact & Sensitive PII Guard**: Never expose raw personal email addresses, direct email links, phone numbers, home addresses, or offer-letter/registration IDs in source files, `public/`, metadata, or compiled `out/`. Keep the contact form endpoint configurable via `NEXT_PUBLIC_CONTACT_ENDPOINT` (disabled by default).
- **Single Source of Truth**: Keep all editable content in `data/` (`portfolio.ts`, `projects.ts`, `skills.ts`, `credentials.ts`, `github-repos.ts`).
- **Static Privacy Gate**: Keep `public/` free of personal PDFs, photos, and certificates. Run `npm run check:privacy` alongside `npm run typecheck`, `npm run test`, and `npm run build` before pushing.
