# Design System — "Engineer's Notebook"

**Site:** `abubakerchughtai.me`  
**Aesthetic Direction:** Confident, calm, editorial engineering notebook—generous paper margins, large high-contrast display type, crisp `1px` architectural hairlines, tabular metadata, and a single warm vermilion-terracotta ink accent. Zero gradients, zero blurs/glows, zero glassmorphism, zero floating decorative chrome.

---

## 1. Theme Strategy & Default Choice

- **Chosen Default:** **Light Mode (`#F6F4EF` Warm Paper)** when the visitor has no stored preference and their OS is not explicitly requesting dark mode; seamlessly switches to **Dark Mode (`#0E0E0C` Warm Carbon)** when `prefers-color-scheme: dark` is active or when toggled manually via the header button or `Ctrl/Cmd + K` command menu.
- **Why Light by Default (Grounded in `RESEARCH.md`):**
  1. **Anti-AI Differentiation:** Nearly every AI-generated developer template defaults to dark navy/black with glowing blue/purple orbs. Opening on warm `#F6F4EF` paper with crisp `#141413` ink immediately signals human editorial craft (echoing Paco Coursey, Shu Ding, Josh Comeau, and Guillermo Rauch).
  2. **Daytime Recruiter Context & Screenshot Harmony:** Hiring managers review resumes, LinkedIn profiles, and portfolios predominantly in light-mode daytime browser sessions, and our fresh live captures of `buildcalcs.app` and `schoolosai.com` are rendered in light theme per project rules—sitting naturally on `#FFFFFF` cards over `#F6F4EF` paper.
  3. **Zero-FOUC System Respect:** An inline `<head>` script resolves `localStorage.getItem("portfolio-theme")` or `prefers-color-scheme: dark` before first paint and updates both `document.documentElement.dataset.theme` and `<meta name="color-scheme">` + `<meta name="theme-color">`.

---

## 2. Color Tokens (Single Source of Truth in `src/index.css`)

All colors live in `:root` (Light) and `html[data-theme="dark"]` (Dark). No gradients (`linear-gradient` / `radial-gradient`) or secondary accents are permitted anywhere in UI surfaces.

| Token | Light (`#F6F4EF` Paper) | Dark (`#0E0E0C` Carbon) | Usage & WCAG AA Contrast Verification |
| :--- | :--- | :--- | :--- |
| `--bg-paper` | `#F6F4EF` | `#0E0E0C` | Primary page canvas |
| `--bg-surface` | `#FFFFFF` | `#171715` | Elevated cards, dialogs, inputs, architectural diagram mats |
| `--bg-subtle` | `#ECE9E1` | `#1F1F1C` | Subtle hover rows, code/chip backgrounds (`>= 4.5:1` with ink) |
| `--text-ink` | `#141413` | `#F2F0EA` | Headings, primary prose, primary button fill (`16.7:1` light / `16.9:1` dark) |
| `--text-secondary` | `#55534E` | `#C9C5BC` | Lead descriptions, bullet copy (`6.9:1` light / `11.4:1` dark) |
| `--text-muted` | `#6E6B64` | `#9C978C` | Captions, dates, mono indices (`4.84:1` on paper, `5.32:1` on surface; `6.17:1` dark) |
| `--border-hairline` | `rgba(20, 20, 19, 0.10)` | `rgba(242, 240, 234, 0.10)` | Section dividers, card borders, grid rules |
| `--border-strong` | `rgba(20, 20, 19, 0.24)` | `rgba(242, 240, 234, 0.24)` | Form input borders, interactive chip outlines, active hovers |
| `--accent` | `#B53D22` | `#E46F50` | **Single accent** — inline links, `:focus-visible` ring, status dot, 1 highlight/section (`5.23:1` on `#F6F4EF`, `5.75:1` on `#FFFFFF`; `6.16:1` on `#0E0E0C`, `5.72:1` on `#171715`) |
| `--accent-tint` | `rgba(181, 61, 34, 0.08)` | `rgba(228, 111, 80, 0.12)` | Subtle active command-menu row or focus wash (same single hue) |

