# Deployment Guide

## Environments
Use Shopify's built-in theme library for staging — no separate infra needed.

```bash
# Push as a new unpublished theme (staging/preview)
shopify theme push --store your-store.myshopify.com --unpublished --theme "Purelane — Staging"

# Pull latest if edited live in Theme Editor before promoting
shopify theme pull --store your-store.myshopify.com --theme <theme-id>
```

## Pre-launch checklist
1. Metaobject definitions created (`docs/METAOBJECTS.md`) and entries
   populated with real product references, prices, and copy.
2. Product Grid section's **Collection** setting points at a real,
   published collection.
3. Hero background images uploaded (desktop + mobile variants).
4. Run through `docs/QA-CHECKLIST.md`, `ACCESSIBILITY-CHECKLIST.md`, and
   `PERFORMANCE-CHECKLIST.md` against the staging theme URL.
5. Lighthouse audit (mobile, throttled) on the staged homepage — target 90+
   across Performance/Accessibility/Best Practices/SEO (see performance
   checklist for what most affects this).

## Promote to production
```bash
shopify theme publish --store your-store.myshopify.com --theme <theme-id>
```
Or promote via **Online Store → Themes → Actions → Publish** in Admin —
safer for non-CLI users since it keeps the previous live theme in the
library for instant rollback.

## Rollback
Shopify keeps the previously published theme in your theme library
automatically. If an issue appears post-launch, republish the prior theme
from **Online Store → Themes** — this is instant and requires no
deployment tooling.

## CI suggestion (not included, optional)
For an agency setting, wire `shopify theme check` into a GitHub Action on
PRs against this repo to catch Liquid/schema errors before they reach a
staging store:

```yaml
- uses: shopify/actions/theme-check@v1
```
