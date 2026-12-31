# Mothership Group homepage v2 — design

## Intent and why

v1 is a quiet, static internal homepage: hero → ticker → four services → four
handoffs → Directory card → footer. The team wants a **v2** in its own folder
(`mothershipgroup-v2`) that borrows the *experience* of the Linea app-landing
template (scroll storytelling, sticky product moments, interactive demos,
alternating dark/light bands) without copying its content or look. It stays a
Mothership Group page: same brand, palette, type, imagery, logistics theme and
internal audience, with the Company Directory login as the main action.

## Goals

- Employees land, immediately understand the brand and reach the Company
  Directory in one click from header, hero, and closing sections.
- A bolder editorial hero and a clear dark → light → dark rhythm make the page
  feel like a designed experience, not a brochure.
- One signature scroll moment ("One journey. Four handoffs.") with a sticky,
  animated shipment tracker.
- One smaller interactive moment (service switcher) so the four services feel
  alive without turning the page into a long marketing site.
- Stays a plain static site: HTML, CSS, vanilla JS, no libraries, self-hosted
  fonts and images, fast, accessible, works without JS.

## Non-goals / anti-goals

- Not public marketing: no testimonials, no contact form, no lead capture, no
  pricing, no fake company stats or fake operational data.
- No scroll-jacking, no heavy animation library, no external requests.
- No changes to v1 (`mothershipgroup`), its repo or its live site.
- No DNS / custom domain / deployment work in this pass.

## Constraints

- Internal audience only; same hardened framing as v1: `noindex, nofollow`
  meta, `robots.txt` disallow, `_headers` file included for hosts that honour
  it (GitHub Pages ignores it — same caveat as v1).
- Reuse v1 copy and assets (palette tokens, Manrope/DM Sans, photos, favicon,
  SVG mark) so the two sites feel like one brand.
- Demo labels and visuals are illustrative and derived from v1 copy.
- Content must be readable and complete without JavaScript; motion respects
  `prefers-reduced-motion`.

## Approaches considered

- **A. "One shipment, end to end" scroll story only** — a sticky shipment card
  through the four handoffs. Cinematic, but no home for the four services.
- **B. "Control tower" interactive panel only** — tabbed service panel with
  live-looking details. Exploratory, but no narrative.
- **C. Both, at different depths (picked)** — sticky four-handoff scroll story
  as the signature moment, a lighter service switcher, and the rest kept close
  to v1 so employees still find what they need.

## Page structure

1. **Header** — transparent over hero, solid on scroll; brand mark, links
   (What we do · How we move · Home base · FAQ), CTA "Open Directory", mobile
   drawer menu.
2. **Hero (dark)** — full-bleed port photo + shade; eyebrow chip, H1
   "One group. Every mile." (second line aqua), v1 lead copy, primary
   "Open Company Directory" + secondary "See how freight moves"; floating
   illustrative glass chips (Plan / Move / Clear / Deliver, service tags) and
   thin animated route arcs. No invented metrics.
3. **Ticker** — v1 service marquee with pause/replay as the bridge to light.
4. **Services (light) — interactive switcher** — sticky left intro ("Freight,
   end to end."), right side tab chips (Ocean / Air / Road & Distribution /
   Warehousing & Supply Chain) swapping a large photo, description and a small
   illustrative detail card. Keyboard-operable tablist; on narrow screens it
   becomes a stacked list. Uses v1 photos/icons/copy.
5. **One journey. Four handoffs. (dark) — sticky scroll story** — night port
   photo dimmed behind; sticky "shipment tracker" card (progress line, SVG
   route with moving dot, stage label, illustrative manifest line) updates as
   the four steps (Plan, Move, Clear, Deliver — v1 copy) scroll past. Pure CSS
   sticky + IntersectionObserver; no wheel interception; steps are normal DOM
   and readable without JS. Compact pinned tracker on mobile.
6. **Your home base. (light)** — v1 heading/copy with an enlarged Company
   Directory card: brand mark, "Find the right connection.", button "Open
   Company Directory", note "Access is limited to your assigned directory
   records."
7. **FAQ** — native `<details>` accordion, four questions answered strictly
   from v1 facts: what the four handoffs are; what the Company Directory is;
   who can access it; what the page is for.
8. **Closing CTA (dark) + footer** — "One group. Every mile." with Directory
   button, then v1 compact footer (brand, tagline, nav, copyright, back to
   top).

## Visual system

- Reuse v1 tokens exactly: ink `#14222d`, navy bands `#0b1b25`/`#0d1a24`,
  brand `#087f78`, aqua `#a9e4db` / `#6ad8c9`, bg `#f3f5f7`, surface `#fff`,
  lines, shadows, easings, radii.
- Bigger display scale for hero/section titles (Manrope 800, tight tracking);
  body copy DM Sans. New components follow v1's BEM-ish naming.
- Bands: dark navy with photo shade and aqua accents → light `--bg`/surface →
  dark process → light home base → dark closing.

## Motion and accessibility

- Reveal-on-scroll via IntersectionObserver (as v1); header scroll state;
  ticker; service crossfade; tracker step transitions; mobile menu.
- `init.js` adds the `.js` flag early (same pattern as v1) so content is
  visible without JS.
- All animation disabled under `prefers-reduced-motion`; no auto-advancing
  content; focus-visible styles; skip link; single H1; labelled sections;
  tablist semantics with arrow keys; `aria-current="step"` on active handoff.

## Files (in `mothershipgroup-v2` only)

`index.html`, `styles.css`, `script.js`, `init.js`, `404.html`, `robots.txt`,
`_headers`, `README.md`, `CREDITS.md`, `.nojekyll`, `.gitignore`, `assets/`
(copied from v1: fonts, images, favicon). Separate `git init` in v2; no remote
or deploy in this pass.

## Verification

Local static server; check all sections at phone / tablet / desktop widths,
keyboard operation of tabs, menu and FAQ, scroll story active states, reduced
motion, no-JS readability, all asset requests 200, no console errors.

## Left to the builder

Exact class names, spacing/type values, SVG route drawing and manifest label
wording, and the final FAQ phrasing — within the structure and rules above.
