# Demo Script & Slides Review (`Haunted_Audit_Final_Storyboard_V1.docx` & `Haunted_Audit_Demo_Slides_V1.pptx`)

Reviewed against the current codebase on `main` (`ce8d220`).

## Summary Verdict

- **What already aligns accurately with the repo:**
  - `6` known barriers / `3` detected by `axe-core` / `3` hidden from scanner (`Haunted Bank` controlled experiment in `docs/controlled-experiment.md` and `/app/scans`).
  - `5 / 5` scripted repairs verified and `5 / 5` regression validations (`agent.eval.run_eval` & `agent.fixes.regression_guard`).
  - `7` custom agents in `.kiro/agents/` (`architect`, `deployer`, `developer`, `monitor`, `planner`, `qa`, `reviewer`), plus hooks, steering rules, skills, and Kiro Power.
  - `Optional AI: Groq / Bedrock` architecture wording on Slide 6 (backend supports Groq free-tier with `GROQ_API_KEY` + `LLM_PROVIDER=auto`, and Amazon Bedrock with AWS credentials).
  - Honest caveats on **Kiro Crew** (Windows MCP tool call blocked; `1 / 1` manual check) and **Kiro Web** (issue `#8` prepared, not completed).
- **What needs updating before recording:** 7 script/cue adjustments below so the live UI in the video matches every spoken line and on-screen caption.

---

## Beat-by-Beat & Slide-by-Slide Changes Needed

### 1. Beat 01 (`00:00–00:15` — The invisible barrier) + Closing Slide/Footer
- **Issue A — Currency symbol rejected by input validator:**
  - Storyboard `DO / CHECK` specifies `Amount: €50.00`.
  - In `dashboard/src/components/journey/TestDetailsForm.tsx` / `PossessionMode.tsx`, numeric euro validation rejects `€50.00` (accepts plain `50` or `50.00`).
  - **Change:** Update `DO / CHECK` to `Amount: 50.00` (without `€`) so the tester does not trigger a validation alert on camera.
- **Issue B — Name and pronoun mismatch (`Emma` vs `Emmanuel`):**
  - Beat 01 `SAY` reads `"Meet Emma. He needs to pay his fifty-euro electricity bill."`
  - Storyboard closing footer reads `Shilpa • Emma • Charvi`, while Slide 10 reads `SHILPA · EMMANUEL · CHARVI`.
  - **Change:** Standardize on one name and matching pronouns (`Emmanuel` + `He/his`, or `Emma` + `She/her`) across Beat 01, Slide 10, and the storyboard footer.
- **UI Note (clean opening frame):**
  - `PossessionJourney.tsx` lead text now reads **`Haunted Bank · Send a payment independently`**, and both the `Scenario` dropdown and the `Next keyboard step:` banner have been removed from `PossessionMode.tsx`. No narration changes required, and the opening screen is cleaner.

### 2. Beat 02 (`00:15–00:29` — The gap) + Slides 1–2
- **Current cue:** `SHOW: DEMO SLIDES 1–2 · WebAIM and controlled scanner gap`.
- **Optional enhancement:** `dashboard/src/pages/app/Scans.tsx` (`/app/scans`) now renders the `6 / 3 / 3` Haunted Bank controlled experiment card (`Three ghosts still hiding`) with an **Experience the hidden barrier →** button alongside **Scan Public URL** for live target scans. You can either keep Slides 1–2 as written or show `/app/scans` live.

### 3. Beat 03 (`00:29–00:43` — Meet Haunted Audit) + Slides 3–4
- **Issue — Home CTA route changed to `/app/journeys`:**
  - Clicking **Possess This App** (`HeroSection.tsx` / `Home.tsx`) now navigates to **`/app/journeys`** (`Journeys.tsx`), which displays the 9 industry scenario cards and roadmap modal before opening Haunted Bank in **Possession Mode** (`/app/journeys/possession`).
  - **Change:** Update `Beat 03` `DO / CHECK` so the flow is: click **Possess This App** on Home -> show `/app/journeys` (the 9 industry sandboxes in the live UI) -> open Haunted Bank for Beat 04 (optionally reducing reliance on static Slide 3).

### 4. Beat 04 (`00:43–01:02` — Possession Mode and Ghost Hunt)
- **Issue — Possession Mode is Manual E2E only (no inline automated runner or `FocusTrailReplay`):**
  - Storyboard currently says:
    - `SAY`: `"Keyboard and simulated voice-command tests reproduce it. Ghost Hunter connects the failed interaction to its root cause."`
    - `DO / CHECK`: `"Show focus trail and separate run IDs; label typed commands as simulation. Show non-focusable div and blocked verdict. ... No claim of actual speech recognition unless demonstrated."`
  - **Current app behavior (`PossessionMode.tsx` & `Agents.tsx`):**
    1. Possession Mode does **not** render the automated `Run Journey` runner or `FocusTrailReplay` stops inline; instead, the human presses `Tab` past **Reference** to trigger **Broken Control: Send Payment** (`TARGET_NOT_FOCUSABLE` on `div#pm-send-payment`) and reveal **Go to Fixes Page**.
    2. Switching to **Voice** inside Possession Mode lets you click **Simulate Voice Step** (or **Push to talk** via Web Speech API) — on `broken`, step 2 hits **Missing Accessible Name: Amount** (`no <label>`), and step 3 hits **NO_ACTIVATION** on `Send Payment`.
    3. Separate `run_id` values (`kb` and `voice`) now display later under **Fixes -> Verification** and **Reports** (and **Ghost Hunt** telemetry cards live on **`/app/agents`** from `localStorage`).
  - **Change:**
    - Update `Beat 04` `DO / CHECK` to remove `"Show focus trail and separate run IDs"` inside Possession Mode.
    - Narrate/demonstrate: press `Tab` manually in **Keyboard** (`broken`) -> show **Broken Control: Send Payment** (`#pm-send-payment`) -> toggle **Voice** and click **Simulate Voice Step** (shows **Missing Accessible Name: Amount**) -> open **`/app/agents`** (or explain **Ghost Hunt** findings) before clicking **Go to Fixes Page**.

