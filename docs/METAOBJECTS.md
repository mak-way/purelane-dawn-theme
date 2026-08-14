# Metaobject Setup Guide

Three metaobject definitions power the Combos, Bundle Categories, and
Reviews sections. Create these once per store under **Settings → Custom
data → Metaobjects → Add definition**. Machine-readable copies of these
specs live in `docs/metaobject-definitions/*.json`.

---

## 1. `purelane_combo` — Combo

| Field (key)          | Type                       | Required | Notes |
|-----------------------|----------------------------|----------|-------|
| `title`                | Single line text           | Yes      | e.g. "The Kitchen Starter" |
| `description`          | Multi-line text            | No       | Short blurb |
| `products`              | List of Products           | Yes (1–5)| Rendered as the product stack |
| `price`                 | Money                       | Yes      | Combo bundle price |
| `compare_at_price`      | Money                       | No       | Struck-through original total |
| `savings_label`         | Single line text           | No       | e.g. "Save 30%" |
| `badge`                 | Single line text           | No       | e.g. "Bestseller" — shown as a flag |
| `fine_print`            | Single line text           | No       | e.g. "Ships in 24 hours" |
| `link`                  | URL                         | No       | Where the "Shop bundle" button goes |

Used by: `sections/purelane-combos.liquid` → `combo` block.

---

## 2. `purelane_bundle_category` — Bundle category

| Field (key)  | Type            | Required | Notes |
|---------------|------------------|----------|-------|
| `title`         | Single line text | Yes      | e.g. "Kitchen" |
| `description`   | Single line text | No       | e.g. "6 products" |
| `image`          | File reference    | Yes      | Category tile photo |
| `link`           | URL               | No       | Links to a collection |

Used by: `sections/purelane-bundles.liquid` → `category` block.

---

## 3. `purelane_review` — Review

| Field (key)  | Type              | Required | Notes |
|---------------|-------------------|----------|-------|
| `author`        | Single line text  | Yes      | Reviewer name |
| `context`       | Single line text  | No       | e.g. "Verified buyer, Mumbai" |
| `rating`         | Decimal number     | Yes      | 1–5, supports half stars |
| `title`          | Single line text  | No       | Review headline |
| `quote`          | Multi-line text   | Yes      | The review body |
| `product`        | Product reference  | No       | Optional link back to the reviewed product |

Used by: `sections/purelane-reviews.liquid` → `review` block.

---

## Why metaobjects instead of block settings here

All three are naturally **structured, repeated records** that a merchant
will realistically want to reuse — a combo referenced from a landing page,
a review reused on a product page once a "Reviews" section variant exists
there. Metaobjects give a single source of truth per entry instead of
copy-pasted content across sections/pages.

Contrast this with `sections/purelane-bundles.liquid`'s **pricing tiers**
and **benefit icons**, which stay as plain block settings — see
`README.md` → "Two different editable content patterns" for that
reasoning.

## Adding entries

**Content → Metaobjects → [definition] → Add entry.** Once entries exist,
open the Theme Editor, click into the relevant block (Combo / Bundle
category / Review), and pick the entry from the block's settings panel —
Shopify renders this as a searchable reference picker automatically because
the block setting type is `metaobject`.
