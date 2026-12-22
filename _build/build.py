"""Build the Super Four pages.

The shared parts (head, header, menu, footer) live in this file, and each
page body lives in _build/pages/<name>.html. Run from anywhere:

    python website/_build/build.py

It writes index.html, services.html, ... into the website folder.
Prices, offers, services and photos are NOT here: edit js/data.js.
"""
import base64, datetime, hashlib, html, pathlib, re

AC = ' aria-current="page"'

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = 'https://superfour.pages.dev/'
FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;family=Cairo:wght@400;500;600;700&amp;display=swap'

# Shop pin from the client's Google Maps link. The link itself comes from MAP_URL in js/data.js.
_data = (ROOT / 'js/data.js').read_text(encoding='utf-8')
MAP_LAT, MAP_LNG = '25.323414', '51.47286'
MAP_LINK = re.search(r"const MAP_URL='([^']*)'", _data).group(1) or 'https://wa.me/97460038642'
MAP_LBL = 'maps' if 'wa.me' not in MAP_LINK else 'maps_ask'

# name, url path, nav key, banner photo, banner title key, banner text key, Google description
PAGES = [
    ('index', '', 'nav_home', None, None, None,
     'Super Four for Trading and Services: car mechanical and electrical repair, A/C service, computer diagnostics, tyres and spare parts in Qatar. Call 6003 8642 or 7763 0749.'),
    ('services', 'services', 'nav_services', 'lift-van2', 'svc_h', 'ph_services',
     'Car services at Super Four, Qatar: mechanical repair, auto electrical, A/C service, Launch computer diagnostics, tyres and alignment, oil and quick service.'),
    ('offers', 'offers', 'nav_offers', 'oil-wall', 'of_h', 'ph_offers',
     'Current offers at Super Four, Qatar: oil change package, A/C service, brake care and free computer diagnostics. Book on WhatsApp.'),
    ('prices', 'prices', 'nav_prices', 'parts-boxes', 'pr_h', 'ph_prices',
     'Super Four car repair prices in Qatari riyals: oil change, brakes, shock absorbers, electrical, A/C gas, diagnostics, alignment and tyres.'),
    ('workshop', 'workshop', 'nav_workshop', 'pit-bay', 'ws_h', 'ph_workshop',
     'Inside the Super Four workshop in Qatar: two-post lifts, Launch tools, injector cleaning bench, A/C recovery, parts wall and waiting room.'),
    ('parts', 'parts', 'nav_parts', 'parts-wall', 'pa_h', 'ph_parts',
     'New and used spare parts, engine oils, filters, batteries and accessories at Super Four, Qatar. Ask for a part on WhatsApp.'),
    ('visit', 'visit', 'nav_visit', 'front-day', 'vi_h', 'ph_visit',
     'Visit Super Four in Qatar: opening hours Saturday to Thursday 8 AM–1 PM and 3–10:30 PM, Friday 3–9:30 PM. Call 6003 8642 or 7763 0749.'),
]
# English text for the static HTML (JavaScript swaps in Arabic when chosen)
EN = {}
lang = (ROOT / 'js/lang.js').read_text(encoding='utf-8')
en_block = lang[lang.index('en:{'):lang.index('\n ar:{')]
for k, v in re.findall(r'(\w+):"((?:[^"\\]|\\.)*)"', en_block):
    EN[k] = html.escape(v, quote=False).replace('&lt;em&gt;', '<em>').replace('&lt;/em&gt;', '</em>')

ARR = '<svg class="arr" viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>'
WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l.9 2.2c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2.1 1.3 2.4 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2.1 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z"/></svg>'
PHONE_ICON = '<svg viewBox="0 0 24 24" fill="none"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" stroke="currentColor" stroke-width="1.5"/></svg>'
INFO_ICON = '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.4"/><path d="M8 7v4.5M8 4.6v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'

def href(name):
    return './' if name == 'index' else name

# cache-busting version from the CSS/JS contents
VER = hashlib.md5(b''.join((ROOT / f).read_bytes() for f in ['css/site.css', 'js/data.js', 'js/lang.js', 'js/site.js'])).hexdigest()[:8]

