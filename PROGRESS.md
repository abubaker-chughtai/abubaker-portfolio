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

## Phase 1 — Personal Branding, Positioning & Content Accuracy (2026-12-16)
- [x] Centralized repeated metrics and positioning into `src/data/metrics.json` (+ `src/data/metrics.js` re-export) consumed across UI modules, `scripts/generate-resume-html.mjs`, `scripts/prerender.mjs`, `scripts/generate-og.mjs`, `scripts/generate_resume.py`, and `tests/portfolio.spec.js`
- [x] Positioned profile as **Full-Stack Engineer & Product Builder** with hero headline `"I build reliable software for real-world workflows."`, and updated `Person` JSON-LD in `index.html` and `scripts/prerender.mjs` from `alumniOf` to `affiliation` to reflect active BSSE enrollment at UMT Lahore without implying graduation
- [x] Reordered Selected Work hierarchy to: 1. BuildCalcs, 2. SchoolOS AI, 3. SkyBizz Technologies, 4. `buildcalcs` npm package, 5. Academic coursework (`Sentiment Analysis`, `LibTrack`), with explicit status labels (`Live public product`, `Pilot in preparation`, `Desktop commercial · Cloud in development`)
- [x] Verified BuildCalcs statistics from `D:\Projects\Tool Website` (`48` calculators, `45` guides, `9` hubs, `177` static pages, `1,151` Vitest unit tests across `85` files, `151` Playwright E2E tests, `0` axe violations, `Dec 12, 2026` Mobile Lighthouse `96–99` Performance and `100` Accessibility/Best Practices/SEO across `6` tested routes, `48/48` independent formula match, and `Dec 16, 2026` GSC indexing snapshot of `118` indexed URLs / `123` sitemap URLs read `Dec 15, 2026`; omitted `2,503` GSC impressions due to unverifiable reporting period)
- [x] Corrected technical claims across SchoolOS AI (PostgreSQL RLS scoped to authenticated queries + policy/service-role discipline), SkyBizz (backup-first desktop updates rather than guaranteed zero data loss), and `buildcalcs` npm (`v0.1.1` as a separate standalone JS subset of 8 estimators), and renamed misleading results headings (`Current status & readiness`, `Current product status`, `Engineering verification`)
- [x] Synchronized `public/resume.html` (via `scripts/resume.template.html` + `scripts/generate-resume-html.mjs` in `npm run build`) and `public/Abubaker-Chughtai-Resume.pdf` (via `scripts/generate_resume.py`, verified `1` A4 page) from `src/data/metrics.json`, plus `public/sitemap.xml` (`2026-12-16`) and regenerated `public/og/*.png` cards while preserving all routes, redirects, Google verification tags, and Web3Forms integration
- [x] Closed Phase 1 cleanly: installed `oxlint` (`^1.98.0`) as devDependency, added `"lint": "oxlint"` + `.oxlintrc.json`, and resolved 5 genuine React hooks lint warnings across `Reveal.jsx`, `theme.js`, `Contact.jsx`, `NoteArticlePage.jsx`, and `CommandMenu.jsx` (`npx oxlint --deny-warnings`: 0 warnings, 0 errors across 36 files)

