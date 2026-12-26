# Synex

Synex is a multi-page marketing website for a healthcare staffing and consultancy firm connecting hospitals and clinics with qualified medical professionals.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home — hero, services overview, partner hospitals, testimonials |
| `about.html` | Company story, mission, vision and values |
| `services.html` | Service lines and engagement models |
| `specialities.html` | Medical specialities covered |
| `network.html` | Partner hospital network |
| `process.html` | How the placement process works |
| `stories.html` | Success stories and testimonials |
| `faq.html` | Frequently asked questions |
| `contact.html` | Contact form and office details |

## Structure

- `assets/css/style.css` — shared stylesheet (design system, layout, responsive rules)
- `assets/js/main.js` — shared JavaScript (navigation, sliders, form handling)
- `images/*.svg` — site imagery as **SVG wrappers** (see below)

## About the images (SVG wrappers)

The upload channel used to publish this repository only accepts UTF-8 text, so the
original WebP binaries could not be committed directly. Each `images/*.svg` file is a
tiny SVG wrapper that embeds the **original WebP bytes, unchanged, as a base64 data
URI** inside an `<image>` element:

```xml
<svg xmlns="http://www.w3.org/2000/svg" width="W" height="H" viewBox="0 0 W H">
  <image width="W" height="H" preserveAspectRatio="xMidYMid meet"
         href="data:image/webp;base64,...."/>
</svg>
```

Browsers render these wrappers pixel-identically to the original images, so the site
works as-is with no extra steps.

### Restoring the original WebP files

If you want the real `*.webp` binaries back (for example to serve them directly or
re-balance the repository), clone the repo and run:

```bash
git clone https://github.com/Click2Maliks/synex.git && cd synex
python3 - <<'PY'
import base64, pathlib, re
out = pathlib.Path("images_webp"); out.mkdir(exist_ok=True)
for svg in sorted(pathlib.Path("images").glob("*.svg")):
    m = re.search(r'base64,([A-Za-z0-9+/=\s]+)', svg.read_text(encoding="utf-8"))
    data = base64.b64decode("".join(m.group(1).split()))
    (out / (svg.stem + ".webp")).write_bytes(data)
    print(f"{svg.stem}.webp  {len(data)} bytes")
PY
```

Then update the references (`images/foo.svg` → `images_webp/foo.webp`) and the
`<link rel="icon" type="image/svg+xml">` tag if you prefer the binary favicon.

## Running locally

No build step is required. Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
