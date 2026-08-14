# Performance Checklist

## Images
- [x] Every content image (hero, product cards, combo stacks, category tiles,
      bundle tier photos) uses `image_url` + `image_tag` with explicit
      `widths`/`sizes`, never a single fixed-size URL
- [x] Hero image is the only `loading="eager"` + `fetchpriority="high"`
      image on the page (it's the Largest Contentful Paint candidate);
      everything else is `loading="lazy"`
- [x] No image is served larger than it needs to be — `sizes` attributes
      match actual rendered widths at each breakpoint (e.g. combo product
      thumbnails request 100–200px, not full-resolution)
- [ ] Manual: after merchant uploads real photography, spot-check actual
      transferred byte size in DevTools Network tab — Liquid can request
      the right sizes, but very large *source* uploads (e.g. 20MB PNGs)
      still cost more per breakpoint tier than a pre-optimized JPEG/WebP

## CSS
- [x] One shared token file (`purelane-base.css`, ~4KB) instead of
      duplicating glass/rail/marquee/motion rules in every section file
- [x] No unused CSS shipped — every class in each `purelane-*.css` file is
      referenced by its matching section
- [x] No CSS frameworks/libraries pulled in; hand-written, scoped rules only
- [ ] Manual: if all 5 sections ship on the homepage, that's 5 separate
      `<link>` tags for `purelane-base.css` pointing at the *same* file.
      Browsers dedupe this to one network request (cached), so it's not a
      real performance cost, but it's worth knowing this is the trade-off
      for keeping each section fully self-contained/portable to other
      templates. See `REVIEWER-NOTES.md` for the reasoning.

## JavaScript
- [x] One shared file, `purelane-motion.js`, ~3KB unminified, zero
      dependencies, loaded with `defer` (never blocks HTML parsing)
- [x] Guarded against double-execution (`window.__plMotionInitialized`)
      even though it's requested by up to 5 separate `<script>` tags
- [x] All motion is `IntersectionObserver`-gated — nothing runs until the
      relevant element is actually near the viewport
- [x] No JS is required for content to render — every section is complete
      and readable with JavaScript disabled (progressive enhancement only)
- [x] Quick add on the Product Grid defaults to **off** (merchant setting)
      specifically because Dawn's quick-add JS is heavier; enabling it is
      an explicit merchant trade-off, not a default cost

## Core Web Vitals reasoning
- **LCP**: Hero background image is preloaded via `fetchpriority="high"` +
  eager loading; it's the only non-lazy image on the page.
- **CLS**: All images use explicit `width`/`height` or aspect-ratio-driven
  containers (`.pl-hero`, `.pl-combo-item img`, `.pl-bundles-cat-photo`) so
  layout doesn't shift as images load. Scroll-reveal (`pl-rv`) animates
  `opacity`/`transform` only — never properties that trigger reflow.
- **INP**: No long-running JS on interaction; rail scroll and marquee
  toggle are simple, synchronous DOM operations.

## What still needs a real Lighthouse run (manual)
Lighthouse requires a live, deployed URL — it can't be meaningfully run
against local Liquid source. Once pushed to a dev store
(`docs/DEPLOYMENT.md`), run:
```bash
npx lighthouse https://your-store.myshopify.com --preset=perf --view
```
Target: 90+ on Performance, Accessibility, Best Practices, and SEO on
mobile with default throttling. The architecture above is built to hit
that bar, but the actual score depends on final merchant content (image
file sizes, number of apps installed, third-party review app JS, etc.) —
factors outside this theme's code.
