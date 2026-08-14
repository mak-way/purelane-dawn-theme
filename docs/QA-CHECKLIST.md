# QA Checklist

Status reflects a manual code-level review plus an automated pass with
Shopify's official `@shopify/theme-check-node` linter (0 errors, 0 warnings
across all 5 Purelane files — see `REVIEWER-NOTES.md` for the run log).
Live-browser and Lighthouse checks (marked "manual") still need a human
with a real store/browser to confirm — see `AI-WORKFLOW-NOTES.md`.

## Responsiveness
- [x] Hero: mobile badge strip vs. desktop sidebar badge rail (CSS breakpoint at 750px)
- [x] Product grid: configurable 1–2 / 2–4 / 2–5 columns across mobile/tablet/desktop
- [x] Combos: horizontal snap-scroll rail on all viewports, optional prev/next buttons ≥750px
- [x] Bundles: benefits 2-col → 4-col; categories 2-col → 4-col; tiers stack → 3-col at 750px
- [x] Reviews: marquee card width shrinks on mobile (26rem → 32rem)
- [ ] Manual: visually verify on real iOS/Android devices, not just devtools emulation

## Merchant editability (Theme Editor)
- [x] Every heading/subheading/button label is a `text`/`richtext` setting
- [x] Hero images, bundle category images, combo/tier product images all merchant-uploaded
- [x] Blocks are add/remove/reorder-able for badges, combos, benefits, categories, tiers, reviews
- [x] Color scheme is a `color_scheme` setting per section (swaps via Dawn's native scheme system)
- [x] Section padding top/bottom exposed on every section (Dawn's standard pattern)
- [x] Sensible defaults ship so sections aren't blank on first install
- [ ] Manual: click through every setting once in a live Theme Editor to confirm no schema typos surface as broken panels

## Shopify / Dawn compatibility
- [x] `theme-check` clean (0 issues) on all 5 new sections and the icon snippet
- [x] Reuses Dawn's `card-product` snippet, `color_scheme`, `t:` translation keys, `padding_top/bottom` pattern
- [x] `templates/index.json` validates as JSON and references only existing section types/blocks
- [x] No section ID collisions; each section has a unique, descriptive `type`
- [x] Metaobject block references use the correct `metaobject` setting type + `metaobject_type`
- [ ] Manual: confirm on a real store once metaobject definitions are created (theme-check cannot validate metaobject *content*, only the schema reference type)

## Cross-browser (manual — requires real browsers)
- [ ] Chrome, Safari, Firefox, Edge — latest 2 versions
- [ ] iOS Safari + Chrome Android
- [ ] `backdrop-filter` fallback (`.pl-glass` degrades to solid background via `@supports not`)

## Functional
- [x] All CTAs render as real `<a>` tags with a working `href` (never `href="#"` in production once merchant fills links)
- [x] Empty states handled: 0 combo blocks, 0 review blocks, and unset collection all render gracefully instead of erroring
- [x] Reduced-motion respected: marquee, scroll-reveal, and hero rotator all check `prefers-reduced-motion`
