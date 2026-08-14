# AI Workflow Notes

Transparency doc: what an AI agent (Claude) did in this submission, what
decisions it made independently, what risks remain, and what a human
should verify before this ships to a real client. Written in the spirit of
the assignment's request for "AI workflow notes," not as boilerplate.

## What was delegated to AI (all of it)
This entire submission — architecture, all 5 sections, shared CSS/JS,
metaobject definition specs, and documentation — was produced by an AI
agent working from the take-home brief and the provided prototype HTML,
with no human writing or editing Liquid/CSS/JS directly.

## Decisions the AI made independently

1. **Started from a real clone of `Shopify/dawn`** rather than writing a
   theme from memory. This was chosen specifically so "Dawn conventions"
   would be verifiably real (matching actual schema patterns, translation
   keys, and CSS variable names) rather than a plausible approximation.

2. **Reused Dawn's `card-product` snippet** for the Product Grid instead of
   writing a new product card. Judged that duplicating Dawn's
   pricing/variant/rating logic would be worse engineering than depending
   on it, despite it being marginally less "self-contained."

3. **Chose which content becomes a metaobject vs. a plain block setting**
   (combos/categories/reviews = metaobjects; hero badges/bundle
   benefits/pricing tiers = direct settings) based on whether the content
   is naturally reusable outside the homepage. This is a judgment call —
   documented explicitly in the README and reviewer notes — and is the
   single most "opinionated" architectural decision in the submission.

4. **Ran Shopify's actual `theme-check` linter** against the output rather
   than only asserting correctness. This caught 3 real bugs (a schema name
   length violation, a parser-blocking script pattern across all 5
   sections, and an invalid Liquid filter chain), which were then fixed.
   This is disclosed because it materially changes how much trust to place
   in the "production ready" claim: it's backed by a real automated check,
   not just generated-and-hoped.

5. **Added a marquee pause/play button** partway through the accessibility
   pass, after reasoning that hover/focus-only pausing doesn't satisfy
   WCAG 2.2.2 for keyboard/screen-reader users tabbing linearly. This
   wasn't in the original build — it was caught during self-review and
   fixed, which is disclosed here rather than presented as if it were
   right the first time.

## What was NOT done (explicit gaps)

- **No live Shopify store was used.** This sandbox has no ability to
  `shopify theme dev` against a real store (no such store exists here,
  and even if one did, this environment isn't set up for interactive
  browser testing). Every claim about how a section *behaves in the Theme
  Editor* is based on correct schema construction and Dawn convention
  knowledge, not an observed screenshot or click-through.
- **No Lighthouse run.** Same reason — Lighthouse needs a deployed URL.
  Performance claims in `PERFORMANCE-CHECKLIST.md` are architectural
  (image sizing, lazy loading, minimal JS) rather than measured.
- **No cross-browser or real-device testing.** CSS was written against
  known Safari/Chrome/Firefox support for `backdrop-filter`,
  `scroll-snap-type`, and `IntersectionObserver`, with a `@supports`
  fallback for `backdrop-filter`, but this hasn't been visually confirmed
  in each browser.
- **No screen reader testing** (VoiceOver/NVDA/JAWS). ARIA usage follows
  documented patterns (carousel role, aria-hidden clones, aria-pressed
  toggle) but hasn't been listened to.
- **Metaobject content is placeholder/absent.** The theme ships schema
  and block wiring for 3 metaobject types but no real store has these
  definitions created, so a fresh install of this theme will show empty
  states for Combos and Reviews, and the Bundles category grid, until a
  human creates the definitions (`METAOBJECTS.md`) and adds entries.

## Risks a human reviewer should specifically check

1. **Verify the metaobject `metaobject_type` handles** (`purelane_combo`,
   `purelane_bundle_category`, `purelane_review`) exactly match what gets
   created in Admin — a typo here silently breaks the block's reference
   picker with no error at theme-check time (metaobject *content* isn't
   something a static linter can validate).
2. **Confirm color contrast** once real brand colors are set — the code
   inherits Dawn's `color_scheme` system faithfully, but contrast is a
   product of merchant-chosen colors, which AI cannot pre-verify.
3. **Spot-check real product/category images** at their actual rendered
   sizes in DevTools once merchant content exists — `sizes`/`widths`
   attributes are correct in the markup, but very large source uploads
   still cost bandwidth per breakpoint.
4. **Click through every section's schema once in a live Theme Editor**
   before calling this "done" — theme-check validates JSON schema shape
   and Liquid syntax, but can't simulate the actual editor UI rendering
   every setting type correctly.
