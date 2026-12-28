# Rathtala Physiotherapy: website

Static website for **Rathtala Physiotherapy & Rehabilitation Centre**, Barasat (Sugata Adhikary, B.P.T.).
Built with [Astro](https://astro.build) and deployed to GitHub Pages at
`https://pratim-easyq2c.github.io/SugataPhysio/`.

## Develop
```bash
npm install
npm run dev       # http://localhost:4321/SugataPhysio/
npm run build     # outputs dist/
npm run preview   # serve the built site
```

## Where things are
| Path | What |
|---|---|
| `src/data/site.ts` | Clinic facts: name, address, phone, WhatsApp, Google rating. **Change contact details here only.** |
| `src/data/conditions.ts` | Condition pages: text, treatments, red flags, grouped by body region |
| `src/data/videos.json` | The YouTube catalogue (generated from the channel; each video is tagged with condition and language) |
| `src/assets/photos/` | Photos (optimised to WebP at build) |
| `src/pages/` | Home, conditions (+ one page per condition), videos, about, contact, privacy, 404 |
| `src/components/` | Header, footer, mobile action bar, lightweight YouTube card |
| `.github/workflows/deploy.yml` | Builds and deploys to GitHub Pages on every push to `main` |

## Moving to a custom domain (Phase 1.1)
In `astro.config.mjs`, set `site` to the new domain and `base` to `'/'`. Add `public/CNAME` containing the domain, then set the domain under repo **Settings → Pages**.

## First-time GitHub Pages setup
Repo **Settings → Pages → Source: GitHub Actions**.
