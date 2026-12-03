# Agent execution guide | Version 7

Haunted Audit · Kiroween Costume Contest · Claude Code or Kiro IDE

## 1. Start the coding assistant

Open E:\Hacathon\haunted-audit as the workspace in VS Code or Kiro. The screenshot shows a VS Code-style editor with Claude in the side panel. Use one coding assistant with workspace edit and terminal permissions; Claude Code is suitable if that is the extension you are using. Kiro Vibe mode is the alternative, not a second simultaneous editor.

Save this Word guide and the companion HAUNTED_UI_AGENT_PLAN.md in a local reference folder accessible to the assistant (not in the public repository). Attach the Word document if supported, or reference its full path. Attach the Markdown plan for reliable text ingestion. If the assistant cannot read embedded pictures, open the Word document yourself and attach the relevant before/after images separately when needed.

## 2. Paste this single starter prompt

Read the attached HAUNTED_UI_AGENT_PLAN.md and the Word guide v7. Follow the Agent execution contract at the beginning; it overrides the older tool-specific instructions. Execute the baseline and then the first screen only. Inspect the actual workspace, edit files, run tests and start or reuse the local app. Show me the actual local URL and the verification report. Stop for my approval after each screen. Do not merely describe the code; implement it. Never commit, push or deploy without explicit approval. If you cannot read a reference or use a tool, tell me exactly what is missing and use the text plan where possible.

## 3. Review each screen in the running app

Open the local URL printed by the assistant. Compare the real page with the BEFORE and proposed AFTER images in the guide. Check colour fidelity, artwork placement, layout and controls. Reply APPROVE to advance one screen, or FIX followed by the specific visual issue. Do not start a second coding session to make the same changes.

The document is an instruction source, not an executable program. The assistant can only edit, run commands or capture screenshots if its environment grants those capabilities. Local preview is not public deployment. Approve ordinary tool requests when appropriate; do not enable unrestricted permissions.

# Agent execution contract

Treat the following as mandatory operating instructions. Continue automatically within the current screen, but wait for human approval between screens. Do not ask for routine confirmation after every command; respect all tool permission prompts.

## Baseline and implementation loop

A. Inspect git status, current branch, package.json, existing UI components, shared CSS and assets. If merge/rebase is active, local changes are ambiguous, or baseline tests fail, stop and report. Do not discard, stash, overwrite or sync teammates’ work without approval. On a clean agreed base, create a dedicated UI branch. Record baseline tests and build. Discover the local dev command and existing API configuration; do not alter secrets or switch to a paid mode.

B. Locate the current screen by its actual visible labels. Capture a baseline screenshot if browser tooling is available; otherwise provide the route and ask the user to inspect it. Reuse or create local original SVG assets. Apply the matching phase instructions and reference images in the following guide. Limit edits to the current screen, shared artwork and necessary styles/tests.

C. Preserve exact existing palette, copy, controls, status badges, evidence, WCAG codes, data bindings and handlers. Mockups are placement references only: ignore any invented counts, labels, code diffs or results. No new dependencies, backend changes, external assets or animation. Use decorative alt="", aria-hidden, pointer-events:none; avoid overlap, preserve focus and hide artwork when space is tight.

D. Run relevant tests and build. Check the actual local screen (desktop and narrow layout, keyboard, focus, zoom and reduced motion). If browser automation is unavailable, say so; never claim visual checks you did not perform. Correct failures within scope, or stop and report blockers. Do not use mock results as evidence.

## Required report at each checkpoint

SCREEN / STATUS (ready, failed or blocked) / actual local URL or navigation path / changed files / test command and real results / before and after screenshots if available / checks still requiring human review / next screen. Keep the report under 180 words plus evidence links. End with: “Review this screen and reply APPROVE or FIX: …”.

APPROVE advances to the next screen only. FIX revises the current screen and repeats its tests. SKIP records an optional item as skipped. STOP preserves work and reports state. Maintain a local progress checklist; do not modify submission evidence or publish anything.

# Screen-by-screen execution queue

Use the existing phase details and comparison pages that follow. The queue below splits combined phases into individual approval checkpoints. Each checkpoint requires the report defined on the previous page.

