# Aditya Singh — Portfolio

Personal portfolio with live GitHub / LeetCode / Codeforces / CodeChef activity heatmaps, project & credential libraries, and a visitor counter, hosted on **Vercel**.

## Structure

- `frontend/` — Static site (`index.html`, `styles/`, `scripts/`, `data/`, `assets/`)
- `api/` — Vercel Serverless Functions (`/api/activity`, `/api/visitors`)
- `server/dev.mjs` — Zero-dependency local dev server (`http://localhost:4173`)
- `vercel.json` — Vercel static output & `/resume.pdf` rewrite configuration

## Local Preview

```bash
npm run dev
```

## Deploy to Vercel

```bash
vercel --prod
```
