![Haunted Audit](docs/blog-assets/haunted-audit-blog-cover-hero.png)

# Haunted Audit

The accessibility guardrail for every web application. Discover hidden barriers, experience blocked journeys, approve fixes, verify outcomes and catch returning defects. Built with Kiro for Kiroween 2026 (Costume Contest) by Shilpa, Emmanuel & Charvi.

🌐 [Live demo](https://haunted-audit.vercel.app) · 🎬 [Demo video](https://www.youtube.com/watch?v=CvG6gP7ALtc) · 🏆 [Devpost](https://devpost.com/software/haunted-audit-pkvz5o) · 📝 [Blog: How we built it with Kiro](https://dev.to/shilpa_agarwal_d49a69d6a3/every-user-matters-hunting-the-invisible-ghosts-of-the-web-with-kiro-280g) · 🌙 [Night Watch (Kiro Crew app)](https://github.com/charvimaurya/haunted-audit-crew) · Licence: MIT

### Measured results (synthetic Haunted Bank tests)

| Check | Result |
| --- | --- |
| Planted barriers found by axe-core | 3 of 6 (the payment blocker was missed) |
| Scripted keyboard verdicts correct | 10 of 10 |
| Voice-command journey blocked before the fix / completed after | 5 of 5 / 5 of 5 |
| Scripted Exorcist fixes verified | 5 of 5 |
| Regression Guard (PASS → FAIL → PASS) | 5 of 5 |

## Judge Quick Start

### Option 1: Live Link (no setup)
1. Open https://haunted-audit.vercel.app in Chrome or Edge and click **Possess This App** (opens **Journeys** at `/app/journeys`), then open **Haunted Bank** in **Possession Mode** (`/app/journeys/possession`).
2. Leave **Fixture** on `broken`, type any made-up **Recipient** and **Amount** (e.g. `Test Ghost` and `50.00`), then press `Tab` through **Reference** toward **Send Payment** (or switch to **Voice** and click **Simulate Voice Step** / **Push to talk**).
3. Watch `Tab` skip the non-focusable `<div id="pm-send-payment">` (`TARGET_NOT_FOCUSABLE`) beside **Send Payment** and reveal **Broken Control: Send Payment** plus **Go to Fixes Page**.
4. Click **Go to Fixes Page** (opens `/app/fixes` / `/app/fixes/:runId`), then click **Propose a fix**, **Approve Fix**, **Replay both journeys** (Verify), and **Put the bug back and run both tests** (Regression Guard).
5. Switch **Fixture** back to `fixed` in **Possession Mode** and repeat the payment flow to observe `Journey clear` (`Sent EUR ...`) and run persistence in `localStorage` across **Reports** and **Fixes**.
6. Open **Scans** (`/app/scans`) to see the **6 / 3 / 3** Haunted Bank controlled experiment (`docs/controlled-experiment.md`) or scan any public `http(s)` URL with live axe-core + hidden-barrier probes.

The backend runs on a free hosting plan, so the first run after a quiet period can take up to a minute.

### Option 2: Run in GitHub Codespaces (browser, ~5 minutes)
1. Click **Code -> Codespaces -> Create codespace on main** (`.devcontainer/devcontainer.json` installs Python, Chromium, and dashboard packages).
2. Terminal 1 — API:
   ```bash
   python -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000
   ```
3. Terminal 2 — Dashboard:
   ```bash
   cd dashboard && npm run dev -- --host 0.0.0.0 --port 5173
   ```
4. Open the forwarded port `5173` and run Option 1 from step 1.

### Option 3: On Your Own Laptop with Kiro (Windows or macOS)
1. Clone: `git clone https://github.com/charvimaurya/haunted-audit.git && cd haunted-audit`
2. Create `.venv`, install `requirements.txt`, run `<venv python> -m playwright install chromium`, and copy `.env.example` -> `.env` plus `dashboard/.env.example` -> `dashboard/.env`.
3. Start the API (`<venv python> -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000`) and dashboard (`cd dashboard && npm install && npm run dev -- --host 127.0.0.1 --port 5173`).
4. Open `http://127.0.0.1:5173` and verify `http://127.0.0.1:8000/health`.

## Project Overview

Haunted Audit lets you experience accessibility barriers directly in **Possession Mode** (Manual E2E keyboard & voice sandbox) and runs backend deterministic checkers + Playwright agents against test and public targets. The keyboard agent can tab, type, and read what is focused. It cannot click. The voice agent acts only on a control's accessible name. A fixed checker, not the AI, decides whether a journey passed.

Two pages live in `fixtures/haunted_bank/index.html`:

- `?variant=broken` uses a `div.pay-btn` (`div#send-payment`) and an unlabelled Amount caption. `div.pay-btn` looks like a button but is not in the tab order, and missing `<label>` / accessible role blocks voice activation.
- `?variant=fixed` uses real `<label>` elements and a native submit `<button>`. `Enter` or voice activation on that button shows the payment confirmation.

The React dashboard (`/app/*`) records Manual E2E runs in `localStorage` (alongside FastAPI `/runs` when online), visualizes scanner vs. behavioral findings (`6 known / 3 axe-core / 3 hidden` for Haunted Bank, or live counts for scanned public URLs), and walks human-in-the-loop **Fixes** (`Find -> Fix -> Verify -> Regression`). Numbers stay `--` until measured.

## Architecture

```mermaid
flowchart TD
  subgraph Entry["Entry points"]
    D["Web dashboard"]
    K["Kiro IDE / MCP"]
    N["Night Watch (Kiro Crew)"]
  end
  D --> API
  K --> API
  N --> API
  API["FastAPI orchestration<br/>URL checks · rate limits · run state"] --> INV["Investigation<br/>axe-core · keyboard agent · voice-command agent · Ghost Hunter"]
  INV --> EX["Exorcist<br/>proposes a targeted fix"]
  EX --> GATE{"Human approval"}
  GATE -->|approved| VER["Verifier<br/>replays both journeys on a patched copy"]
  GATE -->|rejected| STOP["No change"]
  VER --> VERD["Checker verdict<br/>VERIFIED or BLOCKED"]
  VERD --> RG["Regression Guard + evidence<br/>Playwright test · SQLite run history · reports"]
  RG --> NW["Night Watch<br/>scheduled re-check"]
  NW -.->|returning barrier| INV
```

AI assists, a person approves, and a rule-based checker decides the result. Fixes are only ever applied to temporary copies.

You do not need an API key to explore this. **Scripted (0 tokens)** mode works locally with zero keys. **LLM model** mode is optional and supports **Groq** free-tier (`GROQ_API_KEY` with `qwen/qwen3.8-27b` by default when `LLM_PROVIDER=auto`) or **Amazon Bedrock** (Claude when AWS credentials are configured).

## Prerequisites

Install these before you start:

| Tool | Version | Why |
| --- | --- | --- |
| Git | any current version | clone the repository |
| Python | 3.11 or newer | the agent, the checker, and the API |
| Node.js | 22 (20 or newer also works) | the dashboard |
| npm | comes with Node.js | installs the dashboard |

Check them:

```bash
git --version
python3.11 --version
node --version
npm --version
```

On macOS, if `python3.11` is missing, install it from [python.org](https://www.python.org/downloads/) or with `brew install python@3.11`.

API keys are optional.

1. Copy the example file. It contains only placeholders, never real secrets:

   ```bash
   cp .env.example .env
   ```

2. Leave keys blank as they are if you only want the scripted / Manual E2E demo.
3. Fill them in only for LLM mode. The names the code reads are in `.env.example`:

   - **Groq free-tier (default when `GROQ_API_KEY` is set and `LLM_PROVIDER=auto`):**
     - `LLM_PROVIDER=auto` (`groq`, `bedrock`, or `auto`)
     - `GROQ_API_KEY`
     - `GROQ_MODEL_ID` (default `qwen/qwen3.8-27b`)
     - `GROQ_BASE_URL` (default `https://api.groq.com/openai/v1`)
   - **Optional Amazon Bedrock:**
     - `AWS_REGION` and `AWS_DEFAULT_REGION`
     - `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_SESSION_TOKEN` if your account uses a temporary token
     - `BEDROCK_MODEL_ID` (default `us.anthropic.claude-sonnet-4-6`)
     - `BEDROCK_TEMPERATURE` and `BEDROCK_MAX_TOKENS`
     - `BEDROCK_INPUT_USD_PER_MTOK` and `BEDROCK_OUTPUT_USD_PER_MTOK` (used only to price real token counts)
   - **Runtime & API limits:**
     - `HAUNTED_AUDIT_DB` (SQLite file, default `data/runs.db`)
     - `LLM_ENABLED` (`true` to allow `/runs` in `llm` mode, `false` to pause on public demos)

The dashboard has its own optional file, `dashboard/.env.example`. Leave `VITE_API_URL` blank on your machine. The dev server then talks to `http://127.0.0.1:8000` for you.

`.env` is listed in `.gitignore`. Do not commit it.

## Option A: Quick Start in Kiro

1. Clone the repository and open that folder in Kiro:

   ```bash
   git clone https://github.com/charvimaurya/haunted-audit.git
   cd haunted-audit
   ```

2. Open the Kiro chat and paste this prompt as one message:

```text
Set up and launch Haunted Audit from this folder. Do not invent credentials and do not commit anything. Use .venv/bin/python on macOS or Linux, and .venv\Scripts\python.exe on Windows, wherever the steps below name the venv Python.

1. Confirm Python is 3.11 or newer and Node.js is installed. If Python 3.11 is missing, stop and tell me how to install it.
2. Create a virtual environment at .venv with that Python. Install packages from requirements.txt into .venv. Then install Chromium for Playwright with the venv Python: .venv/bin/python -m playwright install chromium (Windows: .venv\Scripts\python.exe -m playwright install chromium)
3. If .env does not exist, copy .env.example to .env. Leave the placeholder values as they are. Do not open, print, or edit any real secrets. Scripted mode must work with those placeholders.
4. If dashboard/.env does not exist, copy dashboard/.env.example to dashboard/.env and leave VITE_API_URL blank.
5. In one terminal, from the repo root, start the API and leave it running:
   .venv/bin/python -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000
   (Windows: .venv\Scripts\python.exe -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000)
   The app object is create_app() in agent/api/main.py. It loads .env itself.
6. In a second terminal, start the dashboard and leave it running:
   cd dashboard && npm install && npm run dev -- --host 127.0.0.1 --port 5173
   Vite is configured in dashboard/vite.config.ts. It proxies /runs and /health to http://127.0.0.1:8000.
7. When both are up, tell the user to open http://127.0.0.1:5173 and that the API health check is http://127.0.0.1:8000/health.
8. On the landing page, click Possess This App -> open Haunted Bank in Possession Mode, keep Fixture on broken, type a made-up Recipient and Amount (e.g. 10.00), then press Tab past Reference toward Send Payment to see the keyboard barrier and Go to Fixes Page button.
```

3. Wait until the assistant says both servers are running.
4. Open [http://127.0.0.1:5173](http://127.0.0.1:5173), click **Possess This App**, and open **Haunted Bank** in **Possession Mode**. Keep **Fixture** on `broken`, type a made-up **Recipient** and **Amount** (`10.00`), and press `Tab` through **Reference** toward **Send Payment** (or switch to **Voice** and click **Simulate Voice Step**) to experience the barrier firsthand, then click **Go to Fixes Page**.

The API stays at [http://127.0.0.1:8000](http://127.0.0.1:8000). [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health) should answer when the API is up.

## Option B: Manual Terminal Setup

Run these commands from a terminal. On Windows, use `py -3.11` instead of `python3.11`, and activate with `.venv\Scripts\activate` instead of `source .venv/bin/activate`.

```bash
git clone https://github.com/charvimaurya/haunted-audit.git
cd haunted-audit
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m playwright install chromium
cp .env.example .env
cp dashboard/.env.example dashboard/.env
```

`pip install` reads `requirements.txt` (FastAPI, Uvicorn, Playwright, Strands Agents, and the test tools). The copy steps create local env files from the examples. You can leave the placeholders blank for the scripted demo.

Start the API and leave that terminal open. This is the entry point `agent/api/main.py`:

```bash
python -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000
```

Open a second terminal, from the same repository folder:

```bash
source .venv/bin/activate
cd dashboard
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

Then open:

- Dashboard: [http://127.0.0.1:5173](http://127.0.0.1:5173)
- API health: [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health)

On the dashboard, click **Possess This App** -> open **Haunted Bank** in **Possession Mode** (`/app/journeys/possession`). Leave **Fixture** on `broken`, type a made-up **Recipient** and **Amount** (`10.00`), and press `Tab` through **Reference** toward **Send Payment** (nothing pre-fills for you). `Tab` skips the non-focusable `div` button and reveals **Broken Control: Send Payment** plus **Go to Fixes Page**. Switch **Fixture** to `fixed` and repeat to complete the payment cleanly.

Stop either server with Ctrl+C in its terminal.

### Windows: restart both servers from PowerShell

If the servers were started in the background or in another window, stop whatever holds ports 8000 and 5173, then start them again from the repository folder:

```powershell
# Stop anything listening on the API (8000) and dashboard (5173) ports
Get-NetTCPConnection -LocalPort 8000,5173 -State Listen -ErrorAction SilentlyContinue |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }

# Start the API
cd e:\Hacathon\haunted-audit\haunted-audit
Start-Process -FilePath .\.venv\Scripts\python.exe -ArgumentList '-m','uvicorn','agent.api.main:app','--host','127.0.0.1','--port','8000' -WindowStyle Hidden

# Start the dashboard
Start-Process -FilePath npm.cmd -ArgumentList 'run','dev','--','--host','127.0.0.1','--port','5173' -WorkingDirectory .\dashboard -WindowStyle Hidden

# Check both are up
Invoke-RestMethod http://127.0.0.1:8000/health
```

Replace the `cd` path with your own clone location.

### Optional commands

One journey without the dashboard, from the repo root with the virtual environment active:

```bash
python -m agent.keyboard_agent.runner --variant broken --mode scripted
python -m agent.keyboard_agent.runner --variant fixed --mode scripted
```

LLM mode (uses Groq when `GROQ_API_KEY` is in `.env` with `LLM_PROVIDER=auto`, or Amazon Bedrock with AWS credentials):

```bash
python -m agent.eval.preflight
python -m agent.keyboard_agent.runner --variant fixed --mode llm
```

Tests and the five-run scripted check:

```bash
python -m pytest
python -m pytest agent/tests/test_groq_agent.py
python -m agent.eval.run_eval --modes scripted --runs 5
```

Dashboard tests and production build, from the `dashboard` folder:

```bash
npm test -- --run
npm run build
```

## What you should see

1. **Home -> Journeys -> Possession Mode**: clicking **Possess This App** opens `/app/journeys`, then `/app/journeys/possession` (`Haunted Bank · Send a payment independently`).
2. **Manual E2E Keyboard**: with **Fixture** on `broken`, `Tab` moves from **Recipient** -> **Amount** -> **Reference** -> **Reset / step checklist**, skipping `div#pm-send-payment` and showing **Broken Control: Send Payment** (`TARGET_NOT_FOCUSABLE`) with a **Go to Fixes Page** button.
3. **Manual E2E Voice**: switching to **Voice** reveals the missing `<label>` barrier on **Amount** (`MISSING_LABEL`) on `broken`; toggling **Fixture** to `fixed` resolves `<label for="pm-amount">` and `<button>Send Payment</button>` cleanly (`Sent EUR ...`).
4. **Scans**: `/app/scans` shows the **6 / 3 / 3** Haunted Bank controlled experiment by default (**Scan Haunted Bank** + **Experience the hidden barrier →**), or scans any public URL and replaces counts with live website telemetry and hidden-barrier probes.
5. **Unmeasured numbers stay `--`** until measured by an actual run or scan.
6. **Fixes & Reports**: saved runs persist in `localStorage` and appear in the unified **Fixes** hub (`/app/fixes`) and per-run **Fix Detail** (`/app/fixes/:runId`) across **Find -> Fix -> Verify -> Regression**, with matching evidence rows in **Reports** (`/app/reports`).
7. **Approve** locks the decision with `diff_sha256` beside `"Approved by ... No file in the repo was changed."`, **Verify** runs keyboard + voice checks on isolated temporary copies (**Before and after**: red `BLOCKED` -> green `VERIFIED`), and **Regression** catches the reintroduced bug (`The ghost is back. / But this time, we caught it.`).

If **Backend** health in Settings shows offline, the first terminal is not running on port `8000`.

## Inside one keyboard run

```mermaid
flowchart LR
  Agent["agent<br/>llm or scripted_walker"] --> Tools["tools<br/>tab, enter, type, read"]
  Tools --> Playwright["Playwright"]
  Playwright --> Checker["checker"]
  Checker --> Result["JourneyResult"]
```

The only keyboard tools are `press_tab`, `press_shift_tab`, `press_enter`, `press_space`, `press_arrow`, `type_text`, `read_focus`, `read_page`, and `declare_done`. A run stops at 25 steps or 90 seconds. `target_selector` is used by the checker only. It is never copied into the agent prompt.

The checker returns `PASSED` only when the success selector is visible. Otherwise it returns `BLOCKED` with `TARGET_NOT_FOCUSABLE`, `FOCUS_TRAP`, `NO_ACTIVATION`, `STEP_LIMIT`, or `TIMEOUT`.

API routes, once the first terminal is running:

- `POST /runs` with `{"variant": "broken" or "fixed", "mode": "llm" or "scripted"}`
- `GET /runs/{id}`
- `GET /runs/{id}/events` as Server-Sent Events
- `GET /health` and `GET /ping`

## Fix, verify, prevent

After a `broken` run ends `BLOCKED`, the fix loop runs on copies of the bank. No tracked file changes.

1. **Fix.** The Exorcist proposes a diff. A person approves or rejects it. In `scripted` mode (0 tokens) it proposes a **Scripted repair demonstration**: one diff with two rules, so Send Payment becomes a real `<button type="submit">` and the Amount caption becomes a `<label>`. `exorcist_mode: "llm"` calls Groq (when `GROQ_API_KEY` is configured and `LLM_PROVIDER=auto`) or Amazon Bedrock (when AWS credentials are present).
2. **Verify.** A person presses **Replay both journeys**. The keyboard agent, then the voice-command simulation, run on the patched copy, each with its own run ID. The checker decides both. With the scripted fix both journeys pass on the patched copy, and with the bug put back both are blocked (25 Nov 2026: `agent/tests/test_loop_evidence.py::test_fail_006_is_fixed_voice_passes_on_the_patched_copy`, 1 passed). The screen then says **Keyboard and voice** (keyboard loop walk, `docs/pr/item-2-1-exorcist-closure.md`). Before 24 Nov the fix left the Amount field unlabelled and voice stayed blocked; that history is evals `fail-006`.
3. **Prevent.** The journey test `tests/journeys/send-payment.spec.ts` presses Tab until Send Payment has focus, then Enter. It catches the barrier when it comes back.

API routes for the loop:

- `POST /runs/{id}/fixes`, `GET /fixes/{id}`
- `POST /fixes/{id}/approve` (with the `diff_sha256` you reviewed) and `POST /fixes/{id}/reject`
- `POST /fixes/{id}/verify`, then `POST /fixes/{id}/regression` (the bug put back on a copy, from **Put the bug back and run both tests**). Each returns `run_id` (keyboard) and `voice_run_id`.
- `POST /scan` (`backend/scanner/axe_scanner.py` + `agent/api/url_guard.py`) for bundled Haunted Bank axe-core scans (`{"variant": "broken"|"fixed"}`) or read-only SSRF-guarded public URL scans (`{"url": "https://..."}`, max 1/min per IP).

The regression guard, from the repo root. Node.js is needed once for the journey test:

```bash
cd tests/journeys && npm install && npx playwright install chromium && cd ../..
python -m agent.fixes.regression_guard --runs 5
```

Each run writes three copies under `artifacts/regression/` and runs the test on each: fix applied PASS, fix removed FAIL ("Send Payment is not keyboard focusable"), fix restored PASS. Only that order prints `GUARD_WORKS`. A recorded 5-run output is in `docs/kiro-writeup/returning-ghost.txt`. The guard result is not a checker verdict.

## Eval

Five runs of each requested mode and variant. A mode is reliable only when at least 4 of 5 runs are correct. The report is written from the runs just executed.

```bash
python -m agent.eval.run_eval --modes scripted --runs 5
python -m agent.eval.run_eval
```

The default command includes `llm` and `scripted`. The decision is **GO** only when the LLM meets 4 of 5 on both variants. Otherwise it is **NO-GO**. Outputs land in `artifacts/eval/results.json` and `artifacts/eval/results.md`. Those folders are gitignored.

Scripted walker, 5 runs each, measured on 27 Nov 2026 (full run IDs in `docs/eval.md`):

| mode | variant | correct | avg steps | avg latency | reliable |
| --- | --- | --- | --- | --- | --- |
| scripted | broken | 5 of 5 | 20.0 | 10,334 ms | yes |
| scripted | fixed | 5 of 5 | 16.0 | 8,619 ms | yes |

LLM mode in that recorded eval table was not scored because Amazon Bedrock credentials were not configured at the time. You can run live LLM checks locally via Groq free-tier (`GROQ_API_KEY` + `LLM_PROVIDER=auto`) or Amazon Bedrock, starting with `python -m agent.eval.preflight`. Those missing runs are not a model accuracy. Re-run the eval on your machine to reproduce the scripted numbers.

## Kiro

Built with Kiro throughout: 26 specs, 9 steering files, 7 custom agents, 4 skills plus 4 workflow guides, 2 hooks, two MCP servers, a Kiro Power and a Kiro Crew app (Night Watch). The QA and Reviewer agents ran from the Kiro CLI on pull requests. Rules decide anything that must be the same every time, the model is used only where judgement helps, and a human approves anything that changes code. Full write-up with links to every file: [`docs/kiro-writeup/README.md`](docs/kiro-writeup/README.md).

## Layout

| Path | Role |
| --- | --- |
| `agent/keyboard_agent/` | Agent, scripted walker, tools, checker, runner |
| `agent/voice_agent/` | Voice grammar and accessible-name runner |
| `agent/fixes/` | Exorcist diff proposer, verifier, and regression guard |
| `agent/eval/` | Repeated runs and the GO / NO-GO report |
| `agent/api/` | FastAPI app. This is the API entry point |
| `agent/tests/` | pytest and Hypothesis |
| `backend/` | `mcp_server.py` and `scan_file.py` hook scanner |
| `bank/` | `PLANTED.md` barrier answer key |
| `fixtures/haunted_bank/` | Static test site, broken and fixed |
| `dashboard/` | Vite + React + HeroUI + Tailwind UI (`dashboard/src/main.tsx`) |
| `power/` | Kiro Power package (`hooks/`, `server/`, `skills/`) |
| `tests/` | Playwright journey regression tests and unit tests |
| `requirements.txt` | Python packages |
| `.env.example` | Placeholder environment variables |
| `.kiro/` | Specs, steering, skills, and the axe-on-save hook |
| `mcp_server/` | Seven-tool MCP server used by the Kiro Power |
| `.kiro/powers/haunted-audit/` | Kiro Power: MCP config, steering, tool reference and workflow |
| `docs/` | Devpost story, Kiro write-up, controlled experiment, eval results, deployment, evidence and judge deck |

## Tools we used

- **Kiro**: specs (`.kiro/specs/`), steering (`.kiro/steering/`), custom agents (`.kiro/agents/`), save hooks (`.kiro/hooks/`), two MCP servers (`backend/mcp_server.py` and `mcp_server/`), a Kiro Power (`.kiro/powers/haunted-audit/` and `power/`), the Kiro CLI for QA and Reviewer runs, and Kiro Crew (Night Watch).
- **Claude AI via Kiro**: assisted during implementation and code reviews (recorded in `docs/devlog.md`).
- **Cursor**: used for six initial commits (22 Nov) that were later reviewed and hardened inside Kiro.

## Third-party assets and licences

| Package / Font | Role | Licence |
| --- | --- | --- |
| `fastapi`, `pydantic`, `mcp`, `pytest` | Python API, validation, MCP server, unit tests | MIT |
| `uvicorn`, `python-dotenv`, `httpx` | ASGI server, env loader, HTTP test client | BSD-3-Clause |
| `playwright`, `strands-agents`, `boto3` | Browser automation, agent SDK, AWS client | Apache-2.0 |
| `hypothesis` | Property-based testing | MPL-2.0 |
| `axe-core`, `@axe-core/playwright` | WCAG 2.x accessibility rule engine | MPL-2.0 |
| `react`, `react-dom`, `react-router-dom`, `@heroui/react`, `framer-motion`, `tailwindcss`, `vite`, `vitest` | Dashboard UI framework, components, motion, styling, build & unit tests | MIT |
| `lucide-react` | UI icons | ISC |
| `@fontsource-variable/bricolage-grotesque`, `@fontsource/rubik-wet-paint`, `@fontsource/jetbrains-mono` | Self-hosted UI, display, and monospace fonts | OFL-1.1 |
| `dashboard/src/assets/hero-bg.jpg`, `dashboard/public/favicon.svg`, procedural Web Audio SFX | Hero artwork, SVG ghost favicon, synthesized Web Audio cues | Project repository assets (`haunted-audit`) |

## Known issues
- **Internal test details.** A direct API call to `POST /runs` without `recipient` and `amount` (pytest, the eval scripts, the command line, Night Watch) still uses one built-in made-up name and amount: `INTERNAL_DEFAULT_DETAILS` in `agent/keyboard_agent/models.py`. That default is never sent to the dashboard as a typed value and never fills in a field. The same name also appears as test input in `agent/tests/` and `agent/eval/run_voice_eval.py`. The full list is in `docs/user-typed-test-details-audit.md`.
- **Design image.** The frozen v7 design image (`design/Haunted_Audit_Final_UI_v7.png`) shows an example name in the Recipient field. The app does not copy it.
- **AI mode on the live site:** AI mode is off on the public demo (`LLM_ENABLED=false`), so the live site runs in scripted mode. Groq (`GROQ_API_KEY`) or Amazon Bedrock can be enabled locally in `.env`.

## Kiro Integration

The Haunted Audit Power (`mcp_server/` + `.kiro/powers/haunted-audit/`) exposes seven deterministic accessibility tools over MCP stdio (`scan_url`, `scan_file`, `run_journey`, `get_run`, `propose_fix`, `verify_fix`, `list_regression_tests`), paired with `.kiro/skills/` workflows where agents propose patches and humans approve before verification runs on a temporary copy.

### Setup

1. Start the FastAPI backend: `.venv\Scripts\python -m uvicorn agent.api.main:app --host 127.0.0.1 --port 8000`
2. Start the dashboard dev server: `cd dashboard && npm run dev -- --host 127.0.0.1 --port 5173`
3. Add the server configuration to `.kiro/settings/mcp.json` (or `~/.kiro/settings/mcp.json`):

```json
{
  "mcpServers": {
    "haunted-audit-power": {
      "command": "python",
      "args": ["-m", "mcp_server.server"],
      "cwd": "${workspaceFolder}",
      "env": {
        "HAUNTED_AUDIT_API_URL": "http://127.0.0.1:8000",
        "HAUNTED_AUDIT_DEV_SERVER_URL": "http://localhost:5173",
        "HAUNTED_AUDIT_DASHBOARD_DIR": "${workspaceFolder}/dashboard"
      },
      "disabled": false
    }
  }
}
```

4. Reconnect MCP servers in Kiro to inspect the seven tools.

### Workflow guides

| Guide | Purpose |
| --- | --- |
| `audit-component` | Scan a modified file route with `scan_file` and group findings by deterministic severity |
| `keyboard-journey` | Run `run_journey` and poll `get_run` to catch focus/activation barriers |
| `fix-and-verify` | Call `propose_fix`, pause for explicit human approval, then call `verify_fix` on a temp copy |
| `regression-guard` | Read committed test status via `list_regression_tests` without running tests |

### Troubleshooting

| Code | Cause | Fix |
| --- | --- | --- |
| `SCANNER_UNAVAILABLE` | Node.js < 18 or missing from `PATH` | Install Node.js 20/22 and `npm install --prefix dashboard` |
| `DEV_SERVER_OFFLINE` | Vite dev server not listening on `HAUNTED_AUDIT_DEV_SERVER_URL` | Start `npm run dev` in `dashboard/` |
| `BACKEND_ERROR` | FastAPI API unreachable at `HAUNTED_AUDIT_API_URL` | Start `uvicorn agent.api.main:app` |
| `SCAN_IN_PROGRESS` | Concurrent `scan_url` call rejected by lock | Wait for the active scan to finish and retry |
| `PATCH_FAILED` | Diff rejected or does not apply cleanly | Re-run `propose_fix` against the latest source file |
