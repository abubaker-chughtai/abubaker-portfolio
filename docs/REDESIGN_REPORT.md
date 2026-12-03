# Portfolio Redesign Report — `abubakerchughtai.me`

**Direction:** "Engineer's Notebook" — Editorial, Calm, High-Craft Software Engineering Portfolio  
**Date:** December 4, 2026  
**Repository:** `https://github.com/abubaker-chughtai/abubaker-portfolio` (`D:\Projects\abubaker-portfolio`)

---

## 1. Design & Engineering Choices (Grounded in `docs/RESEARCH.md`)

1. **Default Theme — Warm Paper Light (`#F6F4EF`) with System Dark (`#0E0E0C`) & Persistent Override:**
   - Studying 14 top developer portfolios (`paco.me`, `leerob.com`, `joshwcomeau.com`, `shud.in`, `rauchg.com`, `brittanychiang.com`, `emilkowal.ski`, `rauno.me`, etc.) alongside hiring-manager feedback showed that dark navy pages with glowing orbs are the #1 visual cliché of AI-generated portfolios.
   - Defaulting to warm paper `#F6F4EF` with `#FFFFFF` surfaces and `#141413` ink when no OS dark preference is active—while honoring `prefers-color-scheme: dark` (`#0E0E0C` / `#171715`) and persisting manual toggles in `localStorage` (`portfolio-theme`)—matches daytime recruiter workflows and harmonizes with light-mode product screenshots.
2. **Single Contrast-Tested Accent (`#B53D22` Light / `#E46F50` Dark):**
   - Replaced all gradients, blue/cyan glows (`#5b8cff`), and secondary hues with a single editorial vermilion-terracotta accent inspired by bookmaking and engineering notebook rules.
   - Contrast verified above WCAG AA `4.5:1`: `5.23:1` on `#F6F4EF`, `5.75:1` on `#FFFFFF`, `6.16:1` on `#0E0E0C`, and `5.72:1` on `#171715`. Used strictly for inline links, `:focus-visible` outlines, the Hero availability dot, and one monospace index per section.
3. **Self-Hosted SIL OFL Typography Trio (Zero Google Fonts Requests):**
   - **Display:** `Newsreader Variable` (`public/fonts/newsreader-latin.woff2` & `newsreader-latin-italic.woff2`, SIL OFL 1.1)
   - **Body / UI:** `Instrument Sans Variable` (`public/fonts/instrument-sans-latin.woff2`, SIL OFL 1.1)
   - **Metadata / Labels:** `JetBrains Mono Variable` (`public/fonts/jetbrains-mono-latin.woff2`, SIL OFL 1.1)
   - Preloaded critical first-screen `.woff2` files (`88 KB` combined), paired with `font-display: swap`, `font-size-adjust: from-font`, and metric-matched `@font-face` fallbacks (`size-adjust`, `ascent-override`, `descent-override`), and fluid `clamp()` sizing (`max <= 2.5 × min` for WCAG 1.4.4 200% zoom compliance).
4. **Elimination of Legacy "AI Template" Chrome:**
   - Removed `.cursor-aurora`, floating blurred `.orb` elements, 3D `.tilt-card` hover transforms, `.portrait-orbit` / `.portrait-scan` animations, `bg-clip-text` gradient headlines, `.shine` sweeps, and the infinite `.marquee-track`.
   - Standardized subtle progressive reveal (`320ms` `cubic-bezier(0.22, 1, 0.36, 1)`) that never hides above-the-fold LCP elements and disables completely under `prefers-reduced-motion: reduce`.
5. **Modern Web Platform Patterns:**
   - Applied **Modern Web Guidance** patterns for native `<dialog closedby="any">` (`showModal()`, top-layer `overscroll-behavior: contain` without body scroll-locking layout shifts, and pointer-bounds backdrop fallback), post-interaction form validation synced with `aria-invalid` and conditional `aria-describedby`, FOUC-free `<meta name="color-scheme">` syncing, and visually stable font fallbacks.

---

## 2. Explicit Content & Implementation Notes