### Accent Discipline Rules
1. **Links & Interactive Accents:** Inline text links, active nav markers, and external arrow hover states.
2. **Focus Ring:** `2px solid var(--accent)` with `3px` offset on `:focus-visible`.
3. **Availability Dot:** Solid `8px` `--accent` dot beside *"Available for internships and freelance work"*.
4. **Section Index Marker:** Monospace section index (`01`, `02`, …) — at most one accent highlight per section.
5. **Primary Buttons:** Solid `--text-ink` background with `--bg-paper` label so the accent is never overused as a giant banner fill.

---

## 3. Typography System (SIL OFL, Self-Hosted WOFF2, Zero Google Fonts)

All fonts are self-hosted in `public/fonts/` as Latin `.woff2` variable files under the **SIL Open Font License 1.1**, loaded with `font-display: swap`, `font-size-adjust: from-font`, and metric-matched `@font-face` fallbacks (`size-adjust`, `ascent-override`, `descent-override`) for `CLS = 0`. First-screen fonts (`Newsreader` Roman & `Instrument Sans` Roman) are `<link rel="preload">`ed in `index.html`.

| Role | Family | License | Weights / Styles | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display (`--font-display`)** | **Newsreader Variable** | SIL OFL 1.1 | `400–600`, Roman & Italic | Hero H1, page titles, section headings, pull numbers |
| **Body (`--font-sans`)** | **Instrument Sans Variable** | SIL OFL 1.1 | `400–600` | Body prose (`16px+`), buttons, form fields, navigation |
| **Mono (`--font-mono`)** | **JetBrains Mono Variable** | SIL OFL 1.1 | `400–500` | Section indices, dates, stack tags, `Ctrl K` badge, diagram labels |

### Fluid Type Scale (`clamp()`, WCAG 1.4.4 200%-Zoom Safe: `max <= 2.5 × min`)

| Token | Value | Mobile (`375px`) | Desktop (`1366px`) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-hero` | `clamp(2.35rem, 1.55rem + 3.2vw, 4.4rem)` | `~39.6px` | `~69.3px` | `1.04` | `-0.028em` |
| `--text-h1` | `clamp(2.05rem, 1.45rem + 2.4vw, 3.5rem)` | `~33.8px` | `~55.0px` | `1.08` | `-0.024em` |
| `--text-h2` | `clamp(1.65rem, 1.25rem + 1.5vw, 2.5rem)` | `~26.4px` | `~40.0px` | `1.15` | `-0.02em` |
| `--text-h3` | `clamp(1.2rem, 1.05rem + 0.55vw, 1.5rem)` | `~19.5px` | `~24.0px` | `1.3` | `-0.012em` |
| `--text-lead` | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)` | `17px` | `20px` | `1.6` | `-0.005em` |
| `--text-body` | `1rem` (`16px` min everywhere) | `16px` | `16px` | `1.65` | `0` |
| `--text-small` | `0.875rem` (`14px` absolute floor) | `14px` | `14px` | `1.5` | `0.01em` |
| `--text-mono` | `0.875rem` (`14px` — never `< 14px`) | `14px` | `14px` | `1.45` | `0.03em` |

*Hard Rule Enforced:* No visible text element anywhere in the DOM drops below `0.875rem` (`14px`), and all body paragraphs sit at `1rem` (`16px`) or above with max measure `65ch`.

---

## 4. Spacing & Grid Scale

- **Container (`--container-max`):** `72rem` (`1152px`) centered with responsive inline gutters `clamp(1.25rem, 4vw, 3rem)` (`20px` at `320–375px`, `48px` at `1366px+`).
- **Editorial Prose Measure:** `65ch` max width for long-form case study sections and About narrative.
- **Spacing Scale (`4px` / `0.25rem` base):**
  - `--space-1`: `0.25rem` (`4px`)
  - `--space-2`: `0.5rem` (`8px`)
  - `--space-3`: `0.75rem` (`12px`)
  - `--space-4`: `1rem` (`16px`)
  - `--space-6`: `1.5rem` (`24px`)
  - `--space-8`: `2rem` (`32px`)
  - `--space-12`: `3rem` (`48px`)
  - `--space-16`: `4rem` (`64px`)
  - `--space-20`: `clamp(3.5rem, 6vw, 5.5rem)` (Section vertical padding)