JSONLD = '''<script type="application/ld+json">
{"@context":"https://schema.org","@type":"AutoRepair","name":"Super Four for Trading and Services","alternateName":"سوبر فور للتجارة والخدمات","url":"%s","logo":"%simg/icon-512.png?v=2","telephone":["+97460038642","+97477630749"],"image":"%simg/og-image.jpg?v=4","priceRange":"QAR","address":{"@type":"PostalAddress","addressCountry":"QA"},"geo":{"@type":"GeoCoordinates","latitude":%s,"longitude":%s},"hasMap":"%s",
"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"],"opens":"08:00","closes":"13:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"],"opens":"15:00","closes":"22:30"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Friday","opens":"15:00","closes":"21:30"}]}
</script>''' % (BASE, BASE, BASE, MAP_LAT, MAP_LNG, MAP_LINK)


def head(name, path, title, desc, img):
    url = BASE + path
    preload = preload_tag('front-night', '?v=3') if name == 'index' else preload_tag(img, '?v=3' if img == 'front-day' else '')
    return f'''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#070606">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Super Four">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{BASE}img/og-image.jpg?v=4">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Super Four workshop and spare parts shop at night">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="ar_QA">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="img/logo-mark.svg">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png?v=2">
<link rel="manifest" href="site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<script>try{{if(localStorage.getItem('sf-lang')==='ar')document.documentElement.classList.add('wait')}}catch(e){{}}</script>
<link rel="stylesheet" href="css/site.css?v={VER}">
{preload}
<link rel="stylesheet" href="{FONTS}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="{FONTS}"></noscript>
{JSONLD if name in ('index', 'visit') else ''}
<noscript><style>#app{{opacity:1!important}}.rv{{opacity:1!important;transform:none!important}}.rimg>img,.rimg img{{clip-path:none!important}}</style></noscript>
</head>'''


def header(name):
    tabs = '\n'.join(
        f'    <a href="{href(n)}" data-page="{"home" if n == "index" else n}" data-i18n="{k}"{AC if n == name else ""}>{EN[k]}</a>'
        for n, _, k, *_ in PAGES)
    menu = '\n'.join(
        f'  <a class="m" href="{href(n)}"{AC if n == name else ""}><span>0{i+1}</span><b data-i18n="{k}">{EN[k]}</b></a>'
        for i, (n, _, k, *_) in enumerate(PAGES))
    return f'''<header id="hdr">
  <a href="./" class="brand" aria-label="Super Four for Trading &amp; Services, home">
    <img src="img/logo.svg?v=2" alt="" width="70" height="59">
    <span class="bname"><b>SUPER <i>FOUR</i></b><small data-i18n="tagline">Trading &amp; Services</small></span>
  </a>
  <nav class="tabs" id="tabs" aria-label="Main">
    <span class="pill"></span>
{tabs}
  </nav>
  <div class="hright">
    <button class="lang" id="langBtn" aria-label="Switch language">ع</button>
    <a class="btn btn-line hcall" href="tel:+97460038642"><span data-i18n="call">Call us</span>
      {ARR}</a>
    <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false"><i></i></button>
  </div>
</header>

<div id="menu" aria-hidden="true">
{menu}
  <div class="mfoot">
    <a class="btn btn-fill" href="tel:+97460038642" dir="ltr">6003 8642</a>
    <a class="btn btn-ghost" href="tel:+97477630749" dir="ltr">7763 0749</a>
  </div>
</div>
'''


# Big photos: phones (any screen up to 700px wide) get the 1024px "-m" copy made by
# _tools/make_medium.py, everything bigger gets the full 1536px photo.
SIZES = '(max-width: 700px) 340px, 100vw'


def photo(img, ver=''):
    """src/srcset/sizes attributes for a full-width photo."""
    if not (ROOT / f'img/{img}-m.webp').exists():
        return f'src="img/{img}.webp{ver}"'
    return f'src="img/{img}.webp{ver}" srcset="img/{img}-m.webp{ver} 1024w, img/{img}.webp{ver} 1536w" sizes="{SIZES}"'


def preload_tag(img, ver=''):
    if not (ROOT / f'img/{img}-m.webp').exists():
        return f'<link rel="preload" as="image" href="img/{img}.webp{ver}" fetchpriority="high">'
    return (f'<link rel="preload" as="image" href="img/{img}.webp{ver}" '
            f'imagesrcset="img/{img}-m.webp{ver} 1024w, img/{img}.webp{ver} 1536w" imagesizes="{SIZES}" fetchpriority="high">')


