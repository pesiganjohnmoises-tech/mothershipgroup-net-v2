# Mothership Group — homepage v2

A second take on the internal Mothership Group homepage, built around the brand established by the Company Directory: teal `#087F78`, Manrope + DM Sans, the brand mark, and the port photography. The primary audience is Mothership Group employees, and the main call to action is still the Company Directory login.

v2 borrows the *experience* of a modern app-landing page — a bold editorial hero, alternating dark and light bands, an interactive service switcher, a sticky scroll story and a FAQ — while keeping Mothership's logistics content and tone. It is a standalone static site, separate from the v1 `mothershipgroup` folder.

Design and plan live in `docs/superpowers/`.

## Preview locally

- Serve the folder from a local static server and open the local URL — for example `py -3 -m http.server 8000`, then visit `http://localhost:8000/`. Use a server rather than double-clicking `index.html`: browsers block self-hosted font files loaded from `file://`.
- `404.html` is self-contained (inline styles and mark), so it works at any path depth; test it at `http://localhost:8000/404.html` or any missing path.
- `_headers` is a Netlify/Cloudflare convention; GitHub Pages and a basic local server will not send those headers.

## Deploy

No repository remote or custom domain is connected yet. When ready, push this folder as its own repository and enable GitHub Pages (`main` / root). `.nojekyll` is committed so files are published as-is. Add a `CNAME` file only when the domain should switch to `mothershipgroup.net`.

## Files

```text
index.html              Page markup, copy and inline SVG icon sprite
404.html                Self-contained branded not-found page
styles.css              Fonts, tokens, layout, components, motion and responsive rules
init.js                 Early setup: adds the js flag before paint
script.js               Header state, mobile menu, ticker, service tabs, scroll story, reveals
robots.txt              Disallows all crawlers
_headers                Netlify/Cloudflare headers: noindex tag, CSP, security headers (ignored by GitHub Pages)
.nojekyll               Tells GitHub Pages to publish files as-is
assets/favicon.svg      Browser tab icon using the brand mark
assets/fonts/           Self-hosted variable fonts and their OFL licence texts
assets/images/          Local WebP photos and the 1200×630 JPEG share card
CREDITS.md              Photo and font credits
docs/superpowers/       Design spec and implementation plan
```

## Sections

1. **Header** — transparent over the hero, solid on scroll; links, `Open Directory` CTA, mobile drawer.
2. **Hero** — port photo with shade, "One group. Every mile.", v1 lead copy, Directory CTA, "See how freight moves", illustrative service chips and route arcs.
3. **Ticker** — service marquee with pause/replay; pauses off-screen and on hover.
4. **Services** — interactive switcher: Ocean Freight, Air Freight, Road & Distribution, Warehousing & Supply Chain. Arrow keys, Home/End supported; all four panels remain readable without JavaScript.
5. **One journey. Four handoffs.** — sticky illustrative shipment tracker (progress bar, SVG route with moving dot, stage icon/name, manifest line) that updates as Plan, Move, Clear and Deliver scroll past.
6. **Your home base.** — the Company Directory card and login button.
7. **Good to know.** — FAQ accordion (`<details>`), answered from v1 facts.
8. **Closing CTA + footer** — "One group. Every mile." with the Directory button and compact footer.

## Things to know

- **Company Directory URL:** every Directory button points to `https://directory.mothershipgroup.net/login`.
- **Internal-only indexing:** `index.html` and `404.html` carry `noindex, nofollow` and `robots.txt` disallows all crawling. Like v1, this is not access control — the site is public on GitHub Pages; the Directory login is the real gate.
- **Security headers:** `_headers` adds CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `X-Robots-Tag` on hosts that read it. GitHub Pages ignores `_headers`, so only the meta `noindex` and `robots.txt` apply there.
- **Illustrative content:** the hero chips, service route strips and shipment tracker are illustrative visuals drawn from v1 copy, not live operational data. No invented company stats, testimonials, pricing or contact forms.
- **Fonts and images:** self-hosted Manrope + DM Sans (OFL) and local WebP photos, copied from v1. See `CREDITS.md`.
- **Motion:** reveal-on-scroll, ticker, hero arc/chip float, panel transitions and tracker transitions are all disabled or instant under `prefers-reduced-motion`. The page is fully readable with JavaScript disabled.
- **No backend:** no forms, cookies, analytics or third-party scripts.

## Pre-launch checks

- Push to the v2 repo, enable GitHub Pages, and confirm the URL loads.
- Click every Company Directory link and check the service tabs and scroll story by keyboard and touch.
- Test at phone width, check `prefers-reduced-motion`, and disable JavaScript to confirm all content reads.
- When a custom domain is connected: add `CNAME`, point DNS at GitHub Pages, enforce HTTPS, and update the `og:url` / `og:image` absolute URLs if the domain changes.
