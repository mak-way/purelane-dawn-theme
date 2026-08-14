# Submission Checklist

## Deliverables present
- [x] Folder structure — full Dawn theme with `sections/`, `snippets/`,
      `assets/`, `templates/`, `config/`, `locales/`, `layout/`
- [x] All code files — 5 sections, 1 shared snippet, 6 CSS files, 1 JS file
- [x] Shopify setup steps — `docs/SETUP.md`
- [x] Metaobject definitions — `docs/METAOBJECTS.md` +
      `docs/metaobject-definitions/*.json` (3 types)
- [x] Metafield guidance — `docs/METAFIELDS.md`
- [x] QA checklist — `docs/QA-CHECKLIST.md`
- [x] Performance checklist — `docs/PERFORMANCE-CHECKLIST.md`
- [x] Accessibility checklist — `docs/ACCESSIBILITY-CHECKLIST.md`
- [x] Reviewer notes — `docs/REVIEWER-NOTES.md`
- [x] AI workflow notes — `docs/AI-WORKFLOW-NOTES.md`
- [x] Deployment guide — `docs/DEPLOYMENT.md`
- [x] Submission checklist — this file

## Required sections (all 5)
- [x] Hero — `sections/purelane-hero.liquid`
- [x] Product Grid — `sections/purelane-product-grid.liquid`
- [x] Best Selling Combos — `sections/purelane-combos.liquid`
- [x] Bundles — `sections/purelane-bundles.liquid`
- [x] Reviews — `sections/purelane-reviews.liquid`

## Cross-cutting requirements
- [x] Merchant editable — every section is fully driven by theme
      settings/blocks/metaobjects, verified by manual read-through of each
      schema (no hardcoded copy, prices, or image URLs found)
- [x] Responsive — mobile-first CSS with explicit breakpoints per section
- [x] Accessible — see `ACCESSIBILITY-CHECKLIST.md`; includes a
      real fix (marquee pause/play button) made during self-review
- [x] Fast — minimal shared JS (~3KB), lazy-loaded images, no
      unnecessary libraries; see `PERFORMANCE-CHECKLIST.md` for what's
      architecturally verified vs. what needs a live Lighthouse run
- [x] Maintainable — consistent `purelane-*` naming, one shared token/JS
      file instead of 5 duplicated ones, documented decisions in README
- [x] Reusable — metaobjects for content with reuse value (combos,
      categories, reviews); shared snippet (`icon-purelane`) and shared
      CSS/JS across all 5 sections
- [x] No hardcoded content — confirmed via source read-through of all 5
      `.liquid` files; only structural CSS classes and ARIA strings are
      literal, all copy/data comes from settings or metaobject fields

## Automated verification actually run (not just claimed)
- [x] `@shopify/theme-check-node` (official Shopify linter) — **0 errors,
      0 warnings** on all new files as of the final pass in this session
- [x] `templates/index.json` — validated as parseable JSON
- [x] All 5 section `{% schema %}` blocks — validated as parseable JSON
- [x] Liquid tag balance (`if`/`endif`, `for`/`endfor`, etc.) — checked
      programmatically across all 5 sections

## Explicitly NOT verified (see AI-WORKFLOW-NOTES.md for why)
- [ ] Live Theme Editor click-through
- [ ] Lighthouse score
- [ ] Cross-browser/real-device visual QA
- [ ] Screen reader listening test
- [ ] Real metaobject content populated in an actual store

## Final packaging
- [x] Entire theme zipped as `purelane-dawn-theme.zip` for download
