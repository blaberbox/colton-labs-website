# Colton Labs website

Static company website for Colton Labs LLC (coltonlabs.com). Plain HTML and CSS, no build step, hosted free on GitHub Pages from the `main` branch root.

## Files

| File | What it is |
|---|---|
| `index.html` | Homepage: intro, apps (MorePerCart, Variant Lister), about, contact, footer |
| `variant-lister.html` | Product preview, color filter demo and merchant questions. Update both pages at launch. |
| `brand.css`, `studio.css`, `studio-tones.css` | Shared tokens, studio layout and final studio theme |
| `colton-labs.svg`, `colton-labs-reverse.svg`, `colton-labs-ink.svg` | Official C2 Overlap artwork for light, dark and single-color use |
| `favicon.svg` | C2 Overlap on pine for browser tabs and search |
| `robots.txt`, `sitemap.xml` | Search engine files, pointing at https://coltonlabs.com |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |
| `CNAME` | Added once coltonlabs.com DNS points at GitHub Pages |

Preview locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Content sources (don't invent claims)

- MorePerCart copy comes from the public site https://morepercart.com (repo `blaberbox/morepercart-site`). Its README says to check the private app repo's feature and listing docs before changing public feature claims.
- Variant Lister copy comes from the owner's Variant Lister development plan (Dec 22 2026). The app is in development, so the page lists only its core job and no prices.
- No App Store links yet: neither app is listed. Add `https://apps.shopify.com/...` links once they are.

## Hosting and domain

- GitHub Pages: Settings > Pages, source `main` / root.
- Domain coltonlabs.com is registered at Squarespace. DNS for GitHub Pages:
  - Apex `@`: A records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; AAAA records 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
  - `www`: CNAME `blaberbox.github.io`
  - Remove Squarespace's default records for `@` and `www` first.
- After DNS resolves: set the custom domain in Pages (this adds `CNAME`), then turn on Enforce HTTPS.

## Open items

1. Company contact email to show on the page (not given yet). The page shows MorePerCart's support email only.
2. Privacy Policy and Terms pages: not added. MorePerCart has its own on morepercart.com. Variant Lister will need them before its App Store listing.
3. App Store links once the apps are listed.

## Log

- 2026-12-24: repo created, first version of the one-page site published on GitHub Pages.

## Brand guidelines

[Markdown](docs/brand/Colton-Labs-Brand-Guidelines.md) · [Visual guide (PDF)](docs/brand/Colton-Labs-Brand-Guidelines.pdf)

Use Colton Labs™ in headers and Colton Labs LLC in legal footers. Follow the v3.1 studio guide and [repository instructions](AGENTS.md). The product sites share Inter and the foundation in [brand.css](brand.css). Keep the warm Colton Labs theme in [studio-tones.css](studio-tones.css).

Run `python tools/brand.py` from the root with Pillow, Playwright and Chromium installed to export the icons and five-page PDF from the SVG, homepage and Markdown. The exporter expects the five guide sections in order. Review every rendered page and commit the exports alongside the sources. The public website requires no build step.
