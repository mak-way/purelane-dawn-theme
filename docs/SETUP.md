# Setup Guide

## Prerequisites
- Shopify CLI 3.x (`npm install -g @shopify/cli @shopify/theme`)
- A Shopify store (dev store, trial, or Partner sandbox is fine)
- Node.js 18+ (Shopify CLI requirement)

## 1. Install Shopify CLI and log in
```bash
shopify auth login
```

## 2. Run the theme locally
From the theme root (this folder):
```bash
shopify theme dev --store your-store.myshopify.com
```
This uploads a preview theme and gives you a local URL with hot reload for
Liquid, CSS, and JSON changes.

## 3. Create the metaobject definitions
The Best Selling Combos, Bundle Categories, and Reviews sections read from
metaobjects. These must be created once in Shopify Admin before those
sections show real content (see `docs/METAOBJECTS.md` for exact field
specs — the JSON in `docs/metaobject-definitions/` mirrors what to enter).

Admin path: **Settings → Custom data → Metaobjects → Add definition**

## 4. Add metaobject entries
Once the 3 definitions exist, add entries under **Content → Metaobjects**
in Admin (e.g. 3 combos, 4 bundle categories, 5+ reviews).

## 5. Assign content in the Theme Editor
Go to **Online Store → Themes → Customize**, open the homepage, and for
each block that says "Combo," "Bundle category," or "Review," click it and
pick the corresponding metaobject entry from the settings panel.

The Hero, Product Grid, and Bundle pricing tiers work immediately with
their shipped defaults — no metaobjects required for those.

## 6. Point the Product Grid at a real collection
Open the **Purelane: Product grid** section settings and pick a collection
in the **Collection** field. Until you do, it renders 8 placeholder cards
so the layout is always visible while building.

## 7. Push to your theme (when ready)
```bash
shopify theme push --store your-store.myshopify.com
```

See `docs/DEPLOYMENT.md` for staging → production promotion guidance.