- **Touch Target Floor:** Every interactive `<button>`, `<a>` nav/CTA control, `<input>`, `<select>`, and command item enforces `min-height: 2.75rem` (`44px`) and `min-width: 2.75rem` (`44px`) without fixed `height` clipping.

---

## 5. Motion Principles

- **Reveal on Scroll:** Optional progressive enhancement under `320ms` (`opacity` + `translateY(10px)` with `cubic-bezier(0.22, 1, 0.36, 1)`). Above-the-fold hero content is **never** hidden at `opacity: 0` so LCP fires immediately on static HTML paint.
- **Interactive Hover & Focus:** `160ms` border-color, background-color, and subtle `translate(1px, -1px)` arrow shifts.
- **Route Transitions:** Clean `200ms` opacity fade on client-side route navigation + scroll-to-top (or hash target).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables all transitions, animations, and smooth scrolling instantaneously (`duration: 0.01ms`).

---

## 6. Core Component Specifications

1. **Sticky Minimal Header (`Navbar`):**
   - `1px` bottom hairline (`--border-hairline`), solid `--bg-paper` (96% opacity, no heavy glass blur), skip-to-content link as first focusable element, brand wordmark (`Abubaker Chughtai`), section/work links, `Ctrl K` search trigger button (`>= 44px`), theme toggle (`>= 44px`), and `Contact` link. Mobile (`< 768px`) keeps header clean with direct `Work`, `Contact`, `Menu / Cmd+K`, and `Theme` controls meeting `44×44px` targets without horizontal overflow at `320px`.
2. **Hero Notebook Masthead:**
   - Fits comfortably above the fold at both `1366×768` and `375×812`.
   - Status row with `--accent` dot: *"Available for internships and freelance work"*.
   - Large `Newsreader` display heading + crisp one-line value proposition grounded in `src/data`.
   - Compact tabular proof chips (`2 live products`, `30 calculators`, `Co-founder of 2 companies`).
   - Primary CTA (`See my work`), Secondary CTA (`Contact me`), inline `Download resume (PDF)` link, and clean editorial portrait on desktop (compact framed avatar beside status/bio on mobile so nothing pushes CTAs below `812px`).
3. **Flagship Case Study Cards (`BuildCalcs` & `SchoolOS AI`):**
   - `1px` `--border-hairline` `--bg-surface` cards with real light-mode product screenshots (`<picture>` AVIF + WebP, explicit `width` & `height`), structured metadata row (`Role · Year · Stack`), one-line outcome, *"Read case study"* internal route link (`/work/buildcalcs/`, `/work/schoolos-ai/`), and *"Visit live site"* external link.
4. **Open-Source & Archive Project Cards:**
   - Dedicated mid-size artifact card for `buildcalcs` npm package (`v0.1.1`, npm + GitHub links) and a clean two-column compact index for the two university course projects (`Full-Stack Sentiment Analysis` & `LibTrack`).
5. **Case Study Template (`CaseStudyPage`):**
   - Breadcrumb (`← All work`), Overview spec table (`Role`, `Timeline`, `Stack`, `Links`), sticky table-of-contents rail on desktop (`>= 1024px`), and the 9 required narrative sections including a custom accessible `<svg role="img">` architecture diagram and screenshots gallery, ending with a direct jump/form CTA for Contact.
6. **Command Palette (`CommandMenu`):**
   - Native `<dialog closedby="any">` modal (`Ctrl/Cmd + K`), instant client-side filtering over Sections, Case Studies, Copy Email (with live confirmation), Toggle Theme, and Download Resume (`Abubaker-Chughtai-Resume.pdf`). Full `combobox` + `listbox` ARIA pattern and `Esc` / backdrop light-dismiss.
7. **Contact Section (`ContactForm`):**
   - Two-column notebook layout: direct contact ledger on the left (Email with one-click copy, LinkedIn, GitHub, Phone `0323 1011927`) and the Web3Forms message form on the right (`Name`, `Email`, `Topic` select, `Message` min 20 chars, hidden `botcheck` honeypot, minimum time-on-form spam guard, post-interaction inline errors, and graceful missing-key fallback).

