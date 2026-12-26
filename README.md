# Harden Systems — hardensystems.com

GitHub Pages site for Harden Systems. The homepage is a mobile-first Amazon product hub. Guides live in `_content/`. Amber Harden’s pages stay under `/amber-harden/`.

## Add a new Amazon product

1. If you have a product photo, drop it in `assets/products/`.
2. Open `_data/products.yml`.
3. Copy an existing block and fill in:
   - `title` — short name for the card
   - `subtitle` — one line of context
   - `link` — the exact affiliate URL (`amzn.to`, `a.co`, or `amazon.com`)
   - `image` — `/assets/products/your-file.jpg` (leave blank for a text card)
   - `image_fit` — `contain` for product shots, `cover` for photos
   - `group` — `featured` for the top grid, `parts` for RO System & DIY Parts
   - `keywords` — extra search terms for the live product search
   - `guide` — optional related write-up path
   - `order` — lower numbers show first
4. Commit. The homepage, `/lucas-harden/`, and `/lucas-harden/shop/` all read this file.

The Amazon Storefront URL lives in `_data/storefront.yml`.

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