def banner(name, img, hkey, pkey):
    pos = ' style="object-position:85% 35%"' if img == 'front-day' else ''
    ver = '?v=3' if img == 'front-day' else ''
    return f'''<section class="phero">
  <img {photo(img, ver)} alt=""{pos} fetchpriority="high">
  <div class="wrap">
    <nav class="crumbs rv" aria-label="Breadcrumb"><a href="./" data-i18n="nav_home">Home</a><i>/</i><span data-i18n="{dict((n, k) for n, _, k, *_ in PAGES)[name]}">{EN[dict((n, k) for n, _, k, *_ in PAGES)[name]]}</span></nav>
    <h1 class="rv" data-i18n-html="{hkey}">{EN[hkey]}</h1>
    <p class="lead rv" data-i18n="{pkey}">{EN[pkey]}</p>
  </div>
</section>
'''


BAND = f'''<section class="band">
  <div class="wrap">
    <div class="rv"><h2 data-i18n-html="band_h">{EN['band_h']}</h2><p data-i18n="band_p">{EN['band_p']}</p></div>
    <div class="cta rv">
      <a class="btn btn-fill" href="https://wa.me/97460038642" target="_blank" rel="noopener">{WA_ICON}<span data-i18n="cta_wa">WhatsApp us</span></a>
      <a class="btn btn-ghost" href="tel:+97460038642"><span data-i18n="call">Call us</span>{ARR}</a>
    </div>
  </div>
</section>
'''


def footer(name):
    links = '\n'.join(
        f'        <a href="{href(n)}" data-i18n="{k}"{AC if n == name else ""}>{EN[k]}</a>'
        for n, _, k, *_ in PAGES)
    return f'''<footer>
  <div class="wrap">
    <div class="fgrid">
      <div class="fbrand">
        <img class="flogo" src="img/logo.svg?v=2" alt="Super Four logo" width="110" height="93" loading="lazy">
        <div class="legal"><b data-i18n="legal">{EN['legal']}</b><span data-i18n="legal2">{EN['legal2']}</span></div>
      </div>
      <div class="fcol">
        <h4 data-i18n="pages">Pages</h4>
{links}
      </div>
      <div class="fcol">
        <h4 data-i18n="contact">Contact</h4>
        <a class="ph" href="tel:+97460038642">6003 8642</a>
        <a class="ph" href="tel:+97477630749">7763 0749</a>
        <a href="https://wa.me/97460038642" target="_blank" rel="noopener" data-i18n="cta_wa">WhatsApp us</a>
        <a class="mapbtn" href="{MAP_LINK}" target="_blank" rel="noopener"><span class="maplbl">{EN[MAP_LBL]}</span></a>
      </div>
      <div class="fcol">
        <h4 data-i18n="hours">Opening hours</h4>
        <div class="hrs"></div>
        <div class="status"><i></i><span></span></div>
      </div>
    </div>
    <div class="fbot"><span>© <span id="yr"></span> Super Four</span><span data-i18n="legal2">{EN['legal2']}</span></div>
  </div>
</footer>

<a class="wa" id="waFab" href="https://wa.me/97460038642" target="_blank" rel="noopener" aria-label="WhatsApp">
  {WA_ICON}
</a>
'''

LIGHTBOX = '''
<div id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer">
  <div class="lbimg"><img alt=""></div>
  <div class="cap"><span></span><b></b></div>
  <button class="x" aria-label="Close"><svg viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.6"/></svg></button>
  <button class="pv" aria-label="Previous"><svg viewBox="0 0 16 16" fill="none"><path d="M14 8H3M7 4L3 8l4 4" stroke="currentColor" stroke-width="1.6"/></svg></button>
  <button class="nx" aria-label="Next"><svg viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg></button>
</div>'''

# reusable blocks for page bodies: {{FACTS}}, {{VISIT}}, {{MAP}}, {{ARR}}, {{WA_ICON}}, {{INFO}}, {{PHONE}}, {{t:key}}
FACTS = '''<div class="facts">
  <div class="wrap">
    <div class="fact rv"><b data-i18n-html="f1b">{f1b}</b><span data-i18n="f1s">{f1s}</span></div>
    <div class="fact rv"><b data-i18n-html="f2b">{f2b}</b><span data-i18n="f2s">{f2s}</span></div>
    <div class="fact rv"><b data-i18n-html="f3b">{f3b}</b><span data-i18n="f3s">{f3s}</span></div>
    <div class="fact rv"><b data-i18n-html="f4b">{f4b}</b><span data-i18n="f4s">{f4s}</span></div>
  </div>
</div>'''.format(**EN)