---

## 7. Phase 2 Evolution — Visual Craft, Product Staging & Accessibility Hardening (2026-12-17)

Building on the Engineer's Notebook foundation, Phase 2 refines hierarchy, product presentation, and accessibility compliance without altering verified Phase 1 facts or adding heavy visual noise:

1. **Stage Surfaces, Elevation & WCAG AA Contrast:**
   - Added `--bg-stage` (`#EAE6DC` light / `#161614` dark), `--shadow-card`, and `--shadow-frame` tokens alongside refined `.nb-card`, `.nb-product-stage`, and `.nb-device-frame` classes so product UI screenshots sit inside recessed browser and mobile frames rather than flat boxes.
   - Darkened light-theme `--text-muted` from `#6E6B64` to `#5C5952` so mono captions and stage labels over `--bg-stage` comfortably exceed WCAG 2 AA `4.5:1` contrast (measured failing at `4.26:1` prior to adjustment, passing `axe-core` at 0 violations after).
   - Tightened `--space-section` (`clamp(2.85rem, 5vw, 4.5rem)`) so Selected Work starts closer to the initial viewport while preserving Hero above-the-fold framing.
2. **Hero Masthead & Product-First Selected Work Cards:**
   - Hero switches the availability indicator to a borderless live dot line, pairs the editorial `Newsreader` name with a `/` mono role lockup, replaces boxed chips with a hairline-bordered inline verified proof strip, adds `.nb-arrow-shift` cues to unmistakable CTAs, and frames the genuine portrait with `--shadow-frame`.
   - Flagship cards (`BuildCalcs`, `SchoolOS AI`, `SkyBizz`) prioritize framed interactive screenshots inside `.nb-product-stage`, paired with status pills, one-line outcomes, a structured 3-row `<dl>` verified evidence ledger (`cardEvidence`), and quiet inline dot-separated stack labels.
3. **Case Study Framing, Responsive TOC & Diagrams:**
   - Added a 3-column Executive Summary band (Problem, Contribution, Status/Verified Outcome), `.nb-product-stage` & `.nb-device-frame` screenshot containers, numbered Decision/Challenge cards, a 4-cell verified summary strip on BuildCalcs, and dedicated Desktop + Mobile SVGs (`SkyBizz Product Line & Shared Domain Architecture`) on `/work/skybizz/`.
   - Added native collapsible mobile TOC (`<details class="nb-toc-mobile">`) paired with the desktop sticky `IntersectionObserver` TOC (`aria-current="location"`), plus explicit `aria-current="page"` state on `Navbar` links.
4. **Reduced Visual Noise & Opt-In Motion (Modern Web Guidance):**
   - Replaced 30+ bordered pill chips in `Skills` with scannable dot-separated typographic lists grouped by evidence and domain.
   - Replaced the global `animation-duration: 0.01ms` reduced-motion reset with opt-in spatial transforms and reveals scoped inside `@media (prefers-reduced-motion: no-preference)`, keeping subtle non-spatial state feedback (`color`, `border-color`) intact while respecting `prefers-reduced-motion: reduce`.

---

## 8. Phase 3 Evolution — Proof-First Case Studies, Stage Prominence & Enlargeable Imagery (2026-12-17)

1. **Homepage Stage Prominence:**
   - Updated the Selected Work section heading to `"Selected Work"` (`01 — Flagship Products`) with tightened framing padding (`p-2.5 sm:p-3.5`) and a wider `1.28fr : 0.72fr` split so authentic product captures command the visual column.
2. **9-Part Proof-First Case Study Sequence:**
   - Standardized all flagship studies around `#overview` -> `#proof` -> `#demo` -> `#problem` -> `#contributions` -> `#decisions` -> `#architecture` -> `#challenges` -> `#lessons` (+ `#contact`), surfacing Executive Summary, verified engineering/product status, and enlargeable product imagery ahead of deep architectural reasoning.
   - Every decision card pairs the chosen approach with the alternative considered; every technical challenge pairs the constraint cleanly with its solution; and every closing reflection separates lessons learned, current limitations, and next steps.
