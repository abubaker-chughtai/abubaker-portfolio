# Final Portfolio Upgrade Report — Morning Review

**Project:** Abubaker Chughtai Personal Portfolio ([abubakerchughtai.me](https://abubakerchughtai.me/))
**Repository:** `D:\Projects\abubaker-portfolio` (`main` branch, **deployed live to `https://abubakerchughtai.me/` at code commit `68d83cb`**; rollback reference: `32e470a`)
**Report Date:** December 17, 2026

---

## 1. Executive Summary

Phases 1 through 6 of the portfolio upgrade have been completed sequentially and verified locally while preserving the approved **Engineer's Notebook** visual identity (`#F6F4EF` light paper, `#0E0E0C` dark ink, self-hosted variable fonts, `44×44 px` interactive target floor, and strict accessibility guarantees).

Key outcomes achieved locally:
- Unified positioning as **Full-Stack Engineer & Product Builder** with verified project ordering (`BuildCalcs` → `SchoolOS AI` → `SkyBizz` → `buildcalcs` npm package → academic coursework) and centralized facts in `src/data/metrics.json`.
- Evolved visual hierarchy, recessed `.nb-product-stage` browser/device framing, borderless Hero proof strip, typographic skill lists (removing pill clutter), and WCAG 2 AA contrast compliance across both themes.
- Rebuilt all three flagship case studies around a **9-part proof-first sequence** with paired `Constraint` / `Solution` cards, rejected alternatives considered, accurate separate-codebase architecture diagrams on SkyBizz, honest screenshot badges (`Public product preview`, `SkyBizz Desktop v1.0.3 · Sample data`), and an accessible native `<dialog>` lightbox.
- Added three lightweight, zero-dependency **interactive demonstrations** (`ConcreteSlabDemo`, `SkyBizzWorkflowDemo`, `SchoolOSWorkflowDemo`) grounded in verified BuildCalcs formulas and synthetic/architecture-only data.
- Expanded structured data (`BreadcrumbList`, `SoftwareSourceCode`), preloads, `sitemap.xml`, `README.md`, and Web3Forms duplicate-submission guardrails.

---

## 2. Phase Completion Status

| Phase | Scope | Status | Local Checkpoint Commit |
| --- | --- | --- | --- |
| **Phase 1 & Phase 2** | Positioning, verified metrics, JSON-LD `affiliation`, resume HTML/PDF pipeline, `oxlint` setup & genuine React hook fixes, Engineer's Notebook UI evolution, WCAG contrast hardening | **Completed (Verified)** | `9f97ab5` |
| **Phase 3** | Selected Work prominence, 9-part proof-first case studies, SkyBizz Desktop vs Cloud separation, BuildCalcs Dec 16 metrics sync, accessible `<dialog>` image lightbox | **Completed (Verified)** | `fd1bc41` |
| **Phase 4** | Pure BuildCalcs slab demo + `node:test` suite (`5/5`), interactive SkyBizz sample workflow stepper, SchoolOS AI role/RLS boundary explorer | **Completed (Verified)** | `80475fd` |
| **Phase 5** | `BreadcrumbList` & `SoftwareSourceCode` JSON-LD, SkyBizz hero image preload, Notes cards polish, Contact `Business partnership` topic + duplicate guard | **Completed (Verified)** | `41ff381` |
| **Phase 6** | Final functional, E2E (`33/33`), `axe-core` (`0`), Lighthouse (`100` across 5 routes × 2 presets), visual QA (`375px` & `1366px` light/dark), security/repo audit, final report | **Completed (Verified Locally)** | Created at final Step (see `git log`) |

**Blocked / Owner-Decision Items (Not Executed):** Pushing to GitHub (`origin/main`), manual Vercel deployment to `abubakerchughtai`, live Web3Forms inbox delivery test, and capturing authenticated in-app SchoolOS AI / unreleased SkyBizz Cloud screenshots.

---

## 3. Before-and-After Improvements

1. **Selected Work Cards & Homepage Prominence:**
   - *Before:* Section H2 repeated `"Software built for real-world workflows."`, cards had wide stage padding and heavy stacked tag/metric pills.
   - *After:* Crisp `"Selected Work"` (`01 — Flagship Products`) heading, `1.28fr : 0.72fr` stage prominence with tighter framing, structured 3-row evidence ledgers (`<dl>`), quiet inline stack summary, and dot-separated `Skills` capability lists.
2. **Case Study Architecture:**
   - *Before:* Status/metrics sat near the bottom, SkyBizz screenshots sat inside a single cramped Desktop card without hero framing or challenges section, and SchoolOS/SkyBizz lacked explicit alternative-considered reasoning and enlargement modals.
   - *After:* All three flagship studies follow `#overview` → `#proof` → `#demo` → `#problem` → `#contributions` → `#decisions` → `#architecture` → `#challenges` → `#lessons`, pairing `Constraint` + `Solution` cards, `Decision` + `Alternative considered`, enlargeable full-res captures, and a prominent `SkyBizz Desktop v1.0.3` hero screenshot + separate-codebases SVG architecture diagram.
3. **Interactivity & Conversion:**
   - *Before:* Static text explanations of BuildCalcs math, SkyBizz ledgers, and SchoolOS isolation.
   - *After:* Three interactive demonstrations plus a 30-second Web3Forms duplicate-submission guard and `Business partnership` topic routing.

---

## 4. New Functionality

- `src/components/ImageLightbox.jsx`: Native `<dialog closedby="any">` screenshot enlargement modal (`Enlarge` trigger on every case-study image, source/version badges, `Escape`/backdrop dismiss, focus restoration, zero external libraries).
- `src/utils/slabDemoFormula.js` & `src/components/ConcreteSlabDemo.jsx`: Imperial/Metric BuildCalcs slab estimator (`20×10 ft @ 4 in @ 10% waste` = `2.72 cu yd`, `123` × `80 lb` bags; `10×10 ft @ 4 in @ 0% waste` = `1.23 cu yd`, `56` × `80 lb` bags) with inline validation and `buildcalcs.app` link.
- `src/components/SkyBizzWorkflowDemo.jsx`: 4-step synthetic-data workflow stepper (`GRN` → `Weighted Avg Cost` → `Sales Invoice` → `Khata Balance`) with `Approved Credit` vs `Cash Sale` mode toggle.
- `src/components/SchoolOSWorkflowDemo.jsx`: 5-role PostgreSQL RLS & permitted workspace boundary explorer (`Owner`, `Principal`, `Accountant`, `Teacher`, `Parent Portal`).
- `scripts/generate-resume-html.mjs` & `scripts/resume.template.html`: Single-source metrics pipeline synchronizing `public/resume.html` and `public/Abubaker-Chughtai-Resume.pdf`.
- `src/components/Contact.jsx`: In-flight submit lock (`submittingRef`) + 30-second duplicate submission guard (`data-testid="contact-duplicate"`).

---

## 5. Design Decisions & Reasoning

- **WCAG 2 AA Stage Contrast Fix:** Adding `--bg-stage` (`#EAE6DC`) initially dropped muted mono captions below `4.5:1` (`4.26:1`); darkening light-mode `--text-muted` from `#6E6B64` to `#5C5952` resolved every `axe-core` contrast finding across all pages.
- **Zero Animation Library Discipline (Modern Web Guidance):** Following **Modern Web Guidance**, spatial motion (`translateY`, card arrow shifts, subtle image zoom) is scoped strictly inside `@media (prefers-reduced-motion: no-preference)` instead of a heavy global animation reset, while `<dialog>` modals and `<details>` mobile TOC leverage native browser primitives for small bundle weight and reliable keyboard accessibility.
- **Separation of Truth:** Unreleased `SkyBizz Cloud` screens and private `SchoolOS AI` authenticated records are never fabricated; existing captures explicitly state their source and scope.

---

## 6. Verified Evidence Sources & Dates

- **BuildCalcs (`buildcalcs.app`):** Verified read-only against `D:\Projects\Tool Website\WEEK_REPORT_ONPAGE_ACCURACY.md` (`Dec 16, 2026` release commits `8c5782b` / `b393625`, deployed `69b088e9-eee2-44ba-810b-c985673241b8`) and `D:\Projects\Tool Website\src\lib\formulas\concrete-slab.ts` (`48` calculators, `45` guides, `9` hubs, `177` static pages, `1,164` Vitest unit tests across `86` files, `153` Playwright E2E tests, `0` hard content-audit failures, `48/48` independent math check on `Dec 12, 2026`, Mobile Lighthouse `96–99` Perf & `100` A11y/BP/SEO on `Dec 12, 2026` [noted as not rerun for Dec 16 content edits], GSC indexing `118` indexed / `123` sitemap URLs snapshot on `Dec 16, 2026`). Unverified GSC `2,503` impressions period remains omitted.
- **SkyBizz (`SkyBizz Desktop` & `SkyBizz Cloud`):** Verified read-only against `D:\Projects\Skybizz Cloud\RELEASE-NOTES.md` (`v1.0.8` automatic pre-migration backup notes) and existing sample-workspace captures (`v1.0.3`) in `public/images/work/`.
- **SchoolOS AI (`schoolosai.com`):** Grounded strictly in verified portfolio facts (`Pilot in preparation`, Supabase PostgreSQL RLS on authenticated queries, 6 portals + Super Admin, trilingual assistant, `schoolosai.com` public preview screenshots).

---

## 7. Modified & Created Files Summary (Across Phases 1–6)

- **New Modules & Scripts:** `src/data/metrics.json`, `src/data/metrics.js`, `src/utils/slabDemoFormula.js`, `src/components/ImageLightbox.jsx`, `src/components/ConcreteSlabDemo.jsx`, `src/components/SkyBizzWorkflowDemo.jsx`, `src/components/SchoolOSWorkflowDemo.jsx`, `scripts/generate-resume-html.mjs`, `scripts/resume.template.html`, `tests/slabDemoFormula.test.mjs`, `.oxlintrc.json`, `docs/FINAL_UPGRADE_REPORT.md`.
- **Key Modified Files:** `index.html`, `package.json`, `package-lock.json`, `README.md`, `PROGRESS.md`, `docs/DESIGN.md`, `public/resume.html`, `public/Abubaker-Chughtai-Resume.pdf`, `public/sitemap.xml`, `public/og/*.png`, `scripts/generate-og.mjs`, `scripts/generate_resume.py`, `scripts/prerender.mjs`, `src/index.css`, `src/App.jsx`, `src/utils/theme.js`, `src/data/*.js`, `src/components/*`, `src/pages/CaseStudyPage.jsx`, `src/pages/NotesPage.jsx`, `src/pages/NoteArticlePage.jsx`, `tests/portfolio.spec.js`.
- **Preserved Untracked Local Visual QA Snapshots (Excluded from Git):** `docs/screenshots/phase{1,2,3}-*.png` (24 files) and `.cache/screenshots/phase*/` (gitignored).

---

## 8. Local Git Checkpoint Commit Hashes

- `9f97ab5` (`9f97ab5d51f2172915781208fdd8d81546fa8824`) — `feat: complete portfolio phase 1 branding and phase 2 UI/UX evolution`
- `fd1bc41` (`fd1bc41aebd4e182360dff91d07eeb4cf4e05e1e`) — `feat: complete portfolio phase 3 proof-first flagship case studies`
- `80475fd` (`80475fdddf547ca17c9896ed2828160f496a02de`) — `feat: complete portfolio phase 4 interactive product demonstrations`
- `41ff381` (`41ff3818e7fb1554049d59a7e57e8638b5ae5454`) — `feat: complete portfolio phase 5 personal authority, SEO, and contact polish`
- `5147c1f` (`5147c1f343c16f8fb5b66762ac82ae478ed93202`) — `docs: complete portfolio phase 6 audit and final upgrade report`
- `2a4805a` (`2a4805a0996338007b8d86b038b8db6aca74ed0b`) — `fix: preserve canonical slab precision, clarify SkyBizz khata cash wording, and polish skills copy`
- `416e5d8` (`416e5d8d379710fc80b76f33140c1ee0394decf2`) — `feat: replace portfolio portrait with approved AVIF and WebP editorial photo`
- `ff82be1` (`ff82be17e9e9f6be9bda990a407b01796398b30c`) — `feat: elevate portfolio visual identity with ivory and oxblood editorial design`
- `49e63c4` (`49e63c4d28c1c7ea4e69089e3cdcc7bb4acb2e6e`) — `fix: keep hero CTAs above the fold at 1536x640 and prevent real-world line split`
- `0092629` (`0092629948c8f023f033f544207b17b8f1a5534f`) — `style: switch accent palette to warm charcoal and ivory monochrome`
- `b53811b` (`b53811ba7542de51b701e300f652005205cff332`) — `feat: refine homepage hero into full-viewport editorial masthead`
- **`68d83cb`** (`68d83cbcc36f33a98eb7f0717cd4230247a9a5df`) — `style: restore subtle terracotta accent for inline links and hover states` (**deployed production code commit**)
- **Rollback Reference (Previous Live Commit):** `32e470a` (`32e470a1c9ebf7046638866315c912099776e1b1`, `Mon, 14 Dec 2026 20:18:40 GMT`, previous live `ETag: "c3649a05c65cb4c26899d4474e3420a6"`)

---

## 9. Full Test Results

- **Unit Tests (`npm run test:unit`):** **7 / 7 passed** (`tests/slabDemoFormula.test.mjs`, covering `20×10 ft @ 10%`, `10×10 ft @ 0%`, `12×12 ft @ 5%` invariant repeated unit switches, manual metric entry, presets, invalid input persistence across unit switches, boundary rejection, and `convertSlabInputs`).
- **Lint (`npx oxlint --deny-warnings`):** **0 warnings, 0 errors** across `42` files and `104` rules (`83ms`).
- **Build & Resume PDF (`npm run build` + `scripts/generate_resume.py`):** Passed (`vite v7.3.6`, `1704` modules, 8 prerendered routes); `public/Abubaker-Chughtai-Resume.pdf` verified at **1 A4 page** via both `pypdf` and Playwright PDF print check.
- **Playwright + `axe-core` (`npm run test:e2e`):** **33 / 33 passed** (`1.2m`):
  - HTTP 200 status, prerendered HTML, SEO meta lengths, canonical/OG/Twitter URLs, Google verification tags (`3`), Person JSON-LD (`affiliation`, no graduation claim), `BreadcrumbList` & `SoftwareSourceCode` schemas, and sitemap/robots/PDF checks.
  - `/resume` and `/resume/` `301` redirect to `/resume.html`, legacy `/og-image.jpg` `301` to `/og/home.png`, and `/this-does-not-exist` `404` `noindex` recovery page.
  - Hero above-the-fold layout checks at `1366×768`, `1280×800`, and `375×812`.
  - Zero horizontal scroll (`scrollWidth <= innerWidth`) across **all 8 viewport widths** (`320, 375, 414, 768, 1024, 1280, 1366, 1920px`) on all routes.
  - Zero `axe-core` violations across **all 9 routes in both Light and Dark modes** (`18` matrix checks) plus open Command Menu and open `ImageLightbox` modal.
  - Interactive checks: `Ctrl+K` Command Menu, theme toggle persistence, mocked Web3Forms validation / success / error / duplicate submission block, all 3 interactive Phase 4 product demos, collapsible mobile TOC, SkyBizz separate-codebases SVG, and 1-page A4 `resume.html` print verification.

---

## 10. Local Lab Lighthouse Results (Phase 7 Approved Portrait Build)

> **Important scope note:** These measurements come from local Lighthouse 13 CLI audits against gzip-served `dist/` on `127.0.0.1` (`node .cache/scripts/run-phase7-lighthouse.mjs` → `.cache/lighthouse-phase7-results.json`). Every category across all 5 routes scores `>= 95` on both Mobile and Desktop with `0` CLS; real-user telemetry will depend on live devices and network conditions.

| Route | Mobile (Perf / A11y / BP / SEO) | Mobile LCP / CLS / TBT | Desktop (Perf / A11y / BP / SEO) | Desktop LCP / CLS / TBT |
| --- | --- | --- | --- | --- |
| `/` | `100 / 100 / 100 / 100` | `0.78s / 0 / 15ms` | `100 / 100 / 100 / 100` | `0.21s / 0 / 0ms` |
| `/work/buildcalcs/` | `95 / 100 / 100 / 100` | `0.89s / 0 / 258ms` | `100 / 100 / 100 / 100` | `0.46s / 0 / 0ms` |
| `/work/schoolos-ai/` | `100 / 100 / 100 / 100` | `0.76s / 0 / 55ms` | `100 / 100 / 100 / 100` | `0.21s / 0 / 0ms` |
| `/work/skybizz/` | `100 / 100 / 100 / 100` | `0.91s / 0 / 55ms` | `100 / 100 / 100 / 100` | `0.41s / 0 / 0ms` |
| `/notes/` | `100 / 100 / 100 / 100` | `0.77s / 0 / 28ms` | `100 / 100 / 100 / 100` | `0.40s / 0 / 0ms` |

---

## 11. Before-and-After Bundle Sizes

| Stage | JS Bundle (`dist/assets/index-*.js`) | CSS Bundle (`dist/assets/index-*.css`) |
| --- | --- | --- |
| Phase 1 Baseline (pre-Phase 2 UI changes) | `334.69 kB` (`97.23 kB` gzip) | `30.69 kB` (`6.83 kB` gzip) |
| Phase 2 (UI evolution & SkyBizz diagram) | `349.27 kB` (`99.99 kB` gzip) | `37.99 kB` (`7.81 kB` gzip) |
| Phase 3 (9-part case studies & Lightbox) | `359.24 kB` (`102.94 kB` gzip) | `39.61 kB` (`8.03 kB` gzip) |
| Phase 4 (3 interactive demos) | `380.66 kB` (`108.15 kB` gzip) | `40.36 kB` (`8.15 kB` gzip) |
| Phase 5 & 6 Audit | `381.40 kB` (`108.40 kB` gzip) | `40.36 kB` (`8.15 kB` gzip) |
| Post-Audit Release Patch | `382.09 kB` (`108.73 kB` gzip) | `40.36 kB` (`8.15 kB` gzip) |
| **Phase 7 Approved Portrait Final** | **`382.39 kB` (`108.79 kB` gzip)** | **`40.39 kB` (`8.16 kB` gzip)** |

Total delta from Phase 1 baseline: `+47.70 kB` raw / `+11.56 kB` gzip JS and `+9.70 kB` raw / `+1.33 kB` gzip CSS, with **0** added runtime npm dependencies, plus portrait asset savings (`48,768` bytes AVIF / `58,294` bytes WebP).

---

## 12. Final Desktop & Mobile Visual QA Screenshots

All final Phase 6 captures are stored locally inside gitignored `.cache/` and visually inspected at `1366×768` and `375×812` in both Light and Dark themes:
- Light: `.cache/screenshots/phase6-light/phase6-{home,buildcalcs,schoolos-ai,skybizz,notes}-{375,1366}.png`
- Dark: `.cache/screenshots/phase6-dark/phase6-{home,buildcalcs,schoolos-ai,skybizz,notes}-{375,1366}-dark.png`
- Prior Phase 1–3 light snapshots preserved locally in `docs/screenshots/phase{1,2,3}-*.png` (untracked).

---

## 13. Skipped / Partially Completed / Blocked Items

- **Completed:** All Phases 1–6 engineering, UI/UX, interactive demos, SEO/structured data, documentation, unit tests, lint, Playwright/axe tests, resume sync, Lighthouse lab audits, and visual QA.
- **Blocked (By Policy / Owner Action):**
  - Git push & Vercel production deployment (withheld awaiting owner morning approval).
  - Live external Web3Forms submission (verified strictly via Playwright route mocking per no-real-external-messages rule).
  - SchoolOS AI authenticated in-app screenshots & SkyBizz Cloud screenshots (no authentic synthetic captures exist on disk; never fabricated).
  - Genuine permission-based client testimonials (no verified testimonials exist yet; omitted honestly rather than inventing placeholders).
  - Google Search Console `2,503` impressions figure (reporting period unverified in BuildCalcs docs; omitted).

---

## 14. Missing Screenshots & Evidence for Future Owner Collection

1. **SchoolOS AI (Synthetic Data Only):** Authenticated PKR fee challan ledger, biometric fingerprint attendance log, accountant view, and live SchoolOS Assistant query citing synthetic school tables.
2. **SkyBizz Cloud (Once Pilot-Ready):** Multi-tenant billing, owner approvals, and day-close screens populated solely with synthetic trader records (plus optional `v1.0.8+` SkyBizz Desktop refresh).
3. **Testimonials & Adoption Metrics:** Permission-based written quotes from commercial SkyBizz Desktop buyers or pilot SchoolOS AI school owners once gathered.

---

## 15. Remaining Risks & Limitations

- **Local Web3Forms Verification Only:** Ensure `VITE_WEB3FORMS_ACCESS_KEY` is present in `.env.local` (or Vercel build env) before building the final deployed `dist/` artifact, then submit one real test message after deployment.
- **BuildCalcs Lighthouse Date:** Portfolio accurately records `Dec 12, 2026` as BuildCalcs' static Lighthouse audit date (`96–99` Mobile Perf, `100` A11y/BP/SEO) because the `Dec 16` BuildCalcs text/OG patch did not rerun Lighthouse.
- **Untracked Local Screenshots:** `docs/screenshots/phase{1,2,3}-*.png` remain untracked locally for your inspection; delete or move them to `.cache/` if you want an empty `git status` before pushing.

---

## 16. Exact Release & Deployment Steps for Owner Approval

Once you finish reviewing the local build (`npm run preview`) and Git history (`git log --oneline -n 6`):

1. Clean up or relocate `docs/screenshots/phase{1,2,3}-*.png` if desired.
2. Verify `.env.local` contains your production `VITE_WEB3FORMS_ACCESS_KEY`.
3. Re-run final production build & E2E verification:
   ```bash
   npm run lint && npm run test:unit && npm run build && npm run test:e2e
   ```
4. Push `main` to GitHub (optional/separate from Vercel manual deploy):
   ```bash
   git push origin main
   ```
5. Deploy `dist/` manually to the existing Vercel project `abubakerchughtai`:
   ```bash
   npx vercel --prod
   ```
6. Smoke-test `https://abubakerchughtai.me/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, `/work/skybizz/`, `/notes/`, `/resume.html`, `/Abubaker-Chughtai-Resume.pdf`, and send one live test message via the contact form.

---

## 17. Phase 8 Addendum — Ivory & Oxblood Editorial Portfolio Elevation (2026-12-17)

- **Visual Identity & Dark Theme:** Migrated light mode to Ivory (`#F5F1E8`), Vellum (`#FCF9F3`), Charcoal ink (`#24211E`, `14.21:1` on paper), Oxblood accent (`#70343B`, `8.30:1` on paper / `8.91:1` on surface & primary CTAs), and Sandstone neutral rules (`#C8B8A6`); paired with warm espresso dark mode (`#171412` canvas, `#201C19` surface, `#F3EDE2` ink, `#D98A93` muted rose-oxblood accent at `6.99:1` on paper). Preserved `#15803D` / `#22C55E` availability dot contrast and added `accent-color` + `@media (forced-colors: active)` support.
- **Editorial Layout & Product Prominence:** Widened `--container-max` to `78rem` (`1248px`), enlarged the desktop portrait (`Hero.jsx`) to `320px–368px` (`w-[20rem] xl:w-[22rem] 2xl:w-[23rem]`) without altering the original photograph, surfaced a 3-column milestone ledger (`48`, `1,164`, `2`), removed glassmorphism in `Navbar.jsx`, and converted `Projects.jsx`, `NotesPreview.jsx`, `Skills.jsx`, `Education.jsx`, and `CaseStudyPage.jsx` from bordered card boxes and chrome dots into unboxed hairline spreads and single-layer linen stages.
- **Resume & OG Synchronization:** Updated `scripts/resume.template.html`, `scripts/generate_resume.py`, clipped Oxblood-spined `scripts/generate-og.mjs` cards (`public/og/*.png`), `public/favicon.svg`, and `public/Abubaker-Chughtai-Resume.pdf` (`969,608` bytes, 1 A4 page).
- **Phase 8 Verification Gates (All Passed After Final Edits):**
  - `npm run test:unit`: **7/7** passed (`100.9ms`).
  - `npx oxlint --deny-warnings`: **0 warnings, 0 errors** (`42` files, `104` rules, `33ms`).
  - `npm run build`: `dist/assets/index-B5F3s3cN.js` `384.79 kB` (`109.41 kB` gzip); `dist/assets/index-CJZ1wLpT.css` `42.30 kB` (`8.50 kB` gzip).
  - `npm run test:e2e`: **33/33** passed (`42.9s`, `0` horizontal overflow across `320–1920px`, `0` `axe-core` violations across all 9 routes in light & dark, Hero above-the-fold across `1366×768`, `1280×800`, and `375×812`, 1-page A4 resume print check).
  - **Lighthouse 13 (`.cache/lighthouse-phase8-results.json`, `0` CLS across all routes):**
    - Mobile `/`: `100 / 100 / 100 / 100` (`LCP 0.76s`, `TBT 64ms`)
    - Mobile `/work/buildcalcs/`: `99 / 100 / 100 / 100` (`LCP 0.81s`, `TBT 134ms`)
    - Mobile `/work/schoolos-ai/`: `100 / 100 / 100 / 100` (`LCP 0.76s`, `TBT 37ms`)
    - Mobile `/work/skybizz/`: `100 / 100 / 100 / 100` (`LCP 0.91s`, `TBT 5ms`)
    - Mobile `/notes/`: `100 / 100 / 100 / 100` (`LCP 0.77s`, `TBT 14ms`)
    - Desktop (all 5 routes): `100 / 100 / 100 / 100` (`LCP 0.37s–0.50s`, `TBT 0ms`)
  - **Visual QA Captures (local `.cache/screenshots/`):** Before (`phase8-before/{light,dark}/`) and after (`phase8-after/{light,dark}/`) PNGs at `1366px` and `375px` visually inspected cleanly.
- **Responsive Hero Polish (post-`ff82be1`):** Added `whitespace-nowrap` around `"real-world"`, widened Hero `<h1>` measure (`max-w-[22ch] sm:max-w-[24ch]`), and added `@media (min-width: 1024px) and (max-height: 740px)` rules in `src/index.css`. Re-verified:
  - `1536×640` (light & dark): `2` H1 lines (`57.7px`), unbroken `"real-world"`, CTA bottom `548px` (down from `669px`), `320px` wide portrait (`captionBottom: 534px`).
  - `1366×768`: CTA bottom `656px`, `352px` wide portrait (`captionBottom: 616px`), unbroken `"real-world"`.
  - `1280×800`: `2` H1 lines, CTA bottom `587px`, `352px` wide portrait (`captionBottom: 582px`), unbroken `"real-world"`.
  - `375×812`: CTA bottom `713px`, resume link `769px`, unbroken `"real-world"`.
  - Post-polish gates: `7/7` unit tests, `0` Oxlint warnings/errors, Vite build (`385.07 kB` / `109.53 kB` gzip JS; `42.75 kB` / `8.63 kB` gzip CSS), **34/34** Playwright + `axe-core` tests (`1.3m`), and visual QA captures in `.cache/screenshots/phase8-polish/`. Committed locally at `49e63c4`.
- **Warm Charcoal & Ivory Monochromatic Palette Refinement (post-`49e63c4`):** Replaced all burgundy (`#70343B`) and dark pink (`#D98A93`) accents across `src/index.css`, `public/favicon.svg`, `scripts/resume.template.html`, `scripts/generate_resume.py`, `scripts/generate-og.mjs`, `public/resume.html`, `public/Abubaker-Chughtai-Resume.pdf` (`969,584` bytes, `1` page), and all 8 `public/og/*.png` cards with `#24211E` Charcoal (`#FCF9F3` button text) in light mode and `#F3EDE2` Ivory (`#171412` button text) in dark mode, retaining green status indicators (`#15803D` / `#22C55E`) and zero remaining burgundy/pink codes. Verified via `7/7` unit tests, `0` Oxlint warnings/errors, `npm run build` (`dist/assets/index-CGo-omdU.js` `385.07 kB` / `109.53 kB` gzip; `dist/assets/index-DCFd4iNQ.css` `42.85 kB` / `8.65 kB` gzip), **34/34** Playwright + `axe-core` tests (`1.8m`), and visual QA captures in `.cache/screenshots/phase8-monochrome/`. Committed locally at `0092629`.
- **Full-Viewport Editorial Masthead & Tablet Header Fix (post-`0092629`):** Updated `.nb-hero-section` (`min-height: calc(100svh - var(--nav-height))`, flex centering, breakpoint spacing + height-aware `1536×640` rules) in `src/index.css` and `src/components/Hero.jsx`, placing `Selected Work` cleanly below the initial fold on `1920×1080`, `1536×640`, `1366×768`, `1280×800`, `768×1024`, and `375×812` while expanding naturally at `320×568`; moved `Navbar.jsx` 6-link desktop navigation threshold from `md:flex` to `lg:flex` so `768px` tablet keeps all controls (`Contact` right edge `739px`) visible. Verified via `7/7` unit tests, `0` Oxlint warnings/errors, Vite build (`dist/assets/index-DPq-9EwN.js` `385.15 kB` / `109.54 kB` gzip; `dist/assets/index-B-Qzif3F.css` `43.31 kB` / `8.75 kB` gzip), **37/37** Playwright + `axe-core` tests (`1.7m`), fresh `/` Lighthouse 13 (`Mobile 99/100/100/100 LCP 1.03s CLS 0 TBT 102ms`; `Desktop 100/100/100/100 LCP 0.39s CLS 0 TBT 0ms`), and `.cache/screenshots/phase8-masthead/*.png` captures.
- **Limitations (Superseded by Section 18 for Live Deployment):** ReportLab is not installed in the active Python environment so `public/Abubaker-Chughtai-Resume.pdf` was rendered via Chromium (`page.pdf`) while keeping `scripts/generate_resume.py` color tokens synchronized; before/after screenshots remain local in gitignored `.cache/screenshots/`.

---

## 18. Final Production Release & Live Verification (`https://abubakerchughtai.me/`)

- **Final Terracotta Link Accent Refinement (`68d83cb`):** Restored `--link-accent: #B53D22` (light; `5.10:1` on `#F5F1E8`, `5.47:1` on `#FCF9F3`) and `--link-accent: #E46F50` (dark; `5.84:1` on `#171412`, `5.39:1` on `#201C19`) strictly for `.nb-link` inline underlines, linked titles, TOC hovers, and resume inline links (`src/index.css`, `Projects.jsx`, `NotesPreview.jsx`, `NotesPage.jsx`, `CaseStudyPage.jsx`, `scripts/resume.template.html`, `scripts/generate_resume.py`), keeping primary buttons and display typography Warm Charcoal / Ivory monochrome and green status dots untouched.
- **Pre-Deployment Gates & Bundle (`68d83cb`):** `7/7` unit tests (`127.6ms`), `0` Oxlint warnings/errors (`42` files, `104` rules), Vite production bundle `dist/assets/index-DgV2DZRM.js` = `385.17 kB` (`109.55 kB` gzip) and `dist/assets/index-3UpLdXmn.css` = `43.44 kB` (`8.79 kB` gzip), **37/37** Playwright + `axe-core` tests (`1.2m`), and 1-page A4 `public/Abubaker-Chughtai-Resume.pdf` (`969,584` bytes).
- **Deployment & Rollback Reference:** Pushed `main` to `origin/main` (`32e470a..68d83cb`), triggering automatic GitHub-to-Vercel deployment to `https://abubakerchughtai.me/` (`Last-Modified: Thu, 17 Dec 2026 17:36:22 GMT`, `ETag: "b81536a0822f470034c8741286790ebd"`). To roll back, promote the previous deployment from `Mon, 14 Dec 2026 20:18:40 GMT` in the Vercel Dashboard or revert/reset `main` to `32e470a1c9ebf7046638866315c912099776e1b1`.
- **Live Domain Functional, Visual & Accessibility Checks (`.cache/production-verification.json`, `2026-12-17T17:41:56.672Z`):**
  - **Routes, Redirects & SEO:** All `17` routes/assets (`/`, 3 case studies, `/notes/`, 2 articles, `/resume.html`, `/Abubaker-Chughtai-Resume.pdf`, `/sitemap.xml`, `/robots.txt`, 6 `/og/*.png` cards) returned `200`; all `7` legacy aliases (`/resume`, `/resume/`, `/og-image.jpg`, `/work/buildcalcs`, `/work/schoolos-ai`, `/work/skybizz`, `/notes`) returned `301`; unknown route returned `404` with `noindex`; `/` verified `3` GSC tags, canonical URL, JSON-LD, and `1`-page PDF (`969,584` bytes).
  - **Live Colors, Portrait, Viewports & Demos:** Light (`rgb(245, 241, 232)` bg, `rgb(36, 33, 30)` primary button, `rgb(181, 61, 34)` link underline, `rgb(21, 128, 61)` dot) and Dark (`rgb(23, 20, 18)` bg, `rgb(243, 237, 226)` primary button, `rgb(228, 111, 80)` link underline, `rgb(34, 197, 94)` dot) verified; `abubaker-profile.avif` rendered at `320×400` (`819×1024` natural); `0` overflow, visible above-fold CTAs, and `Selected Work` below the fold across `1536×640`, `1366×768`, `768×1024`, and `375×812`; all `3` interactive demos (`buildcalcsOk`, `skybizzOk`, `schoolosOk`) verified live; `0` `axe-core` violations on `/` in light and dark modes.
- **Live Contact Form Verification (`https://abubakerchughtai.me/#contact`):**
  - Visible `browser` subagent verified `#contact` renders in light mode with terracotta `.nb-link` underline, charcoal primary controls, active `VITE_WEB3FORMS_ACCESS_KEY` (`Send message` enabled), and `0` page-load console errors.
  - Direct `OPTIONS https://api.web3forms.com/submit` check with a standard Chrome User-Agent returned `200 OK` and `access-control-allow-origin: *`, whereas automated browser submission halted on Web3Forms' Cloudflare bot mitigation (`BOT_CHECK_DETECTED` / `403 Cf-Mitigated: challenge`; not bypassed). **Owner action:** send one quick test message from a normal desktop browser at `https://abubakerchughtai.me/#contact` to confirm inbox delivery.
- **Live Lighthouse 13 Results (`.cache/lighthouse-production-results.json`):**
  - *Scope note:* Measured live over HTTPS from the local test machine; Desktop scores reflect live cross-network CDN latency (`1.38s–1.72s` cold FCP vs Lighthouse Desktop's strict `1.2s` FCP/LCP threshold) with `0ms` TBT across every Desktop route. A cold-cache Mobile `/` `CLS` of `0.1753` measured `CLS: 0` on repeat live run `task-1518`.

| Route | Mobile (Perf / A11y / BP / SEO) | Mobile LCP / CLS / TBT | Desktop (Perf / A11y / BP / SEO) | Desktop LCP / CLS / TBT |
| --- | --- | --- | --- | --- |
| `/` | `92 / 100 / 100 / 100` | `1.46s / 0.1753* / 19ms` | `94 / 100 / 100 / 100` | `0.95s / 0.0531 / 0ms` |
| `/work/buildcalcs/` | `89 / 100 / 100 / 100` | `1.76s / 0 / 392ms` | `80 / 100 / 100 / 100` | `1.75s / 0.0129 / 0ms` |
| `/work/schoolos-ai/` | `98 / 100 / 100 / 100` | `1.83s / 0 / 28ms` | `89 / 100 / 100 / 100` | `1.46s / 0 / 0ms` |
| `/work/skybizz/` | `99 / 100 / 100 / 100` | `1.69s / 0.0003 / 4ms` | `89 / 100 / 100 / 100` | `1.51s / 0 / 0ms` |
| `/notes/` | `100 / 100 / 100 / 100` | `1.25s / 0.0066 / 42ms` | `81 / 100 / 100 / 100` | `1.47s / 0 / 0ms` |

*\*Repeat live Mobile `/` diagnostic run (`task-1518`) measured `CLS: 0`.*
