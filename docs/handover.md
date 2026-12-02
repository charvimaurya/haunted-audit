# Haunted Audit — Project Handover

Credits: Built by **Shilpa, Emmanuel & Charvi** with **Kiro** and Claude AI.

## Live

- **Dashboard:** https://haunted-audit.vercel.app (Vercel, `dashboard/`).
- **API:** a Docker web service on Render, defined in `render.yaml` (free plan, so the first request after a quiet period can be slow).
- Deployment steps: [`docs/deploy.md`](deploy.md).

## What Is Built & Working

1. **FastAPI Guardrail Backend (`agent/api/main.py`)**
   - `POST /runs`, `GET /runs/{id}`, `GET /runs/{id}/events` (SSE keyboard journey runs).
   - `POST /voice-runs` (voice-command accessible-name simulation).
   - `POST /runs/{id}/fixes`, `POST /fixes/{id}/approve`, `POST /fixes/{id}/reject`, `POST /fixes/{id}/verify`, `POST /fixes/{id}/regression`.
   - `POST /scan` (`backend/scanner/axe_scanner.py` + `agent/api/url_guard.py` SSRF guard + 1/min rate limit).
2. **React + HeroUI Dashboard (`dashboard/`)**
   - Responsive dark Halloween interface with HeroUI `Navbar`, grouped desktop sidebar, compact tablet icon rail, mobile drawer + iOS bottom dock (hidden on Home), interactive ghost + cursor trail, Web Audio cavern drone + button click SFX, and per-page spotlight Live Tour (`InteractiveTour.tsx`).
   - Whole-euro & two-decimal test amounts (`90`, `90.5`, `90.55` -> `90.00`, `90.50`, `90.55`) across `TestDetailsForm.tsx`, `models.py`, and `fixtures/haunted_bank/index.html`.
3. **MCP Server, Power & Codespaces**
   - `backend/mcp_server.py` and `power/server/mcp_server.py` expose `scan_page` and `run_journey` (refusing external URLs).
   - `.devcontainer/devcontainer.json` supports one-click GitHub Codespaces setup.
4. **Night Watch (Kiro Crew app)** in the separate repo [haunted-audit-crew](https://github.com/charvimaurya/haunted-audit-crew).

## How to Run Locally

```bash
# Terminal 1 — API
.venv\Scripts\python -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000

# Terminal 2 — Dashboard
cd dashboard && npm run dev -- --host 127.0.0.1 --port 5173
```

## Not Done Yet

- **AI accuracy:** AI mode is off on the live site (`LLM_ENABLED=false`). It needs a Groq API key (`GROQ_API_KEY`) or AWS Bedrock access, then `python -m agent.eval.run_eval --modes llm --runs 5`. Until then, all measured results come from scripted mode.
- **Kiro Web:** issue-driven fixes for tester-reported bugs are the next step.
- **Night Watch on Windows:** Crew's agent cannot reach the app's MCP server (gateway log: `mcp_gateway=off`), so it reports "could not check". The same tool works from Kiro IDE.

## Known Issues

- **Internal test details default:** Direct API/CLI callers to `POST /runs` that omit `recipient`/`amount` fall back to `INTERNAL_DEFAULT_DETAILS` in `agent/keyboard_agent/models.py` (never displayed in the UI or pre-filled in form inputs).
- **Frozen v7 reference image:** `design/Haunted_Audit_Final_UI_v7.png` shows an illustrative name in its mockup; live code starts inputs empty.
- **Run history resets on redeploy:** the API keeps runs in `/tmp/runs.db`. Only the recorded runs in `docs/evidence-seed.json` are restored on startup.