VISIT = f'''<div class="visit">
      <div class="vc rv">
        <h3 data-i18n="hours">Opening hours</h3>
        <div class="hrs"></div>
        <div class="status" style="margin-top:auto"><i></i><span></span></div>
      </div>
      <div class="vc rv phones">
        <h3 data-i18n="callwa">Call or WhatsApp</h3>
        <div>
          <a class="ph" href="tel:+97460038642">6003 8642 {PHONE_ICON}</a>
          <a class="ph" href="tel:+97477630749">7763 0749 {PHONE_ICON}</a>
        </div>
        <a class="btn btn-line" href="https://wa.me/97460038642" target="_blank" rel="noopener"><span data-i18n="cta_wa">WhatsApp us</span>
          {ARR}</a>
      </div>
      <div class="vc photo-card rv">
        <img src="img/front-day-s.webp?v=3" alt="Super Four shop front in daylight with parking" loading="lazy">
        <div class="ov">
          <h3 data-i18n="findus">Find us</h3>
          <p data-i18n="addr">{EN['addr']}</p>
          <a class="btn btn-fill mapbtn" href="{MAP_LINK}" target="_blank" rel="noopener"><span class="maplbl">{EN[MAP_LBL]}</span>
            {ARR}</a>
        </div>
      </div>
    </div>'''

# Visit page: same cards without the shop photo card (the map sits right below them)
VISIT_NOPHOTO = VISIT[:VISIT.index('\n      <div class="vc photo-card')] + '\n    </div>'
VISIT_NOPHOTO = VISIT_NOPHOTO.replace('<div class="visit">', '<div class="visit two">', 1)
assert 'photo-card' not in VISIT_NOPHOTO

# ---- shop location map: {{MAP}} in page bodies (Visit), and MAP_SEC under the band on every offer page.
MAP_DIR = f'https://www.google.com/maps/dir/?api=1&amp;destination={MAP_LAT},{MAP_LNG}'
MAP_EMBED = f'https://www.google.com/maps?q={MAP_LAT},{MAP_LNG}&amp;z=17&amp;output=embed'
MAP = f'''<div class="mapframe rv">
  <iframe src="{MAP_EMBED}" title="Super Four on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
</div>
<div class="mapacts rv">
  <a class="btn btn-fill" href="{MAP_DIR}" target="_blank" rel="noopener"><span data-i18n="dir">{EN['dir']}</span>{ARR}</a>
  <a class="btn btn-line" href="{MAP_LINK}" target="_blank" rel="noopener"><span data-i18n="maps">{EN['maps']}</span>{ARR}</a>
</div>'''
MAP_SEC = f'''<section class="sec tight mapwrap" id="location">
  <div class="wrap">
    <div class="sh">
      <div class="rv"><h2 data-i18n-html="od_loc_h">{EN['od_loc_h']}</h2></div>
      <div class="side rv"><p data-i18n="od_loc_p">{EN['od_loc_p']}</p></div>
    </div>
    {MAP}
  </div>
</section>
'''


def fill(body):
    body = body.replace('{{FACTS}}', FACTS).replace('{{VISIT_NOPHOTO}}', VISIT_NOPHOTO).replace('{{VISIT}}', VISIT).replace('{{MAP}}', MAP).replace('{{ARR}}', ARR)
    body = body.replace('{{WA_ICON}}', WA_ICON).replace('{{INFO}}', INFO_ICON).replace('{{PHONE}}', PHONE_ICON)
    return re.sub(r'\{\{t:(\w+)\}\}', lambda m: EN[m.group(1)], body)


def write_page(name, path, nav, title, desc, img, top, body, attrs='', after=''):
    page = '\n'.join([
        head(name, path, title, desc, img),
        f'<body data-page="{"home" if nav == "index" else nav}"{attrs}>',
        '<div id="app">\n',
        header(nav),
        top,
        body,
        BAND if nav not in ('index', 'visit') else '',
        after,
        footer(nav),
        LIGHTBOX if name == 'workshop' else '',
        '</div>',
        f'<script src="js/data.js?v={VER}" defer></script>',
        f'<script src="js/lang.js?v={VER}" defer></script>',
        f'<script src="js/site.js?v={VER}" defer></script>',
        '</body>\n</html>\n'])
    (ROOT / f'{name}.html').write_text(page, encoding='utf-8')
    print('built', f'{name}.html', len(page))


