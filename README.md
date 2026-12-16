# Abubaker Chughtai — Portfolio

Personal software engineering portfolio built with Vite, React 19, and Tailwind CSS using the **Engineer's Notebook** design system (`#F6F4EF` light paper / `#0E0E0C` dark ink), pre-rendered to static HTML routes for [abubakerchughtai.me](https://abubakerchughtai.me/).

## Local development & quality scripts

```bash
npm install
npm run dev          # Vite dev server
npm run lint         # Oxlint across src/, scripts/, tests/
npm run test:unit    # Node built-in test runner for pure BuildCalcs slab demo math
npm run build        # Syncs resume HTML + OG PNGs + Vite bundle + static route prerender
npm run test:e2e     # Full Playwright + axe-core regression suite against built dist/
npm run preview      # Preview production dist/ locally
```

## Metrics & Resume Pipeline

Repeated portfolio figures (BuildCalcs counts, test totals, lighthouse audit dates, role titles, and project statuses) live in `src/data/metrics.json`.

- **HTML resume (`public/resume.html`):** generated automatically during `npm run build` via `scripts/generate-resume-html.mjs` from `scripts/resume.template.html` + `src/data/metrics.json`.
- **PDF resume (`public/Abubaker-Chughtai-Resume.pdf`):** regenerated as a single A4 page via Python (`reportlab` in `.cache/venv` if installed):

```bash
.\.cache\venv\Scripts\python.exe scripts/generate_resume.py
```

## Contact Form Configuration (Web3Forms)

Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` (never commit `.env.local`) before building production bundles so client-side submissions route to Web3Forms. If omitted or unset, the form degrades gracefully to a direct email fallback (`mabubakerchughtai120@gmail.com`).

## Production Deployment (Manual Only)

Live site: [abubakerchughtai.me](https://abubakerchughtai.me/)

- The original GitHub repository remains the source repository; **GitHub pushes do not automatically update Vercel**.
- Run `npm run lint`, `npm run test:unit`, `npm run build`, and `npm run test:e2e`, then manually deploy the `dist/` output to the existing Vercel project `abubakerchughtai`.
- Keep all three Google Search Console verification `<meta name="google-site-verification">` tags in `index.html` untouched.
- The former GitHub Pages workflow remains retired to prevent accidental republication.
