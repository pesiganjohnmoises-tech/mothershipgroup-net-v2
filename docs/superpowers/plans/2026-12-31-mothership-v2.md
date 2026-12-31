# Mothership Group Homepage v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone static v2 internal homepage in `mothershipgroup-v2` with the Linea-style experience (bold hero, service switcher, sticky four-handoff scroll story, FAQ, closing CTA) in Mothership Group's brand.

**Architecture:** One static `index.html` plus `styles.css`, `script.js`, tiny `init.js`; no build step or libraries. Reuses v1 assets (fonts, photos, favicon, SVG mark/icons) and palette tokens. JS progressively enhances: all content reads without JS; motion respects reduced motion.

**Tech Stack:** HTML5, CSS (custom properties, grid/flex, sticky, clamp), vanilla JS (IntersectionObserver).

**Spec:** `docs/superpowers/specs/2026-12-31-mothership-v2-design.md`

## Global Constraints

- Only files under `D:\vs-opencode-go\mothershipgroup-v2`; never touch `mothershipgroup`.
- No external requests (fonts/images/scripts all local); no libraries.
- Brand tokens from v1: `--ink:#14222d`, `--brand:#087f78`, `--aqua:#a9e4db`, `--aqua-bright:#6ad8c9`, `--bg:#f3f5f7`, navy bands `#0b1b25` / `#0d1a24`; fonts Manrope (head) and DM Sans (body).
- Directory URL everywhere: `https://directory.mothershipgroup.net/login`.
- No invented stats, testimonials, contact form, or pricing; demo labels illustrative, FAQ factual from v1 copy.
- `noindex, nofollow` meta, `robots.txt` disallow, `_headers` copied; `404.html` branded.
- All motion off under `prefers-reduced-motion: reduce`.

## Review Focus

- Anchor links (`#services`, `#process`, `#home-base`, `#faq`) still land correctly with the fixed header and sticky layout.
- Service switcher usable by keyboard and on touch; content readable with JS disabled.
- Scroll story active step tracks correctly when scrolling both down and up, and at section edges.
- Mobile menu traps nothing, closes on link/Escape, and does not leave body scroll locked.
- Long text wraps without overflow at 320px and 200% zoom; chips never block the hero CTA.

---

### Task 1: Scaffold v2 and copy brand assets

**Files:** copy `assets/` from v1; create `.gitignore`, `.nojekyll`, `robots.txt`, `_headers`, `CREDITS.md`, `init.js`.

- [ ] Copy `assets/` recursively from `..\mothershipgroup\assets`; verify image/font counts match v1.
- [ ] Copy `robots.txt`, `_headers`, `CREDITS.md`, `.gitignore`, `.nojekyll` from v1.
- [ ] Write `init.js`: on `<html>`, add `js` class and `data-reduce-motion` when `matchMedia('(prefers-reduced-motion: reduce)').matches`.
- [ ] Verify files exist; commit.

### Task 2: Page markup and content (`index.html`, `404.html`)

**Files:** create `index.html`, `404.html`.

- [ ] Header: skip link, brand, nav links, Directory CTA, mobile menu button + drawer.
- [ ] Hero (dark): eyebrow chip, H1 "One group. Every mile.", lead copy, two actions, floating chips + route-arc SVG decoration.
- [ ] Ticker section (same list/pause pattern as v1).
- [ ] Services: sticky intro + tablist (Ocean, Air, Road & Distribution, Warehousing & Supply Chain) with 4 panels, each photo + description + illustrative detail.
- [ ] Process scroll story: sticky tracker card (progress, SVG route with dot, stage label, manifest line) + 4 steps (Plan, Move, Clear, Deliver) with `data-step` hooks.
- [ ] Home base: heading, copy, enlarged Directory card.
- [ ] FAQ: 4 `<details>` items from v1 facts.
- [ ] Closing CTA (dark) + footer (v1 structure).
- [ ] `404.html`: branded 404 with relative-safe asset paths for local preview.
- [ ] Verify: serve locally (`py -3 -m http.server`), index and 404 return 200, every referenced asset returns 200; commit.

### Task 3: Visual system and layout (`styles.css`)

**Files:** create `styles.css`.

- [ ] Tokens, `@font-face` (same as v1), reset/base/utility classes, `btn`, `container`, `section-title`.
- [ ] Header states (transparent/dark over hero, solid `.is-stuck`), mobile drawer.
- [ ] Hero layout, shade, chips, arcs, entrance; responsive headline.
- [ ] Ticker strip; service switcher layout/tab panels; sticky story tracker + steps; home base card; FAQ; CTA; footer.
- [ ] Responsive breakpoints (mobile <720, tablet, desktop), reduced-motion overrides, focus-visible, `.no-js`/no-JS visibility.
- [ ] Verify visually at 360/768/1280 widths; check no horizontal overflow; commit.

### Task 4: Behavior (`script.js`)

**Files:** create `script.js`.

- [ ] Header scroll state; mobile menu toggle (aria-expanded, Escape, link click, scroll lock).
- [ ] Ticker pause/replay (adapt v1 logic to not depend on v1-only classes).
- [ ] Service tablist: click + ArrowLeft/Right/Home/End, `aria-selected`, panels hidden/visible.
- [ ] Scroll story: IntersectionObserver sets active step, `aria-current="step"`, progress/dot position, tracker manifest text.
- [ ] Reveal-on-scroll observer; guard when reduced motion.
- [ ] Verify in browser: keyboard, no console errors, reduced-motion, no-JS; commit.

### Task 5: Docs and final verification

**Files:** create `README.md`.

- [ ] README: what v2 is, local preview, structure, things to know (noindex/headers, Directory URL, assets), pre-launch checks; note spec/plan docs.
- [ ] Full local check: all pages/assets 200; anchors; no-JS; reduced motion; keyboard; phone width.
- [ ] Commit.
