# Aditya Singh — Portfolio

Personal portfolio with live GitHub / LeetCode / Codeforces / CodeChef activity heatmaps, project & credential libraries, and a visitor counter backed by Cloudflare Workers + D1 (Free plan compatible).

## Structure

- `frontend/` — Static site (`index.html`, `styles/`, `scripts/`, `data/`, `assets/`)
- `server/worker.js` — Cloudflare Worker handling `/api/visitors`, `/api/activity`, and `/resume.pdf`
- `server/dev.mjs` — Zero-dependency local dev server (`http://localhost:4173`)
- `drizzle/` — D1 SQLite schema (`0000_visitors.sql`)
- `wrangler.jsonc` — Cloudflare Workers Free Static Assets + D1 configuration

## Local Preview

```bash
npm run dev
```

## Deploy to Cloudflare (Free Plan)

1. Login to Cloudflare:
   ```bash
   npx wrangler login
   ```
2. Create the D1 database (once) and add its `database_id` to `wrangler.jsonc`:
   ```bash
   npx wrangler d1 create portfolio-db
   npx wrangler d1 migrations apply portfolio-db --remote
   ```
3. Deploy:
   ```bash
   npx wrangler deploy
   ```
4. Attach custom domains in Cloudflare Dashboard (**Workers & Pages -> aditya-singh-portfolio -> Settings -> Domains & Routes**):
   - `aditsyntax.me` & `www.aditsyntax.me`
   - `aditsyntax.tech` & `www.aditsyntax.tech`
