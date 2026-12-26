# Colton Labs website

Static company website for Colton Labs LLC (coltonlabs.com). Plain HTML and CSS, no build step, hosted free on GitHub Pages from the `main` branch root.

## Files

| File | What it is |
|---|---|
| `index.html` | Homepage: intro, apps (MorePerCart, Variant Lister), about, contact, footer |
| `variant-lister.html` | Product preview, color filter demo and merchant questions. Update both pages at launch. |
| `styles.css` | All styling |
| `favicon.svg` | Simple "CL" icon (placeholder until a real logo exists) |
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
2. Real logo (favicon is a placeholder).
3. Privacy Policy and Terms pages: not added. MorePerCart has its own on morepercart.com. Variant Lister will need them before its App Store listing.
4. App Store links once the apps are listed.
5. "LLC" in the footer and About text: Colton Labs LLC formation was filed Dec 24 2026, approval expected around Dec 29 2026.

## Log

- 2026-12-24: repo created, first version of the one-page site published on GitHub Pages.

## Brand guidelines

[Markdown](docs/brand/Colton-Labs-Brand-Guidelines.md) · [Visual guide (PDF)](docs/brand/Colton-Labs-Brand-Guidelines.pdf)

Use the version 2 master guide for all three brands. Keep [brand.css](brand.css) in sync with the MorePerCart website.
