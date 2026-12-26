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
- `images/` — site imagery (logos, partner hospitals, journey visuals, favicon)

## Running locally

No build step is required. Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
