# Metafields & Dynamic Sources Guide

The 5 Purelane sections primarily use **theme settings, blocks, and
metaobjects** rather than custom product/collection metafields, because
none of the required sections need per-product structured data beyond what
Shopify's native product object already exposes (price, images, title,
vendor). This keeps the setup surface small and avoids metafields that
would sit unused.

That said, two integration points are explicitly metafield/dynamic-source
aware, and here's how to wire them up:

## 1. Product ratings (Product Grid section)

`sections/purelane-product-grid.liquid` renders ratings through Dawn's own
`snippets/card-product.liquid`, which reads the standard
`reviews.rating` product metafield namespace — the one written by Shopify's
Product Reviews app and most third-party review apps (Judge.me, Loox, etc.).

**Setup:** install a review app that writes to `reviews.rating` /
`reviews.rating_count`, or manually create a **Product metafield**:
- Namespace/key: `reviews.rating`
- Type: Rating

Once populated, ratings appear automatically — the section setting
**Show product rating** just toggles whether Dawn's card renders that
metafield if present; no Liquid changes needed.

## 2. Extending with real per-product metafields (optional, forward-looking)

If a future homepage iteration needs product-specific structured content
(e.g. "Key ingredients" or "Best for" tags on the product grid cards), the
recommended pattern — consistent with how this repo already treats
Combos/Reviews/Categories — is:

1. Create the metafield definition in **Settings → Custom data → Products**.
2. Reference it via **Dynamic Source** directly in the Theme Editor wherever
   a rich text/text field is exposed, or read it in Liquid as
   `product.metafields.namespace.key.value`.

No code changes are required in `purelane-product-grid.liquid` to support
this later — `card-product.liquid` (Dawn core) already exposes hooks for
additional badges via its own block system if this becomes a real
requirement.

## Why this repo doesn't force metafields where metaobjects fit better

Metafields attach structured data *to an existing resource* (a product,
collection, page). Metaobjects create *new, standalone structured records*.
Combos, bundle categories, and reviews aren't attributes of a single
product — they're their own entities that reference products — so
metaobjects are the correct primitive, not metafields. This is documented
explicitly because "use metafields AND metaobjects" in the brief could be
misread as "use both everywhere"; using each where it's structurally
correct is the stronger engineering answer.
