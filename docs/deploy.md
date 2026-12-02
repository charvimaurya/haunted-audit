# Haunted Audit — Deployment Runbook

Haunted Audit runs as two parts: the dashboard on **Vercel** and the API on **Render**. Both are configured in this repo.

## 1. Architecture Overview

- **Dashboard (`dashboard/`):** Static React + Vite + HeroUI SPA hosted on **Vercel** (`Root Directory: dashboard`, rewrite rule in `dashboard/vercel.json`).
- **API (`agent/api/main.py` + `backend/` + `night_watch/`):** Containerized FastAPI + Playwright Chromium service on **Render** (`Dockerfile`, `render.yaml`, `HAUNTED_AUDIT_CONTAINER=1`, `HAUNTED_AUDIT_DB=/tmp/runs.db`).
- **Run history:** Container storage resets `/tmp/runs.db` on every redeploy; only the recorded runs in `docs/evidence-seed.json` are restored on startup (`RunStore.load_seed`).
- **Two settings must match each other:**
  - Vercel environment variable `VITE_API_URL` -> your backend origin (no trailing `/`), set before building or redeploying Vercel.
  - Backend environment variable `CORS_ALLOWED_ORIGINS` -> exact comma-separated dashboard origin(s), e.g. `https://haunted-audit.vercel.app` (never `*`).

## 2. Render + Vercel Deployment

1. **Backend (Render Docker service from repo root `.`):**
   - Uses `Dockerfile` / `render.yaml`, health check `/ping`, dynamic `--port ${PORT:-8000}`.
   - Env vars: `HAUNTED_AUDIT_DB=/tmp/runs.db`, `LLM_ENABLED=false`, `CORS_ALLOWED_ORIGINS=https://<your-vercel-domain>`.
   - Optional AI mode: set `GROQ_API_KEY` in Render (never in the repo) and `LLM_ENABLED=true`. Leave it off for the public demo.
   - Free plan: the service sleeps when idle, so the first request after a quiet period can take a while.
2. **Frontend (Vercel `Root Directory: dashboard`):**
   - Env var: `VITE_API_URL=https://<your-backend-domain>`.
   - Trigger **Redeploy** so Vite embeds `VITE_API_URL`.

## 3. Optional: Check the Container Locally

Needs Docker Desktop.

```bash
docker build -t haunted-audit-api .
bash scripts/smoke_container.sh haunted-audit-api
```

## 4. Verification Checklist

1. `GET <API_URL>/ping` returns `200 {"status":"ok"}`.
2. `GET <API_URL>/openapi.json` includes `/runs`, `/voice-runs`, `/scan`, `/sandbox/{scenario_id}`, `/night-watch/history`.
3. A private browser window opens `<VERCEL_URL>`, reloads deep links without 404, and sends `POST /runs` and `POST /scan` to `<API_URL>` with a matching `access-control-allow-origin`.
4. Rapid `POST /runs` bursts return `429` with `Retry-After`.