0 • Baseline — verify clean working state, tests/build and local preview. Resolve blockers before edits.

1 • Shared sidebar — phase 1 / section 01. Add haunted house, tree and bats once; verify across all dashboard routes.

2 • How it works — phase 2 / section 02. Six stage illustrations; verify all six actions.

3 • Dashboard — phase 3 / section 07. Six module illustrations; preserve Possession Mode launch.

4 • Journeys — phase 4 / section 03. Nine domain cards; preserve every existing journey and badge.

5 • Upcoming scenarios — phase 4 / section 04. Right-align on desktop; preserve six future concepts, disclaimer, keyboard modal behaviour and responsive layout.

6 • Agents — phase 5 / section 09. Keyboard, voice and Ghost Hunter artwork; preserve actual blocked results and WCAG evidence.

7 • Fixes — phase 5 / section 06. Exorcist artwork beside explanation; verify approval, patched-copy replay, regression and downloads.

8 • Reports — phase 6 / section 08. Evidence-focused illustrations; retain actual charts and empty history where applicable.

9 • Settings — phase 6 / section 10. Five preference illustrations; test toggles and API connection. Clear storage only with disposable data.

10 • Final review — phase 7. Full frontend suite/build, keyboard navigation, 200% zoom, responsive checks, broken/fixed journey and regression. Check Scans and Possession Mode for shared layout regressions; do not redesign them.

11 • Release — phase 8. Report diff and request explicit release approval. Only then follow team Git/PR workflow and verify Vercel deployment. Capture genuine Devpost screenshots; do not submit generated mockups as live evidence.

## Tool selection and credit control

Use Claude Code alone for this execution if it has the necessary permissions, or Kiro alone if preferred. Do not duplicate work. Read only relevant files and references per checkpoint. Use terminal commands for tests and Git. Retain honest attribution of Kiro and Claude use. The older v6 playbook and all visual references follow unchanged; the v7 approval rules take precedence.

# Detailed implementation phases (v6; v7 contract overrides tool and approval instructions)

## Phase 0 | Repository preparation

Tool: Kiro PowerShell. Open E:\Hacathon\haunted-audit. Keep this Word document outside tracked source files. Coordinate with teammates before changing shared components.

Set-Location E:\Hacathon\haunted-audit
git status -sb
git fetch origin
git status -sb
git grep -n -e "WORKSPACE" -e "Workspace Modules" -e "The Ghost Hunt" -e "Upcoming scenarios" -e "Calm Mode" -- dashboard/src
Get-Content dashboard/package.json

If there are local changes, preserve and review them first. If main is behind, synchronise safely with your team; do not force-push or discard work. Only when clean and synchronised, create the enhancement branch:

git switch -c ui/costume-contest-polish
Set-Location dashboard
npm test -- --run
if ($LASTEXITCODE -eq 0) { npm run build }
Set-Location ..

The test command assumes Vitest. Check package.json for the actual scripts; install dependencies using npm ci if the lockfile exists and dependencies are missing. Stop if baseline checks fail. Record existing failures before edits.

## Completion check

Branch exists, baseline test and build results recorded, actual components identified. Start the local app with the verified package.json dev script (typically npm run dev from dashboard); open the URL printed by the terminal.

## Phase 1 | Shared artwork and sidebar

## Paste into Kiro chat (Vibe mode)

Read-only: inspect the existing React components, shared styles, theme tokens and public assets. Report actual paths and reusable artwork structure in under 200 words. Preserve original muted colours, copy, controls, behaviour, metrics, WCAG codes and evidence. Use local lightweight SVGs, no new dependencies, animations or backend changes. Decorative images must have alt="", aria-hidden="true" and no focus or pointer interaction. Hide artwork when space is insufficient. Do not commit, push or deploy.

## Next prompt — after reviewing the paths

Implement the shared sidebar only. Create a transparent local SVG of a small haunted house with muted amber windows, bare tree and two or three bats. Use existing purple gradient and theme tokens. Place it at the bottom of the shared navigation, not on every page separately. Preserve width, focus order, scrolling and navigation; hide on short/narrow screens. Use pointer-events:none and aria-hidden. Run relevant tests and build. Do not commit or push.