for name, path, key, img, hkey, pkey, desc in PAGES:
    title = {'index': 'Super Four — Car Repair &amp; Spare Parts in Qatar'}.get(name) or \
        re.sub(r'<.*?>', '', EN[key]) + ' — Super Four Car Repair, Qatar'
    if name == 'parts':
        title = 'Spare Parts — Super Four, Qatar'
    if name == 'visit':
        title = 'Visit Us — Super Four Car Repair, Qatar'
    body = fill((ROOT / '_build/pages' / f'{name}.html').read_text(encoding='utf-8'))
    write_page(name, path, name, title, desc, img, banner(name, img, hkey, pkey) if img else '', body)


# ---- one detail page per offer in js/data.js (page:'...'), all from _build/pages/offer.html.
# The banner text below is the English fallback; site.js fills in the full page in either language.
OFFER_PAGES = []
for m in re.finditer(r"\{page:'([\w-]+)', img:'([\w-]+)'", _data):
    rest = _data[m.end():]
    OFFER_PAGES.append((m.group(1), m.group(2),
                        re.search(r"t:'([^']*)'", rest).group(1), re.search(r"intro:'([^']*)'", rest).group(1)))
offer_body = fill((ROOT / '_build/pages/offer.html').read_text(encoding='utf-8'))
for slug, img, t, intro in OFFER_PAGES:
    t_h, intro_h = html.escape(t), html.escape(intro)
    top = f'''<section class="phero">
  <img {photo(img)} alt="" fetchpriority="high">
  <div class="wrap">
    <nav class="crumbs rv" aria-label="Breadcrumb"><a href="./" data-i18n="nav_home">Home</a><i>/</i><a href="offers" data-i18n="nav_offers">Offers</a><i>/</i><span data-of="t">{t_h}</span></nav>
    <h1 class="rv" data-of="t">{t_h}</h1>
    <p class="lead rv" data-of="intro">{intro_h}</p>
  </div>
</section>
'''
    write_page(slug, slug, 'offers', f'{t_h} offer — Super Four Car Repair, Qatar', intro_h, img, top, offer_body,
               f' data-offer="{slug}"', MAP_SEC)


# ---- sitemap.xml: every page above, dated today
today = datetime.date.today().isoformat()
urls = [(path, '1.0' if not path else '0.9' if path in ('services', 'offers', 'prices') else '0.8', 'monthly')
        for _, path, *_ in PAGES] + [(slug, '0.8', 'weekly') for slug, *_ in OFFER_PAGES]
(ROOT / 'sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'  <url><loc>{BASE}{p}</loc><lastmod>{today}</lastmod><changefreq>{f}</changefreq><priority>{pr}</priority></url>\n'
              for p, pr, f in urls) + '</urlset>\n', encoding='utf-8')
print('built sitemap.xml', len(urls), 'pages')


# ---- Content-Security-Policy in _headers: the browser only runs our own files and the two
# small inline scripts in the head (allowed by their fingerprints below), so injected code can't run.
def sha(s):
    return "'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"


H = head('index', '', '', '', None)
inline = re.findall(r'<script>(.*?)</script>', H, re.S)
handlers = re.findall(r' on\w+="([^"]*)"', H)
CSP = '; '.join([
    "default-src 'self'",
    "script-src 'self' " + ' '.join(map(sha, inline)) + " 'unsafe-hashes' " + ' '.join(map(sha, handlers))
    + ' https://static.cloudflareinsights.com',
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "frame-src https://www.google.com https://maps.google.com",
    "connect-src 'self' https://cloudflareinsights.com",
    "manifest-src 'self'", "base-uri 'self'", "form-action 'self'", "object-src 'none'",
    "frame-ancestors 'self'", "upgrade-insecure-requests"])
hp = ROOT / '_headers'
hs = re.sub(r'\n  Content-Security-Policy: [^\n]*', '', hp.read_text(encoding='utf-8'))
hp.write_text(hs.replace('/*\n', f'/*\n  Content-Security-Policy: {CSP}\n', 1), encoding='utf-8')
print('updated _headers CSP')