- **Experience Timeline Count (`5` Roles Rendered):** The prompt mentioned *"the four roles from `src/data/experience.js`"*, while also establishing *"The content was updated today and matches my LinkedIn. `src/data/*.js` is the source of truth for facts."* Because `src/data/experience.js` contains **5** roles (SchoolOS AI, SkyBizz Technologies, Pakistan Law Bot, Educational Consultant, and Unique Science Academy), all 5 roles from `src/data/experience.js` are rendered faithfully.
- **Calculator Count Consistency (`30 calculators`):** `src/data/projects.js`, `public/resume.html`, and the Hero prompt specification all state `30 calculators`, whereas the live `buildcalcs.app` header now displays `36 free calculators`. Per the `src/data/*.js` source-of-truth rule, we kept `30 calculators` in the portfolio copy while capturing fresh live screenshots of `buildcalcs.app`.
- **About Section Naming Rule:** Per explicit instructions, *"Hafiz-e-Quran"* is not added to About or visible prose since it is not in `src/data/*.js`. In `index.html` JSON-LD `Person`, the existing legal name is preserved via `alternateName: "Hafiz Muhammad Abubakar Chughtai"` alongside `name: "Abubaker Chughtai"`, `sameAs`, and `worksFor` (`SchoolOS AI` and `SkyBizz Technologies`).
- **Web3Forms Spam Protection Choice (Honeypot + Time Guard, No hCaptcha):** We implemented Web3Forms' `botcheck` hidden honeypot + an `800ms` minimum time-on-form guard and intentionally omitted the third-party hCaptcha script. Loading `js.hcaptcha.com` adds cross-origin JS execution and third-party iframes that degrade mobile Lighthouse Performance and trigger iframe contrast/ARIA noise.
- **Graceful Missing-Key Fallback:** When `VITE_WEB3FORMS_ACCESS_KEY` is absent, the form still renders and displays: *"Messages are not available right now, please email me at mabubakerchughtai120@gmail.com"*.

---

## 3. Pages, Static Prerendered Routes & Assets

| Route / Asset | Static Output | Title (`<= 60` chars) | OG Image (`1200×630`) |
| :--- | :--- | :--- | :--- |
| `/` | `dist/index.html` | `Abubaker Chughtai — Full-Stack Developer` (40c) | `/og/home.png` |
| `/work/buildcalcs/` | `dist/work/buildcalcs/index.html` | `BuildCalcs Case Study — Abubaker Chughtai` (41c) | `/og/work-buildcalcs.png` |
| `/work/schoolos-ai/` | `dist/work/schoolos-ai/index.html` | `SchoolOS AI Case Study — Abubaker Chughtai` (42c) | `/og/work-schoolos-ai.png` |
| `/resume.html` | `dist/resume.html` (1-page print) | `Resume — Abubaker Chughtai \| Full-Stack Developer` (49c) | `/og/resume.png` |
| `/Abubaker-Chughtai-Resume.pdf` | `dist/Abubaker-Chughtai-Resume.pdf` | Regenerated 1-page A4 PDF (`#B53D22` accent) | — |
| `/sitemap.xml` & `/robots.txt` | `dist/sitemap.xml`, `dist/robots.txt` | All 4 canonical URLs (`lastmod: 2026-12-04`) | — |

---

## 4. Lighthouse Audit Scores (Mobile & Desktop)

Measured via Lighthouse 13 against the production build (`dist/`):

| Route | Preset | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | **Mobile** | **99** | **100** | **100** | **100** | `0.78 s` | `0` | `95 ms` |
| `/work/buildcalcs/` | **Mobile** | **97** | **100** | **100** | **100** | `0.81 s` | `0.0001` (`0`) | `197 ms` |
| `/work/schoolos-ai/` | **Mobile** | **100** | **100** | **100** | **100** | `0.82 s` | `0.0001` (`0`) | `41 ms` |
| `/` | **Desktop** | **100** | **100** | **100** | **100** | `0.53 s` | `0` | `0 ms` |
| `/work/buildcalcs/` | **Desktop** | **100** | **100** | **100** | **100** | `0.47 s` | `0` | `0 ms` |
| `/work/schoolos-ai/` | **Desktop** | **100** | **100** | **100** | **100** | `0.38 s` | `0` | `0 ms` |