## Completion check

Compare with section 01 before/after. Check Dashboard, Scans, Journeys, Agents, Fixes, Reports and Settings. No overlapping navigation, no changed functionality or colours.

## Phase 2 | How it works

## Paste into Kiro chat (Vibe mode)

Enhance only the existing How it works page with six role-specific local SVG illustrations: Discover — ghost with accessibility laptop; Investigate — ghost with magnifier; Remediate — ghost with code window; Verify — ghost with checkmark; Protect — ghost with shield and bug; Monitor — ghost with binoculars. Place artwork on the right of each card using a reusable responsive slot. Match existing muted card colours exactly. Preserve headings, descriptions, stage badges and buttons. No neon effects or animations. Do not shrink or obscure text. Run relevant tests and build; do not commit or push.

## Completion check

Compare section 02 before/after. All six actions still work; original copy and statuses unchanged. Check narrow width and keyboard focus.

## Phase 3 | Dashboard

Enhance only the six Dashboard workspace cards. Scans: ghost with magnifier and accessibility laptop. Journeys: navigation ghost. Agents: detective ghost. Fixes: witch-hat ghost with code laptop. Reports: ghost with glasses and chart. Settings: ghost with gear. Reuse appropriate local assets. Preserve exact existing card colours, labels, badges, links and navigation. Keep Start with Possession Mode unchanged. Place artwork beside descriptions without overlap. Run relevant tests and build. Do not commit or push.

## Completion check

Compare section 07 before/after. All six workspace links and Possession Mode launch remain operational.

## Phase 4 | Journeys and roadmap

## Paste into Kiro chat (Vibe mode)

Enhance the nine existing journey cards with small domain-specific ghost SVGs: Haunted Bank — bank building; Phantom Checkout — shopping cart; Cursed Clinic — healthcare cross; GhostHR Portal — employee ID; CryptCloud Console — terminal; SpecterGov Portal — civic building; HauntedUni Registration — graduation cap and books; HexPay Disputes — payment card; NecroStream Billing — subscription invoice. Preserve all nine cards, text, badges, buttons and colours. Refine the existing Upcoming scenarios modal: on desktop position toward the right so Haunted Bank, GhostHR Portal and HauntedUni Registration remain visible on the left. Preserve six Coming soon concepts and Not yet implemented disclaimer. Keep the backdrop, background inertness, focus trap, Escape, close button and focus restoration. Centre and allow scrolling on small screens. Run tests and build. Do not commit or push.

## Completion check

Compare sections 03–04 before/after. Open and close the roadmap using keyboard and mouse; confirm no implemented journey was removed and no roadmap concept is presented as working.

## Phase 5 | Agents and Fixes

## Paste into Kiro chat (Vibe mode)

Enhance only Agent Investigation cards. Add three decorative local SVGs: Keyboard Agent — ghost with keyboard/laptop; Voice Agent — ghost with headset and sound waves; Ghost Hunter — amber detective ghost with magnifier. Use existing muted card colours. Preserve all actual results, Blocked badges, run IDs, action counts, timings, WCAG references, scripted-mode labels and live timeline. Preserve Critical Ghost Detected and proposed-fix navigation. Artwork must not obscure evidence. Run relevant tests and build. Do not commit or push.

## Next prompt — Fixes

Enhance only the existing Proposed Fix panel with a small witch-hat Exorcist ghost holding a code laptop. Reuse suitable local SVG. Place beside the explanation without overlapping code diff or approval controls. Preserve actual code changes, human approval, verifier and regression results, before/after evidence, patch and CI guard downloads. Do not change execution or approval logic or data. Use original muted palette. Run tests and build. Do not commit or push.

## Completion check

Compare sections 09 and 06. Replay broken and fixed journeys and regression. Do not reproduce altered counts, statuses, WCAG rules or diffs from AI design references.

## Phase 6 | Reports and Settings

## Paste into Kiro chat (Vibe mode)