## Phase 2 — Premium UI/UX, Visual Identity & Product Presentation (2026-12-17)
- [x] Evolved Engineer's Notebook design tokens in `src/index.css` (`--bg-stage`, `--shadow-card`, `--shadow-frame`, light `--text-muted: #5C5952` WCAG AA contrast on stage surfaces, `.nb-card`, `.nb-product-stage`, `.nb-device-frame`, `.nb-toc-mobile`, opt-in motion under `@media (prefers-reduced-motion: no-preference)` per Modern Web Guidance)
- [x] Refined Hero (`Hero.jsx`) with borderless availability line, editorial name + `/` + role lockup, inline hairline proof strip, `.nb-arrow-shift` CTAs, framed portrait, and tighter `--space-section` bringing Selected Work closer to first viewport while keeping all Hero elements above the fold at `1366×768`, `1280×800`, and `375×812`
- [x] Upgraded `Selected Work` (`Projects.jsx`, `caseStudies.js`) to product-first showcase cards with browser/window screenshot frames, status badges, structured 3-row `<dl>` verified evidence ledgers, quiet inline stack lists, and tightened npm / academic listings
- [x] Upgraded flagship Case Studies (`CaseStudyPage.jsx`, `ArchitectureDiagram.jsx`) with Executive Summary bands, `ProductFrame` & mobile bezel framing, responsive mobile collapsible `<details class="nb-toc-mobile">` + desktop sticky `IntersectionObserver` TOC, numbered Decision/Challenge labels, BuildCalcs 4-cell summary grid, and dedicated SkyBizz desktop & mobile SVG architecture diagrams
- [x] Refined supporting sections (`Navbar.jsx`, `SectionHeader.jsx`, `NotesPreview.jsx`, `About.jsx`, `Experience.jsx`, `Skills.jsx` inline typographic capability lists removing pill noise, `Education.jsx`, `Contact.jsx`) and documented updates in `docs/DESIGN.md`
- [x] Verified full local quality gates after final edits (not yet committed, pushed, or deployed):
  - `npx oxlint --deny-warnings`: `0 warnings, 0 errors` (36 files, 104 rules)
  - `npm run build` + `generate_resume.py`: `1` A4 PDF page; bundle `dist/assets/index-cvacEb2K.js` = `349.27 kB` (`99.99 kB` gzip) and `dist/assets/index-BikYVx_F.css` = `37.99 kB` (`7.81 kB` gzip) vs Phase 1 baseline (`334.69 kB` / `97.23 kB` gzip JS, `30.69 kB` / `6.83 kB` gzip CSS)
  - `npm run test:e2e`: **32/32 passed** (8 responsive widths `320–1920px`, `axe-core` `0` violations across all 9 routes in light & dark themes, Command Menu, Theme toggle, mocked Web3Forms flow, mobile collapsible TOC, SkyBizz SVG diagram, and 1-page A4 `resume.html` print check)
  - Fresh Lighthouse 13 (`node .cache/scripts/run-phase2-lighthouse.mjs`) across `/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, and `/work/skybizz/`: **100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO, 0 CLS** on both Mobile (`LCP 0.76s`) and Desktop (`LCP 0.37s–0.50s`)
  - Captured and visually inspected light & dark before/after screenshots (`docs/screenshots/phase2-*.png`, `.cache/screenshots/phase2-dark/`) at `375px` and `1366px`
- [x] Recorded local Git checkpoint commit `9f97ab5` (`9f97ab5d51f2172915781208fdd8d81546fa8824`, message: `feat: complete portfolio phase 1 branding and phase 2 UI/UX evolution`) with all 16 local `phase1-*.png` / `phase2-*.png` screenshots excluded and preserved locally

## Phase 3 — Proof-First Flagship Case Studies (2026-12-17)
- [x] Synced BuildCalcs engineering metrics in `src/data/metrics.json` against `D:\Projects\Tool Website\WEEK_REPORT_ONPAGE_ACCURACY.md` (`Dec 16, 2026` release `8c5782b` / `b393625`): `48` calculators, `45` guides, `9` hubs, `177` static pages, `1,164` Vitest unit tests (`86` files), `153` Playwright E2E tests, `0` hard content-audit failures, `0` axe violations (`Dec 12, 2026` static Lighthouse Mobile Perf `96–99` & A11y/BP/SEO `100` preserved, noting not rerun for Dec 16 text/OG edits)
- [x] Refined Homepage Selected Work (`src/components/Projects.jsx`): replaced section H2 with `"Selected Work"`, widened visual product stage grid (`lg:grid-cols-[1.28fr_0.72fr]`), tightened framing padding, and added explicit preview/version window labels (`schoolosai.com · Public Preview`, `SkyBizz Desktop v1.0.3 · Windows`)
- [x] Created accessible native `<dialog closedby="any">` image enlargement modal (`src/components/ImageLightbox.jsx` + `.nb-lightbox` / `.nb-expand-btn` in `src/index.css`) with source badges (`Public product preview · Sample data`, `SkyBizz Desktop v1.0.3 · Sample data`), `Escape` + backdrop dismiss, and `axe-core` verification while open
- [x] Restructured all 3 flagship case studies (`BuildCalcs`, `SchoolOS AI`, `SkyBizz`) in `src/data/caseStudies.js` & `src/pages/CaseStudyPage.jsx` around the 9-part proof-first flow (`#overview`, `#proof`, `#demo`, `#problem`, `#contributions`, `#decisions`, `#architecture`, `#challenges`, `#lessons`) + desktop sticky & mobile collapsible TOC
- [x] Clarified SkyBizz Desktop (`v1.0.3` commercial SQLite app) vs SkyBizz Cloud (in-development multi-tenant PostgreSQL RLS web ERP) across status cards, prominent Desktop Dashboard hero + enlargeable gallery, illustrative sample-data GRN→Stock→Sale→Khata walkthrough, and updated desktop/mobile SVG diagram (`ArchitectureDiagram.jsx`) explicitly stating separate codebases and zero shared production infrastructure
- [x] Logged owner screenshot gaps transparently without fabrication: authenticated synthetic-data screens for SchoolOS AI (PKR fee challans, biometric attendance, staff workspaces) and SkyBizz Cloud UI screens (omitted while in active development)
- [x] Verified full local quality gates after final code edits (not committed, pushed, or deployed):
  - `npx oxlint --deny-warnings`: `0 warnings, 0 errors` (37 files, 104 rules)
  - `npm run build` + `generate_resume.py`: `1` A4 PDF page (`pypdf`); bundle `dist/assets/index-CheKAz1g.js` = `359.24 kB` (`102.94 kB` gzip) and `dist/assets/index-CuveIJ4G.css` = `39.61 kB` (`8.03 kB` gzip)
  - `npm run test:e2e`: **32/32 passed** (8 widths `320–1920px`, `axe-core` `0` violations across all 9 routes in light & dark modes + open Command Menu + open ImageLightBox, collapsible mobile TOC, SkyBizz separate-codebases SVG, and 1-page A4 `resume.html` print check)
  - Fresh Lighthouse 13 (`node .cache/scripts/run-phase3-lighthouse.mjs`) across `/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, and `/work/skybizz/`: **100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO, 0 CLS** on both Mobile (`LCP 0.76s–0.77s`, `TBT 28ms–46ms`) and Desktop (`LCP 0.21s–0.50s`, `TBT 0ms`)
  - Captured and visually inspected Phase 3 light & dark screenshots (`docs/screenshots/phase3-*.png`, `.cache/screenshots/phase3-dark/`) at `375px` and `1366px`
- [x] Recorded local Git checkpoint commit `fd1bc41` (`fd1bc41aebd4e182360dff91d07eeb4cf4e05e1e`, message: `feat: complete portfolio phase 3 proof-first flagship case studies`) excluding local QA screenshots

## Phase 4 — Interactive Product Demonstrations (2026-12-17)
- [x] Created pure BuildCalcs formula module `src/utils/slabDemoFormula.js` verified against `D:\Projects\Tool Website\src\lib\formulas\concrete-slab.ts` (`20×10 ft @ 4 in @ 10% waste` = `2.72 cu yd`, `123 × 80 lb` bags; `10×10 ft @ 4 in @ 0% waste` = `1.23 cu yd`, `56 × 80 lb` bags) + built `tests/slabDemoFormula.test.mjs` (`"test:unit"` in `package.json`) with **5/5** passing unit tests
- [x] Built `src/components/ConcreteSlabDemo.jsx` (imperial/metric toggle, presets, inline boundary validation, live polite tabular readout, link to `buildcalcs.app`), `src/components/SkyBizzWorkflowDemo.jsx` (4-step synthetic-data GRN→Weighted Cost→Sale→Khata stepper with Cash vs Approved Credit toggle), and `src/components/SchoolOSWorkflowDemo.jsx` (5-role PostgreSQL RLS & permitted workspace boundary explorer with zero simulated AI output or live student records), wired cleanly into `CaseStudyPage.jsx`
- [x] Verified full quality gates after final edits:
  - `npm run test:unit`: **5/5 passed**
  - `npx oxlint --deny-warnings`: `0 warnings, 0 errors` (42 files, 104 rules)
  - `npm run build`: succeeded (`vite v7.3.6`, `1704` modules; `dist/assets/index-DkG_h6FD.js` = `380.66 kB` / `108.15 kB` gzip; `dist/assets/index-iViC1Hd_.css` = `40.36 kB` / `8.15 kB` gzip)
  - `npm run test:e2e`: **33/33 passed** (`39.7s`) including interactive demo behavior, input validation, `axe-core` `0` violations across all 9 routes in light & dark themes, and `0` horizontal overflow across 320–1920px
- [x] Recorded local Git checkpoint commit `80475fd` (`80475fdddf547ca17c9896ed2828160f496a02de`, message: `feat: complete portfolio phase 4 interactive product demonstrations`)

## Phase 5 — Personal Authority, SEO & Conversion (2026-12-17)
- [x] Extended JSON-LD structured data in `scripts/prerender.mjs` with `BreadcrumbList` across all case studies (`/work/*`) and engineering notes (`/notes/`, `/notes/*`), added `SoftwareSourceCode` (`buildcalcs` npm `v0.1.1` + `github.com/abubaker-chughtai/buildcalcs-js`) on `/work/buildcalcs/`, added `/images/work/skybizz-desktop-dashboard.avif` preload on `/work/skybizz/`, and updated `public/sitemap.xml` `<lastmod>` to `2026-12-17`
- [x] Polished Engineering Notes (`NotesPage.jsx`, `NoteArticlePage.jsx`) with `.nb-card` framing and `.nb-arrow-shift` links between notes and flagship products while keeping Education/Research free of unverified claims and omitting fabricated/empty testimonial sections
- [x] Hardened `Contact.jsx` conversion & spam protection: added `Business partnership` topic alongside hiring, freelance, and product options, plus an in-flight submit lock (`submittingRef`) and 30-second duplicate-submission guard (`data-testid="contact-duplicate"`) tested under mocked Web3Forms submissions
- [x] Verified quality gates: `5/5` unit tests, `0` Oxlint warnings/errors (`42` files), Vite build (`381.40 kB` / `108.40 kB` gzip JS; `40.36 kB` / `8.15 kB` gzip CSS), and **33/33** Playwright + `axe-core` E2E tests passing
- [x] Recorded local Git checkpoint commit `41ff381` (`41ff3818e7fb1554049d59a7e57e8638b5ae5454`, message: `feat: complete portfolio phase 5 personal authority, SEO, and contact polish`)

## Phase 6 — Comprehensive Final Audit & Release-Candidate Preparation (2026-12-17)
- [x] Re-verified 1-page A4 resume PDF (`scripts/generate_resume.py` + `pypdf` + Playwright print check), `npm run test:unit` (**5/5**), `npx oxlint --deny-warnings` (**0 warnings, 0 errors** across `42` files / `104` rules), `npm run build` (`vite v7.3.6`, `1704` modules), and `npm run test:e2e` (**33/33 passed**, `39.1s`, `0` horizontal overflow across `320–1920px`, `0` `axe-core` violations across all 9 routes in light & dark themes + modals + interactive demos)
- [x] Passed fresh local Mobile & Desktop Lighthouse 13 audits (`.cache/lighthouse-phase6-results.json`) across `/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, `/work/skybizz/`, and `/notes/`: **100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO, 0 CLS** across all 10 runs (`Mobile LCP 0.76s–0.91s`, `Desktop LCP 0.21s–0.50s`)
- [x] Captured & visually inspected Phase 6 light and dark screenshots at `1366px` and `375px` inside gitignored `.cache/screenshots/phase6-light/` & `.cache/screenshots/phase6-dark/`
- [x] Audited Git hygiene (`git diff --check`, secrets/PII scan, `.gitignore`, sibling repos confirmed unmodified) and delivered consolidated morning review report in `docs/FINAL_UPGRADE_REPORT.md`
- [x] Recorded local Git checkpoint commit `5147c1f` (`5147c1f343c16f8fb5b66762ac82ae478ed93202`, message: `docs: complete portfolio phase 6 audit and final upgrade report`)

## Post-Audit Release-Readiness Patch (2026-12-17)
- [x] Fixed BuildCalcs unit-switch rounding drift (`src/utils/slabDemoFormula.js`, `src/components/ConcreteSlabDemo.jsx`): separated canonical imperial state (`lengthFt`, `widthFt`, `thicknessIn`) from rounded UI display formatting (`switchSlabUnitSystem`, `updateSlabField`, `evaluateSlabState`), keeping `12 × 12 ft, 4 in, 5% waste` invariant at `1.87 cu yd`, `84 × 80 lb` bags, `112 × 60 lb` bags, and `7,200 lb` across repeated metric/imperial switches
- [x] Clarified SkyBizz cash-settlement wording (`src/components/SkyBizzWorkflowDemo.jsx`): updated Cash mode `invoiceState` to `"Rs. 7,500 (Paid in cash)"`, `khataBalance` to `"Rs. 4,000 (unchanged — new bill paid in cash)"`, and Approved Credit `invoiceState` to `"Rs. 7,500 (Approved credit)"`
- [x] Removed self-referential filler copy (`"—no arbitrary percentages or progress bars."`) from `src/components/Skills.jsx`
- [x] Verified patch gates: **7/7** unit tests (`npm run test:unit`), `0` Oxlint warnings/errors (`42` files, `104` rules), `npm run build` (`382.09 kB` / `108.73 kB` gzip JS; `40.36 kB` / `8.15 kB` gzip CSS), **33/33** Playwright + `axe-core` tests (`1.2m`), and post-patch Lighthouse (`100` Perf/A11y/BP/SEO across all 5 routes on Desktop; `100` A11y/BP/SEO & `0` CLS with `79–99` Mobile Perf under Windows CPU throttling TBT variance).
- [x] Recorded local Git checkpoint commit `2a4805a` (`2a4805a0996338007b8d86b038b8db6aca74ed0b`, message: `fix: preserve canonical slab precision, clarify SkyBizz khata cash wording, and polish skills copy`)

## Phase 7 — Approved Portrait Replacement & OG Alignment (2026-12-17)
- [x] Replaced portfolio portrait with the owner-approved photograph (`819 × 1024`, exact `4:5` ratio, zero AI retouching) across [public/abubaker-profile.jpg](public/abubaker-profile.jpg) (`294.0 KB`), [public/abubaker-profile.avif](public/abubaker-profile.avif) (`48,768` bytes / `47.6 KB`), [public/abubaker-profile.webp](public/abubaker-profile.webp) (`58,294` bytes / `56.9 KB`), and [public/og-image.webp](public/og-image.webp)
- [x] Updated `Hero.jsx` (`<picture>` AVIF/WebP, desktop `4:5` rectangular editorial plate with subtle rounded corners + `object-[50%_14%]`, compact rounded-rectangle mobile portrait), `src/data/profile.js`, `index.html`, `scripts/prerender.mjs` (AVIF preload + `819 × 1024` JSON-LD `Person.image`), `scripts/resume.template.html` (`<picture>` + `80 × 100` crop), and `scripts/generate-og.mjs` (`224 × 280` portrait badge on `public/og/home.png` and `public/og/resume.png`)
- [x] Verified Phase 7 gates: **7/7** unit tests, `0` Oxlint warnings/errors, Vite build (`382.39 kB` / `108.79 kB` gzip JS; `40.39 kB` / `8.16 kB` gzip CSS), **33/33** Playwright + `axe-core` tests (`1.6m`, 1-page A4 resume PDF), **>= 95** Lighthouse across all 5 routes on both Mobile (`100` on `/`, `/work/schoolos-ai/`, `/work/skybizz/`, `/notes/`; `95` on `/work/buildcalcs/`) and Desktop (`100/100/100/100` across all 5 routes, `0` CLS, `0.21s` Desktop / `0.78s` Mobile LCP on `/`), and visually inspected light/dark screenshots (`375px` & `1366px`). Committed locally at `416e5d8` (`feat: replace portfolio portrait with approved AVIF and WebP editorial photo`).

## Phase 8 — Ivory & Oxblood Editorial Portfolio Elevation (2026-12-17)
- [x] Applied the approved **Ivory & Oxblood** light palette (`#F5F1E8` canvas, `#FCF9F3` vellum, `#24211E` charcoal ink, `#70343B` oxblood accent, `#C8B8A6` neutral rules) and WCAG-verified warm espresso dark mode (`#171412` canvas, `#F3EDE2` ink, `#D98A93` dark rose-oxblood accent) across `src/index.css`, `index.html`, `src/utils/theme.js`, and `public/favicon.svg`, including `@media (forced-colors: active)` and `accent-color`
- [x] Widened desktop canvas to `1248px` (`--container-max: 78rem`), enlarged the desktop portrait (`Hero.jsx`) to `320px–368px` (`w-[20rem] xl:w-[22rem] 2xl:w-[23rem]`) without any AI edits, added a 3-column hairline engineering milestones strip (`48`, `1,164`, `2`), and removed glassmorphism from `Navbar.jsx`
- [x] Redesigned `Projects.jsx`, `SectionHeader.jsx`, `NotesPreview.jsx`, `About.jsx`, `Experience.jsx`, `Skills.jsx`, `Education.jsx`, `Contact.jsx`, `Footer.jsx`, `CaseStudyPage.jsx`, `NotesPage.jsx`, `NoteArticlePage.jsx`, `NotFoundPage.jsx`, interactive demo frames, and `ArchitectureDiagram.jsx` around unboxed hairline spreads and calm linen product mats (`0` drop shadows, zero fake window dots)
- [x] Synchronized `scripts/resume.template.html`, `scripts/generate_resume.py`, clipped Oxblood-spined `scripts/generate-og.mjs` cards (`public/og/*.png`), and regenerated 1-page A4 `public/Abubaker-Chughtai-Resume.pdf` (`969,608` bytes, `1` page)
- [x] Verified full Phase 8 quality gates after final edits:
  - `npm run test:unit`: **7/7 passed** (`100.9ms`)
  - `npx oxlint --deny-warnings`: **0 warnings, 0 errors** (`42` files, `104` rules, `33ms`)
  - `npm run build`: `vite v7.3.6`, `1704` modules; `dist/assets/index-B5F3s3cN.js` = `384.79 kB` (`109.41 kB` gzip), `dist/assets/index-CJZ1wLpT.css` = `42.30 kB` (`8.50 kB` gzip)
  - `npm run test:e2e`: **33/33 passed** (`42.9s`), covering Hero above-the-fold at `1366×768`, `1280×800`, and `375×812`, `0` horizontal overflow across `320–1920px`, `0` `axe-core` violations across all 9 routes in light & dark themes, Command Menu, Contact form mocks, all 3 interactive demos, Lightbox, and 1-page A4 `resume.html` PDF
  - Fresh Lighthouse 13 (`.cache/lighthouse-phase8-results.json`): **99–100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO, 0 CLS** on Mobile (`LCP 0.76s–0.91s`, `TBT 5ms–134ms`) and **100 / 100 / 100 / 100, 0 CLS** across all 5 Desktop routes (`LCP 0.37s–0.50s`, `TBT 0ms`)
  - Visually inspected before-and-after light & dark screenshots at `1366px` and `375px` (`.cache/screenshots/phase8-before/` and `.cache/screenshots/phase8-after/`) plus regenerated `public/og/home.png` and `public/og/work-buildcalcs.png`
- [x] Committed Phase 8 elevation locally at `ff82be1` (`feat: elevate portfolio visual identity with ivory and oxblood editorial design`)
- [x] Applied targeted responsive Hero polish (`src/components/Hero.jsx`, `src/index.css`, `tests/portfolio.spec.js`): wrapped `"real-world"` in `whitespace-nowrap`, widened H1 measure (`max-w-[22ch] sm:max-w-[24ch]`), and added `@media (min-width: 1024px) and (max-height: 740px)` height-aware spacing/portrait calibration (`1536×640` CTA bottom reduced from `669px` to `548px`, `320px` wide portrait, unbroken 2-line desktop headline; `1366×768` CTA `656px`; `1280×800` CTA `587px`; `375×812` resume link `769px`, `real-world` unbroken across all viewports)
- [x] Verified post-polish gates: `7/7` unit tests (`136ms`), `0` Oxlint warnings/errors (`42` files, `104` rules), Vite build (`dist/assets/index-BKukDZ-s.js` `385.07 kB` / `109.53 kB` gzip; `dist/assets/index-CuI3kZaK.css` `42.75 kB` / `8.63 kB` gzip), **34/34** Playwright + `axe-core` tests (`1.3m`), and visual inspection of `.cache/screenshots/phase8-polish/*.png` across `1536×640` (light & dark), `1366×768`, `1280×800`, and `375×812`. Committed locally at `49e63c4` (`fix: keep hero CTAs above the fold at 1536x640 and prevent real-world line split`).
- [x] Replaced burgundy/pink accents with the Warm Charcoal & Ivory Monochromatic palette (`#24211E` light accent & primary button fill with `#FCF9F3` Ivory text; `#F3EDE2` dark accent & primary button fill with `#171412` Charcoal text; retained `#15803D` / `#22C55E` green status indicators) across `src/index.css`, `public/favicon.svg`, `scripts/resume.template.html`, `scripts/generate_resume.py`, `scripts/generate-og.mjs`, `public/resume.html`, `public/Abubaker-Chughtai-Resume.pdf` (`969,584` bytes, `1` page), and all 8 `public/og/*.png` assets, confirming zero remaining burgundy/pink color codes
- [x] Verified post-monochrome gates: `7/7` unit tests (`250.7ms`), `0` Oxlint warnings/errors (`42` files, `104` rules), Vite build (`dist/assets/index-CGo-omdU.js` `385.07 kB` / `109.53 kB` gzip; `dist/assets/index-DCFd4iNQ.css` `42.85 kB` / `8.65 kB` gzip), **34/34** Playwright + `axe-core` tests (`1.8m`, `0` violations in light & dark across all 9 routes, green dot verified in both themes), and visual inspection of `.cache/screenshots/phase8-monochrome/*.png` + `public/og/home.png` & `public/og/work-buildcalcs.png`. Ready at `http://localhost:4173/` (not pushed or deployed pending explicit owner approval)
