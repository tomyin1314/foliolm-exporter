# FolioLM Exporter — Product Website & Privacy Policy (`site/`)

Zero-build, zero-external-dependency static site ready for **Cloudflare Pages** or **GitHub Pages**.

## Files
- `index.html` — Bilingual (`EN` / `中文`) product landing page with live interactive Mind Map & 5-format output workbench.
- `privacy.html` — Standalone Chrome Web Store / Edge Add-ons compliant Privacy Policy (defaults to English for store reviewers; supports `?lang=zh` & instant toggle).
- `styles.css` — Self-contained styles (zero CDN fonts or third-party requests).
- `app.js` — Bilingual strings, interactive Mind Map controller, and centralized `SITE_CONFIG` store URLs.
- `favicon.svg` — Vector FolioLM mark.

## 1-Minute Deployment

### Option 1: Cloudflare Pages (Recommended — Fastest, Free HTTPS)
- **Drag & Drop**: Open Cloudflare Dashboard → *Workers & Pages* → *Create* → *Pages* → *Direct Upload* → drop the `site/` folder.
- **CLI**:
  ```bash
  npx wrangler pages deploy site --project-name foliolm-exporter
  ```
- Resulting Store URLs:
  - Homepage URL: `https://foliolm-exporter.pages.dev/`
  - Privacy Policy URL: `https://foliolm-exporter.pages.dev/privacy.html`

### Option 2: GitHub Pages
1. Push this repo to GitHub.
2. Go to *Settings* → *Pages* → *Deploy from a branch* (or copy `site/` to `docs/` and select `/docs`, or use a GitHub Action uploading `./site`).

## Updating Store Links After Approval
Edit `SITE_CONFIG` at the top of `site/app.js`:
```js
const SITE_CONFIG = {
  version: "v0.9.5",
  chromeStoreUrl: "https://chromewebstore.google.com/detail/...",
  edgeStoreUrl: "https://microsoftedge.microsoft.com/addons/detail/...",
  ...
};
```