3. **Native Accessible Image Enlargement (`ImageLightbox`):**
   - Built a zero-dependency `<dialog closedby="any">` viewer (`src/components/ImageLightbox.jsx`, `.nb-lightbox`, `.nb-expand-btn`) triggered from every framed case-study capture so small ERP table labels (`SkyBizz Desktop v1.0.3`), working calculator outputs (`BuildCalcs`), and assistant previews (`SchoolOS AI`) can be inspected at full viewport scale via mouse or keyboard without UI bloat or crop distortion.
4. **Architecture & Source Honesty:**
   - Updated the SkyBizz desktop/mobile architecture SVGs (`src/components/ArchitectureDiagram.jsx`) to depict shared domain specifications across two separate codebases (`Electron + SQLite` vs `Next.js + PostgreSQL RLS`), avoiding any implication of shared runtime infrastructure or released Cloud product metrics.

---

## 9. Phase 4–5 Evolution — Interactive Demonstrations, Authority & Conversion (2026-12-17)

1. **Purposeful Interactive Product Demonstrations (Zero New Dependencies):**
   - `ConcreteSlabDemo` (`src/components/ConcreteSlabDemo.jsx` + `src/utils/slabDemoFormula.js`): interactive Imperial/Metric concrete slab estimator verified directly against BuildCalcs pure estimator logic (Quikrete #1101 bag yields & ACI 318 cured density) with inline range validation, presets, `aria-live="polite"` readout, and direct link to `buildcalcs.app`.
   - `SkyBizzWorkflowDemo` (`src/components/SkyBizzWorkflowDemo.jsx`): 4-step synthetic-data interactive walkthrough (`Purchase GRN -> Stock Weighted Avg Cost -> Sales Invoice -> Khata Balance`) with Cash vs Approved Credit toggle demonstrating business rules without imitating the live ERP UI.
   - `SchoolOSWorkflowDemo` (`src/components/SchoolOSWorkflowDemo.jsx`): 5-role PostgreSQL RLS & permitted workspace boundary explorer cleanly illustrating tenant/role isolation without fabricating AI replies or exposing school records.
2. **Structured Data & Authority Graph:**
   - Extended `scripts/prerender.mjs` with `BreadcrumbList` schemas across all flagship case studies and engineering notes, added a `SoftwareSourceCode` node on `/work/buildcalcs/` linking to `buildcalcs` on npm and GitHub, preloaded `/images/work/skybizz-desktop-dashboard.avif` on `/work/skybizz/`, and updated `public/sitemap.xml` (`2026-12-17`).
3. **Contact Conversion Guardrails:**
   - Expanded `Contact.jsx` topics to include `Business partnership` alongside hiring, freelance, and product options, and added an in-flight submit lock plus a 30-second duplicate-submission guard (`data-testid="contact-duplicate"`).

---

## 10. Phase 8 Evolution — Ivory & Oxblood Editorial Elevation (2026-12-17)

1. **Ivory & Oxblood Palette & Warm Dark Mode (`src/index.css`, `index.html`, `src/utils/theme.js`, `public/favicon.svg`):**
   - Light theme uses Ivory `#F5F1E8` canvas, `#FCF9F3` vellum surface, `#EBE4D6` subtle hover fill, `#E6DDCE` stage mat, `#24211E` Charcoal primary ink (`14.21:1` on paper, `15.24:1` on surface), `#544D46` secondary ink (`7.37:1`), `#5E564E` muted ink (`6.39:1`), `#70343B` Oxblood signature accent (`8.30:1` on paper, `8.91:1` on surface), `#C8B8A6` Sandstone neutral rules, `#7E7062` strong borders (`4.56:1` on surface), and `#FCF9F3` text on `#70343B` primary buttons (`8.91:1`).
   - Dark theme uses `#171412` warm espresso canvas, `#201C19` surface, `#2A2420` subtle fill, `#12100E` stage mat, `#F3EDE2` primary ink (`15.74:1`), `#CEC4B7` secondary ink (`10.66:1`), `#A89C8F` muted ink (`6.83:1`), `#D98A93` muted rose-oxblood accent (`6.99:1` on paper, `6.45:1` on surface), and `#8E7F70` strong borders (`4.73:1` on paper).
   - Preserves green availability status dot (`#15803D` light / `#22C55E` dark), adds `accent-color: var(--accent)` and `@media (forced-colors: active)` support.
2. **Wider Broadsheet Layout, Hero Portrait & Unboxed Showcase:**
   - Widened `--container-max` from `72rem` (`1152px`) to `78rem` (`1248px`) with restrained vertical rhythm (`--space-section: clamp(3.5rem, 6vw, 5.5rem)`).
   - Expanded `Hero.jsx` desktop portrait to `w-[20rem] xl:w-[22rem] 2xl:w-[23rem]` (`320px–368px` wide, `352px` at `1366px`) paired with a 3-column hairline milestone ledger (`48`, `1,164`, `2`) and unmistakable Oxblood primary CTAs while fitting cleanly above the fold (`1366×768`, `1280×800`, and `375×812`).
   - Removed nested card boxes, macOS traffic-light chrome bars, and drop shadows across `Projects.jsx`, `NotesPreview.jsx`, `Skills.jsx`, `Education.jsx`, and `CaseStudyPage.jsx` in favor of open hairline-ruled spreads and calm linen product mats (`--bg-stage`).
   - Synchronized `scripts/resume.template.html`, `scripts/generate_resume.py`, `public/Abubaker-Chughtai-Resume.pdf` (1 exact A4 page), and clipped Oxblood-spined `public/og/*.png` assets.

---

## 11. Warm Charcoal & Ivory Monochromatic Refinement (2026-12-17)

- Replaced all burgundy (`#70343B` / `#5A282E`) and dark pink (`#D98A93` / `#E5A2AA`) accents across `src/index.css`, `public/favicon.svg`, `scripts/resume.template.html`, `scripts/generate_resume.py`, `scripts/generate-og.mjs`, regenerated `public/og/*.png`, `public/resume.html`, and `public/Abubaker-Chughtai-Resume.pdf`.
- **Light Theme:** Warm Charcoal `#24211E` accent and primary CTA fill (`14.21:1` on Ivory `#F5F1E8`, `15.24:1` on Vellum `#FCF9F3`) paired with `#FCF9F3` Ivory button text, `#4B453E` / `#3B3631` hover states, `#7E7062` link underline resting state, `#C8B8A6` neutral dividers, and preserved `#15803D` availability indicator dot.
- **Dark Theme:** Warm Ivory `#F3EDE2` accent and primary CTA fill (`15.74:1` on Espresso `#171412`, `14.52:1` on Surface `#201C19`) paired with `#171412` Charcoal button text, `#D6CCBD` / `#E3DACB` hover states, and preserved `#22C55E` availability indicator dot.
- **Full-Viewport Editorial Masthead & Tablet Header:** `.nb-hero-section` uses `display: flex; flex-direction: column; justify-content: center; min-height: calc(100svh - var(--nav-height));` (`--nav-height: calc(4rem + 1px)`) with progressive padding across breakpoints and height-aware desktop rules (`@media (min-width: 1024px) and (max-height: 740px)`), expanding naturally on short mobile screens without clipping while keeping `Selected Work` below the initial fold. `Navbar.jsx` activates its 6-link desktop navigation at `lg:flex` (`1024px+`) so tablet viewports (`768px`) keep all controls visible without horizontal clipping.
- **Subtle Terracotta Link Accent (`--link-accent`):** Restores `#B53D22` (light mode; `5.10:1` on `#F5F1E8`, `5.47:1` on `#FCF9F3`) and `#E46F50` (dark mode; `5.84:1` on `#171412`, `5.39:1` on `#201C19`, falling back to `LinkText` under `forced-colors: active`) strictly for `.nb-link` inline underlines, linked project/note titles, TOC hover states, and resume inline links, while keeping primary CTA buttons, nav controls, and display typography Warm Charcoal / Ivory monochrome.
