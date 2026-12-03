# Portfolio Redesign Progress

Tracking checklist for the "Engineer's Notebook" redesign of [abubakerchughtai.me](https://abubakerchughtai.me).

## Setup & Baseline
- [x] Clone/update repository on `D:\Projects\abubaker-portfolio`
- [x] Configure `.cache` on `D:`, `.gitignore`, `.env.local`, and `.env.example`
- [x] Install dependencies & verification tooling (Playwright, axe-core, sharp, Lighthouse)
- [x] Capture "Before" screenshots (`/` and `/resume.html` at 375px & 1366px, light & dark) in `docs/screenshots/`

## Part 1 — Research
- [x] Study >= 12 top developer & engineer portfolios (14 studied) + hiring manager guidance
- [x] Write `docs/RESEARCH.md` (first 5 seconds, type, layout, motion, case study format, 10 shared patterns, 10 mistakes to avoid)

## Part 2 — Design System ("Engineer's Notebook")
- [x] Define CSS token system (light `#F6F4EF` & dark `#0E0E0C` themes, single contrast-verified accent `#B53D22` / `#E46F50`, zero gradients/glows)
- [x] Self-host SIL OFL `.woff2` display (`Newsreader`), sans (`Instrument Sans`), and mono (`JetBrains Mono`) fonts with `font-display: swap` and preload critical fonts (zero Google Fonts requests)
- [x] Write `docs/DESIGN.md` documenting theme default rationale, tokens, fluid `clamp()` type scale, spacing scale, and components

## Part 3 — Information Architecture, Case Studies & Routing
- [x] Capture fresh public-page screenshots of `https://buildcalcs.app` and `https://www.schoolosai.com` (desktop & mobile, light theme) and optimize to WebP/AVIF with explicit dimensions
- [x] Build Hero (above the fold at 1366×768 and 375×812, value proposition, status dot, proof chips, CTAs, resume link)
- [x] Build Selected Work section (BuildCalcs & SchoolOS AI large case-study cards, `buildcalcs` npm package card, Sentiment & LibTrack compact cards)
- [x] Build `/work/buildcalcs/` and `/work/schoolos-ai/` case study routes (Overview → Problem → Who it is for → What I built → Key decisions & trade-offs → SVG Architecture diagram → Quality → Results so far → What is next)
- [x] Build About (story + Now block, strictly grounded in `src/data`), Experience timeline, grouped Skills (no bars/%), compact Education & Research, sticky Header, accessible `Ctrl/Cmd + K` Command Menu, and Footer
- [x] Extend `scripts/prerender.mjs` for static HTML output per route (`/`, `/work/buildcalcs/`, `/work/schoolos-ai/`) and minimal `vercel.json`

## Part 4 — Contact Messages
- [x] Build Web3Forms contact form (`VITE_WEB3FORMS_ACCESS_KEY`, graceful missing-key fallback, botcheck honeypot, min time-on-form spam check, inline validation, sending/success/error states, custom subject line, direct channels alongside)
- [x] Reachable on home page and from every case study page

## Part 5 — SEO, Sharing & Resume
- [x] Per-page unique `<title>` (<= 60 chars), meta description (<= 155 chars), canonical, OG & Twitter tags, preserved 3 Google verification tags
- [x] Build-time 1200×630 OG image generator in "Engineer's Notebook" style for every page
- [x] Rich JSON-LD (`ProfilePage` + `Person` with `worksFor` SchoolOS AI & SkyBizz Technologies on `/`; `SoftwareApplication` + `CreativeWork` on case studies)
- [x] Update `public/sitemap.xml` (all routes, `2026-12-04`) and keep `public/robots.txt`
- [x] Redesign `public/resume.html` (1-page print-friendly) and regenerate 1-page `public/Abubaker-Chughtai-Resume.pdf` via `scripts/generate_resume.py`

## Part 6 — Check & Ship
- [x] Playwright suite: 16/16 passing — 200 status & prerendered HTML per route, zero horizontal scroll (`320, 375, 414, 768, 1024, 1366, 1920`), `axe` 0 violations (light & dark + open modal), keyboard command menu, mocked Web3Forms success & error states, theme toggle persistence
- [x] Lighthouse mobile (97–100, CLS 0, LCP 0.78–0.82s) & desktop (100 across all pages, LCP 0.38–0.53s) on `/`, `/work/buildcalcs/`, `/work/schoolos-ai/`
- [x] Capture "After" screenshots (375px & 1366px, light & dark) in `docs/screenshots/`
- [x] Write `docs/REDESIGN_REPORT.md`
- [x] Commit in small logical commits, push `main`, check Vercel access and deploy if authorized