### 5. Beat 05 (`01:02–01:14` — Exorcise the defect)
- **Navigation & button labels in current UI (`FixDetail.tsx` & `FixPanels.tsx`):**
  - Clicking **Go to Fixes Page** in Possession Mode opens `/app/fixes/:runId` directly.
  - Exact button labels in `FixPanels.tsx`: **`Propose a fix (scripted)`**, **`Approve Fix`**, **`Reject`**, then status `"Approved by ... Diff ... No file in the repo was changed."`
  - Keep existing `DO / CHECK` guardrail: `FixProvider.tsx` sends `exorcist_mode: 'scripted'`, so label the UI proposal as a **scripted repair demonstration** (never claim an LLM generated that diff live unless showing CLI/API `mode="llm"`).

### 6. Beat 06 (`01:14–01:30` — Prove the journey)
- **Issue — Payment confirmation banner vs Verifier screen mismatch:**
  - Storyboard currently says:
    - `SAY`: `"The Verifier replays both journeys. Keyboard: passed. Voice commands: passed. The ghost turns green. In this test, Emma's payment can finally go through."`
    - `SHOW`: `LIVE · Verifier and payment confirmation (no slide)`
    - `DO / CHECK`: `"Show separate passing runs and synthetic payment confirmation. ... Hold confirmation briefly."`
  - **Current app behavior:** On `/app/fixes/:runId`, pressing **`Replay both journeys`** runs backend keyboard + voice verification on an isolated copy and displays **`Journey Verified`**, **`Keyboard and voice`**, **`Verifier evidence (patched copy)`** (with separate `kb` and `voice` run IDs), and **`Before and after`** (`BLOCKED` -> `VERIFIED`). It does **not** render the bank form's `"Sent EUR 50.00 to ..."` payment confirmation receipt on `/app/fixes/:runId`.
  - **Change (pick one):**
    1. Keep the narration `"Emma's payment can finally go through"` and add a `DO / CHECK` step: after **`Journey Verified`** appears in Fixes, cut back to **Possession Mode**, toggle **`Fixture: fixed`**, and complete the submit step so **`Journey clear: Sent EUR 50.00 to BrightGrid Energy Ltd.`** appears on screen; **or**
    2. Keep Beat 06 solely on **Fixes** (`/app/fixes/:runId`), highlight **`Journey Verified`** + **`Before and after`** (`BLOCKED` -> `VERIFIED`), and remove `"and payment confirmation"` / `"Hold confirmation briefly"` from `SHOW` / `DO / CHECK`.

### 7. Beat 07 (`01:30–01:49` — The returning ghost) + Slide 5
- **Alignment note:**
  - **Slide 5** shows 4 states (`FAIL Original barrier -> PASS Repair applied -> FAIL Defect returns -> PASS Repair restored`), while **Beat 07** caption says `PASS -> FAIL -> PASS` (`agent.fixes.regression_guard`). Both are accurate (Beat 07 starts from the applied fix).
  - Inside `/app/fixes/:runId` (Step 4: **Regression**), clicking **`Put the bug back and run both tests`** now shows **`The ghost is back. / But this time, we caught it.`** directly in the UI with both keyboard (`FAILED: button not focusable`) and voice failure messages.
  - **Change:** Decide in `Beat 07` `SHOW` / `DO / CHECK` whether to show the Playwright CLI `PASS -> FAIL -> PASS` output, the live UI Regression panel (`The ghost is back. / But this time, we caught it.`), or a quick cut of both.

### 8. Beat 08 (`01:49–02:00` — Keep the Night Watch) + Slide 5
- **Current app behavior (`NightWatchSection.tsx` on `/app/reports`):**
  - **Reports** fetches `/night-watch/runs` from the FastAPI backend. If `data/runs.db` does not contain seeded Night Watch runs during recording, the Night Watch panel on `/app/reports` will appear empty/unpopulated.
  - **Change:** In `Beat 08` `DO / CHECK`, explicitly rely on the recorded Crew (`haunted-audit-crew`) monitoring proof / Slide 5 (`"Manual check demonstrated; scheduled execution not yet verified"`) rather than an unseeded Night Watch table in local `/app/reports`, unless `/night-watch/runs` is seeded beforehand.

---

## Pre-Recording Verification Checklist
1. **Live link (`https://haunted-audit.vercel.app/`):** Storyboard `Before publishing` & Slide 10 point to `haunted-audit.vercel.app`. Confirm Vercel has the latest `main` build and reachable backend before shooting, or record against `http://127.0.0.1:5173` + `http://127.0.0.1:8000` if demonstrating live backend Verifier/Regression runs.
2. **Saved metrics in `Reports` (Beat 10):** Before capturing **Reports** (`/app/reports`) for Beat 10, execute at least one `broken` and one `fixed` Manual E2E run (and optional Fixes verification) so `localStorage` populates real charts instead of `--`.
3. **Groq vs Scripted clarity:** Backend Groq (`qwen/qwen3.8-27b`) works locally with `GROQ_API_KEY` + `LLM_ENABLED=true` (`python -m agent.eval.preflight` verified), while the dashboard Fixes UI runs `exorcist_mode: 'scripted'`. Keep Slide 6 framed as `Optional AI: Groq / Bedrock` and Beat 05 framed as scripted repair demonstration unless live LLM output is explicitly shown.