Enhance Reports and Settings using local reusable static SVGs. REPORTS: accessibility ghost for journey completion; shield ghost for verified remediation; analytics ghost for breakdown; clipboard ghost for outcomes; investigator ghost for verifier evidence. SETTINGS: code laptop ghost for runner; headphones ghost for audio; sleeping ghost for Calm Mode; locked-folder ghost for storage; technical ghost for diagnostics. Preserve exact original colours and functionality. Never alter metrics, charts, run IDs, history, API status, counts, toggles or handlers. Do not populate empty Night Watch history or enable unsupported modes. Keep all controls accessible and unobstructed. Run tests and build; do not commit or push.

## Completion check

Compare sections 08 and 10. Verify real history and refresh, charts, optional audio and Calm Mode, storage and API connection. Test clearing storage only with disposable data.

## Optional fallback | Claude in VS Code

Use only if Kiro cannot create acceptable artwork or resolve a specific CSS issue. Do not let both tools edit the same file simultaneously.

Create a lightweight transparent SVG for a professional Halloween-themed React dashboard: haunted house, bare tree and bats. Muted charcoal-purple/indigo, small warm amber windows, subtle silhouettes. No excessive glow, animation, scripts or external resources. Return only SVG code. Do not modify any application files.

Save the asset in the artwork directory verified in Phase 1, then ask Kiro to integrate it. For a CSS issue, supply only the relevant component and stylesheet and ask for a minimal patch. Review licensing and avoid external assets or secrets.

## Phase 7 | Independent review and validation

## Paste into Kiro chat (Vibe mode)

Review the enhancement branch against its original baseline. Check no application/backend logic changed; original colours preserved; no fabricated metrics; no artwork overlap; keyboard navigation and focus visibility; dialog Escape/focus restoration; Calm Mode and reduced motion; responsive layout and 200% zoom; no missing assets or horizontal overflow; broken/fixed Haunted Bank journeys; verifier and regression guard. Run relevant frontend tests and production build. Report only PASS/FAIL | Issue | File | Required correction. Do not commit or deploy.

## PowerShell verification

Set-Location E:\Hacathon\haunted-audit\dashboard
npm test -- --run
if ($LASTEXITCODE -eq 0) { npm run build }
Set-Location ..
git diff --check
git diff --stat
git status -sb

## Completion check

All tests and build pass; manually check functionality and accessibility against baseline. Review every changed file, including untracked SVGs. Fix failures before release. Ask a teammate to review. No claim of automated nightly monitoring unless actual scheduled execution is verified.

## Phase 8 | Release and Devpost

## Commit and push only approved changes

Use PowerShell after teammate approval. Stage reviewed files individually (including new SVG files) using git add -- followed by their actual paths. Do not stage backups, temporary files, credentials or private notes. Then run:

git diff --cached --stat
git diff --cached --check
# If staged changes are correct:
git commit -m "ui: polish Costume Contest experience"
if ($LASTEXITCODE -eq 0) {
  git push -u origin ui/costume-contest-polish
}
git status -sb

Open a pull request on GitHub, resolve conflicts with the team, review the preview deployment and merge through the agreed workflow. Verify production Vercel deployment at https://haunted-audit.vercel.app/ before taking screenshots. Do not force-push. If a release is unstable, retain the last working deployment rather than risking the demo.

## Capture authentic Devpost screenshots

Chrome: open the deployed page → F12 → Ctrl+Shift+M → responsive viewport 1500 × 1000 → device toolbar menu → Capture screenshot. If content is clipped, adjust browser zoom or choose a clean viewport that preserves the UI. PNG, 3:2 preferred, under 5 MB, maximum 15 images. Use previously agreed captions and filenames in the reference guide. Use no slide numbers in presentation images. Keep actual metrics and limits visible; label future scenarios clearly.

## Final gate

Verify public links, demo video, repository, Crew limitation disclosure and Devpost preview. Use the original screenshots until changes are actually deployed. The goal is a haunting, polished interface where spooky elements support the function; no judging score is guaranteed.

Limitations: actual repository paths and tool permissions are not verified here. No source files have been changed by this document. The following original v5 sections provide detailed implementation examples and before/after design references; follow the execution order above, not their older numbering.

Use the Word guide for before/after visual references. If it is not readable, ask the user for the current screen reference only when needed. Do not infer changed evidence from mockups.