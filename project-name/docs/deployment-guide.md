# Deployment Guide

## Vercel frontend

Deploy the Next.js application from `project-name/frontend`:

- **Root Directory:** `project-name/frontend`
- **Framework Preset:** Next.js
- **Build Command:** `npm run build` (or Vercel's default `next build`)
- **Output Directory:** leave blank/default
- **Install Command:** leave blank/default (`npm install`)
- **Node.js:** 22.x

No `vercel.json` or frontend environment variables are currently required. The contact form in the portfolio is a front-end demonstration and does not send submissions.

Run a local production build from PowerShell:

```powershell
Set-Location project-name\frontend
npm ci
npm run build
```

## Backend

The Express backend in `project-name/backend` is a separate service. Deploy and configure it separately only if backend functionality is added to the frontend.
