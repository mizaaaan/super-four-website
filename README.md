# Super Four for Trading and Services: website

A static site with 7 pages, hosted on Cloudflare Pages. Live at https://super-four-website.pages.dev.

Every push to `main` on GitHub goes live by itself in about a minute.

## Pages

| Address | File | What is on it |
|---|---|---|
| `/` | `index.html` | Home: a short look at every section, with links to the full pages |
| `/services` | `services.html` | The six services, each with its typical prices and a WhatsApp booking button |
| `/offers` | `offers.html` | All offers |
| `/prices` | `prices.html` | The full price list, with group tabs |
| `/workshop` | `workshop.html` | Photo gallery, opens full screen |
| `/parts` | `parts.html` | Spare parts and the "ask for a part" WhatsApp form |
| `/visit` | `visit.html` | Opening hours, phone numbers and the location button |

Links straight to one service or price group also work, for example `/services#ac` or `/prices#brk`.

## Files

| File | What it is |
|---|---|
| `js/data.js` | **Prices, offers, services, gallery photos and the map link.** Most edits happen here. |
| `js/lang.js` | All page text, in English (`en`) and Arabic (`ar`), plus the browser-tab titles |
| `js/site.js` | How the site works (menus, language switch, sliders). Rarely needs changes. |
| `css/site.css` | The design |
| `_build/` | The page builder: the shared header, menu and footer, plus one body file per page |
| `img/` | Photos (`name.webp` full size, `name-s.webp` small), logo, icons, link-preview image |
| `404.html` | The "page not found" page |
| `robots.txt`, `sitemap.xml` | For Google |
| `site.webmanifest` | Phone home-screen icon settings |
| `_headers`, `_redirects` | Cloudflare settings: caching, security, hiding this README and `_build` |

## Common edits

### In `js/data.js`

Changes here show on every page at once. Run `python _build/build.py` afterwards (see below) so visitors' browsers pick up the new file straight away instead of within a day.

- **`MAP_LAT` / `MAP_LNG`**: the shop's pin. The map on the Offers and Visit pages and the "Get directions" button are built from these, so run `python _build/build.py` after changing them.
- **`MAP_URL`**: the shop's Google Maps share link, used by every "Open in Google Maps" button.
- **`OFFERS`**: the offers. The first offer with `hot: true` is also the "Offer of the month" on the home page. Each offer has:
  - `was`: the normal price
  - `now`: the offer price (`0` shows "FREE")
  - `img`: a photo name from `img/`
  - English (`en`) and Arabic (`ar`) text

  To remove an offer, delete its block. **The current offers are demo content.**
- **`PRICES`**: the price list. Each line is `[group, English name, Arabic name, price]`. The groups are `svc` (service), `brk` (brakes and suspension), `ele` (electrical), `eng` (engine, A/C and diagnostics) and `tyr` (tyres).
- **`SERVICES`**: the six services. `prices` lists which price-list lines (by English name) show under each service.
- **`GALLERY`**: the workshop photos, in order. The first 5 also show on the home page.

### In `js/lang.js`

Any wording on the site. Find the English text, change it, and change the Arabic line with the same name in the `ar` block. Then run the builder, as above.

### Header, menu, footer, page layout (run the builder)

These are shared by all 7 pages, so they live in `_build/`:

- `_build/build.py`: the head (titles, Google descriptions), header, menu, footer and the "Ready when you are" band
- `_build/pages/*.html`: the middle part of each page

After editing them, rebuild the pages:

```
python _build/build.py
```

Then commit the changed `.html` files together with your edit. The builder also refreshes the `?v=` numbers on the CSS and JS links, so visitors get the new files straight away; run it after editing `js/` or `css/` too.

### Phone numbers

`6003 8642`, `7763 0749` and the WhatsApp number `97460038642` appear in `_build/build.py`, `_build/pages/index.html` and `js/data.js`. Use find-and-replace in those files, then rebuild.

## Preview on your computer

```
python _build/serve.py
```

Then open http://localhost:8765. This preview opens `/prices` the same way Cloudflare does; a plain file server would not.

## When the client buys a domain

1. In Cloudflare, open the `super-four-website` Pages project, then **Custom domains**, then **Set up a domain**.
2. Replace `https://super-four-website.pages.dev` with the new address in:
   - `_build/build.py` (the `BASE` line), then rebuild
   - `robots.txt`
   - `sitemap.xml`
3. Push to GitHub.
4. Add the domain to Google Search Console and submit `sitemap.xml`.

## Cloudflare Pages settings

No framework and no build command. The output directory is `/`. The `.html` pages are committed already built, so Cloudflare only serves files.

## Social-media offer cards

The offer pictures for Facebook, Instagram, TikTok and WhatsApp are made from `OFFERS` in `js/data.js` by
`_tools/cards/make_cards.mjs` (in the client folder, outside this repo). After changing an offer, run
`node make_cards.mjs` there: it remakes every card in "Super Four Photos (Social Media)/Offer cards"
and the Offers page's link-preview picture `img/og-offers.jpg`. Change the `?v=` number for `og-offers` in
`_build/build.py` so WhatsApp picks up the new picture.
