# Harden Systems — hardensystems.com

GitHub Pages site for Harden Systems. The homepage is a mobile-first Amazon product hub. Guides live in `_content/`. Amber Harden’s pages stay under `/amber-harden/`.

## Highlighted products

Homepage, `/lucas-harden/`, and `/lucas-harden/shop/` all read `_data/products.yml`.

1. If you have a product photo, drop it in `assets/products/`.
2. Open `_data/products.yml`.
3. Copy an existing block and fill in:
   - `title` — short name for the card
   - `subtitle` — one line of context
   - `link` — keep existing `amzn.to` / `a.co` URLs as issued. New items use `https://www.amazon.com/dp/<ASIN>?tag=lucaszh-20`
   - `image` — `/assets/products/your-file.jpg`
   - `image_fit` — `contain` for product shots, `cover` for photos
   - `group` — `featured` for the high-click highlighted grid (keep a multiple of 4), `parts` for RO System & DIY Parts
   - `keywords` — extra search terms for the live product search
   - `guide` — optional related write-up path
   - `order` — lower numbers show first
4. Commit. The three shop surfaces all update from that one file.

The Amazon Storefront URL lives in `_data/storefront.yml`.

## Full catalog

The catalog lives in `assets/data/catalog.json`. Dead Amazon ASINs whose product pages no longer exist are omitted. Each remaining item stores a product photo in `image`: a local studio shot for highlighted gear, or a verified `https://m.media-amazon.com/images/I/...` URL. Sort order is stored as unique positions in `rank_top`, `rank_repeat`, and `rank_recent`. The shop pages load the catalog in the browser as the same 4-up / 2-up studio cards as the highlighted grid, with live search, category pills, Repeat Buys, Top Picks / Most Re-bought / Newest sorting, and Show more. Every catalog URL includes `tag=lucaszh-20`.

## Turn on per-product click analytics

Cloudflare Web Analytics stays on by default. To also count outbound product taps, uncomment `goatcounter_code`, `plausible_domain`, or `ga4_id` in `_config.yml` and paste your ID.
The site then loads that tracker and records each product/affiliate click automatically. No template edits required.

## Publishing new content

See `CONTENT-TEMPLATE.md`. Short version: save the write-up in `_content/`, commit, and the site rebuilds. New guides show up on the homepage, `/archive/`, and the matching topic page.

## Local preview

```bash
bundle exec jekyll serve
```

GitHub Pages builds from `main` with no extra plugins.
