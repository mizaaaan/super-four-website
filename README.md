# Super Four for Trading and Services: website

A static one-page site (HTML, CSS and JS, no build step), hosted on Cloudflare Pages. Live at https://super-four-website.pages.dev.

Every push to `main` on GitHub goes live by itself in about a minute.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: design, text in English and Arabic, and all lists |
| `img/` | Photos (`name.webp` full size, `name-s.webp` small), logo, icons, link-preview image |
| `404.html` | The "page not found" page |
| `robots.txt`, `sitemap.xml` | For Google |
| `site.webmanifest` | Phone home-screen icon settings |
| `_headers`, `_redirects` | Cloudflare settings: caching, security, hiding this README |

## Common edits (all in `index.html`, near the top of the script)

Search the file for these names:

- **`MAP_URL`**: the shop's Google Maps link. While it is empty, the "Find us" button asks for the location on WhatsApp instead.
- **`OFFERS`**: the offers section. Each offer has:
  - `was`: the normal price
  - `now`: the offer price (`0` shows "FREE")
  - `hot: true`: highlights the card
  - `img`: a photo name from `img/`
  - English (`en`) and Arabic (`ar`) text

  To remove an offer, delete its block. **The current offers are demo content.**
- **`PRICES`**: the price list. Each line is `[group, English name, Arabic name, price]`. The groups are `svc` (service), `brk` (brakes and suspension), `ele` (electrical), `eng` (engine, A/C and diagnostics) and `tyr` (tyres).
- **`SERVICES`**: the six services in the "What we fix" section.
- **`GALLERY`**: the workshop photos, in order.
- **`T`**: all other page text, in an `en` block and an `ar` block.

The phone numbers (`6003 8642`, `7763 0749`) and the WhatsApp number (`97460038642`) appear in several places. Use find-and-replace to change them.

## When the client buys a domain

1. In Cloudflare, open the `super-four-website` Pages project, then **Custom domains**, then **Set up a domain**.
2. Replace `https://super-four-website.pages.dev` with the new address in:
   - `index.html` (the canonical link, the `og:` preview tags and the business details in the `ld+json` block)
   - `robots.txt`
   - `sitemap.xml`
3. Push to GitHub.
4. Add the domain to Google Search Console and submit `sitemap.xml`.

## Cloudflare Pages settings

No framework and no build command. The output directory is `/`.
