# Accessibility Checklist

## Semantic HTML & structure
- [x] One `<h1>` (Hero), sections use `<h2>`/`<h3>` in descending order, no skipped levels
- [x] `<section>` landmark per component with `data-section-type` for identification
- [x] Combos/reviews rendered as `<article>` (self-contained content), lists as `<ul>`/`role="list"`
- [x] Decorative hero background marked `aria-hidden="true"` when no meaningful alt text exists; `role="img"` + `aria-label` used when the image is content-bearing (uses the image's own alt text if set)

## Images
- [x] All product/category/combo images use `image_tag` with responsive `srcset`/`sizes`, `loading="lazy"` except the hero (`loading="eager"`, `fetchpriority="high"` — it's the LCP element)
- [x] Decorative icons (`icon-purelane.liquid`) are `aria-hidden="true"` and `focusable="false"`
- [x] Product/category image `alt` text sources from the product/metaobject title, never hardcoded

## Keyboard navigation
- [x] Combos rail is `tabindex="0"` and scrollable via arrow keys natively (overflow-x + focus)
- [x] Rail prev/next buttons are real `<button>` elements with `aria-label`
- [x] Reviews marquee pauses on `:focus-within`, not just `:hover`, so keyboard users can read a paused card
- [x] Hero rotator dots (when multiple slides exist) are real buttons with `aria-current`

## Focus states
- [x] `.pl-section :focus-visible` reinforces outline contrast specifically inside glass/blurred surfaces where the default outline can lose contrast
- [x] No `outline: none` anywhere in Purelane CSS without a replacement focus style

## Reduced motion
- [x] `@media (prefers-reduced-motion: reduce)` in `purelane-base.css` disables scroll-reveal transitions, marquee animation, and smooth-scroll behavior globally
- [x] JS mirrors this via `matchMedia('(prefers-reduced-motion: reduce)')` before starting the hero rotator or marquee clone loop — not CSS-only, so it also affects JS-driven timers

## ARIA
- [x] Marquee: `aria-roledescription="carousel"` + `aria-label` on the container; the JS-cloned duplicate track is `aria-hidden="true"` so screen readers see one correctly-ordered list, not a doubled one
- [x] Star ratings: `aria-label="Rated X out of 5"` on the container; individual star icons are decorative/`aria-hidden`
- [x] Hero badge rail has an accessible group label (merchant-editable `badges_label` setting)

## Color contrast (manual — depends on merchant's final colors/images)
- [ ] Manual: once a merchant sets a real background image + overlay opacity, verify hero text meets 4.5:1 against the busiest part of the image using the live Theme Editor color scheme
- [ ] Manual: run each configured `color_scheme` through a contrast checker — Purelane sections inherit Dawn's scheme system, but scheme values are merchant-editable, so contrast is only as good as what the merchant picks

## Known limitation
- None outstanding for the reviews marquee — see the "Pause/play" note above. The one remaining manual step is real-device screen reader testing (VoiceOver/NVDA) since automated linting can't verify the actual announced experience.