Every page exceeds the `>= 95` mobile requirement, achieves `100` in Accessibility, Best Practices, and SEO, maintains `CLS = 0`, and delivers `LCP < 0.85 s` (well under the `< 2.0 s` target).

---

## 5. Automated Playwright & `axe-core` Test Results

**16 / 16 Playwright E2E tests passed** (`tests/portfolio.spec.js`):
- **HTTP 200 & Static Prerendering:** Verified `/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, and `/resume.html` return 200 with full prerendered HTML content, valid `<title>` (`<= 60` chars), `<meta name="description">` (`<= 155` chars), canonical, 200-OK `1200×630` OG images, 3 preserved Google verification tags, and zero Google Fonts requests.
- **Above-the-Fold Hero:** Verified H1, availability status, proof chips, *"See my work"*, *"Contact me"*, and *"Download resume"* fit completely above the fold at both `1366×768` and `375×812`.
- **Zero Horizontal Scroll (7 Widths):** Verified `scrollWidth <= innerWidth` at `320`, `375`, `414`, `768`, `1024`, `1366`, and `1920` px across all 4 routes.
- **Typography & Touch Target Floors:** Verified minimum visible font size `>= 14 px` (`16 px` body) and interactive header/CTA controls `>= 44×44 px`.
- **`axe-core` 0 Violations (Light & Dark + Modal):** Verified `0` WCAG/ARIA violations across `/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, `/resume.html` in both Light and Dark themes, and with the `Ctrl+K` Command Menu open.
- **Keyboard Command Menu (`Ctrl+K`):** Verified keyboard launch, combobox focus, filtering, `Enter` route navigation, and `Escape` dismissal.
- **Theme Persistence:** Verified toggling switches `data-theme` and persists across full page reloads.
- **Contact Form (Mocked Web3Forms):** Verified inline validation (`Name`, `Email`, `Message >= 20 chars`), custom `[Topic] Message from Name` subject payload, mocked `200` success banner (*"1 to 2 days"*), and mocked `500` error state with `mailto:` fallback—sending zero real messages.
- **1-Page Resume Verification:** Confirmed both `public/Abubaker-Chughtai-Resume.pdf` (`reportlab` + `pypdf`) and browser print-to-PDF of `public/resume.html` produce **1 A4 page**.
- **Before & After Screenshots:** Saved `before-*` and `after-*` screenshots (`375px` & `1366px`, `light` & `dark`) in `docs/screenshots/`.

---

## 6. Anything Skipped & Why

- **Web3Forms hCaptcha Widget:** Intentionally skipped per Part 4's conditional rule (*"Add the Web3Forms hCaptcha only if it does not hurt accessibility or Lighthouse; say what you chose"*), replaced by the `botcheck` honeypot + minimum time-on-form guard so Lighthouse mobile stays `97–100` and `axe` remains at `0` violations.
- **Before Screenshots for `/work/buildcalcs/` and `/work/schoolos-ai/`:** Those routes did not exist in the previous single-page portfolio; `before-*` screenshots were captured for `/` and `/resume.html`, and `after-*` screenshots were captured for all 4 routes (`/`, `/work/buildcalcs/`, `/work/schoolos-ai/`, `/resume.html`).

---

## 7. Commits & Deployment

### Logical Commits Pushed to `main`
- `b0c478b` — `docs: add portfolio research, Engineer's Notebook design spec, and progress tracker`
- `3fcf15f` — `feat(design): add Engineer's Notebook tokens, self-hosted WOFF2 fonts, and theme/router utilities`
- `10b23db` — `feat(ui): build editorial layout, case study pages, Ctrl+K menu, and Web3Forms contact`
- `33a033d` — `feat(seo): add static route prerendering, 1200x630 OG cards, JSON-LD, and 1-page resume`
- `2ed6825` — `test: add Playwright E2E + axe verification suite, screenshots, and redesign report`

### Vercel Production Deployment
- **Vercel Account:** `mabubakerchughtai120-8968` (`abubakerchughtai`)
- **Production URL (Aliased):** `https://abubakerchughtai.me`
- **Deployment URL:** `https://abubakerchughtai-bvv9nc84k-mabubakerchughtai120-8968s-projects.vercel.app`
- **Status:** `READY`

