# How we used Kiro

Haunted Audit was built with Kiro, from first spec to final check. This page points to the real files behind each part, so you can check every claim in the repo.

The full story is in [`docs/devpost.md`](../devpost.md).

## Two layers of agents

- **Build time (Kiro):** seven custom agents build and check Haunted Audit itself.
- **Run time (Haunted Audit):** keyboard and voice-command agents test the customer journey; the Exorcist proposes a fix; a person approves it; the Verifier and a rule-based checker prove it.

Rules decide every verdict. AI is used only where judgement helps. A person approves every change.

## Kiro features we used

| Feature | Where to look | What it did for us |
|---|---|---|
| **Specs** | [`.kiro/specs/`](../../.kiro/specs/) (26 specs) | Every feature started as requirements, then design, then numbered tasks. Example: [`exorcist/`](../../.kiro/specs/exorcist/). |
| **Steering** | [`.kiro/steering/`](../../.kiro/steering/) (9 files) | Rules Kiro follows every time: stack, accessibility rules for our own UI, and a data contract. The rule "never show a number we did not measure" removed 13 made-up results from our dashboard ([`docs/mock-data-audit.md`](../mock-data-audit.md)). |
| **Custom agents** | [`.kiro/agents/`](../../.kiro/agents/) (7 agents) | Planner, Architect, Developer, QA, Reviewer, Deployer and Monitor. QA can write only to `evals/cases.yaml`, never to code. The Reviewer is read-only and runs on a different model from the Developer. |
| **Hooks** | [`.kiro/hooks/`](../../.kiro/hooks/) | `scan-on-save` flags form fields with no label when a file is saved. `axe-on-save` runs axe-core on dashboard files. |
| **MCP server** | [`backend/mcp_server.py`](../../backend/mcp_server.py) | Gives Kiro chat a `scan_page` tool. It reads only workspace files and refuses web URLs. Evidence: [`docs/evidence/mcp-scan-page-2026-11-22.md`](../evidence/mcp-scan-page-2026-11-22.md). |
| **Kiro Power** | [`.kiro/powers/haunted-audit/`](../../.kiro/powers/haunted-audit/) and [`power/`](../../power/) | Packs the scanner and our accessibility rules so any developer can install them in Kiro. Fresh-install test: [`docs/evidence/power-fresh-install-2026-11-22.md`](../evidence/power-fresh-install-2026-11-22.md). |
| **Skills** | [`.kiro/skills/`](../../.kiro/skills/) | `wcag-ghost-mapper`, `accessible-ui-review`, `exorcise-fix`, `journey-test-writer`, plus workflow guides. Evidence: [`docs/evidence/skills-activation-2026-11-22.md`](../evidence/skills-activation-2026-11-22.md). |
| **Property-based testing** | `agent/tests/` and the Night Watch tests | Hypothesis checks rules for every combination of inputs, not just a few examples. |

## Kiro apps

| App | What we used it for |
|---|---|
| **IDE** | Specs, steering, custom agents, hooks, skills, MCP and the Power. |
| **CLI** | Ran the `qa` and `reviewer` agents on pull requests. Records are in [`docs/pr/`](../pr/). |
| **Crew** | Night Watch, our Kiro Crew app: a scheduled job, a reporting agent, a skill and an MCP tool. Repo: [haunted-audit-crew](https://github.com/charvimaurya/haunted-audit-crew). |
| **Web** | Next step: issue-driven fixes for tester-reported accessibility bugs. |

## Proof that the loop works

- **The returning ghost:** [`returning-ghost.txt`](returning-ghost.txt) shows the journey test passing with the fix, failing when the bug is put back, and passing again when the fix is restored, 5 of 5 times.
- **Measured results:** [`docs/eval.md`](../eval.md) and [`docs/evidence.md`](../evidence.md).
- **Scanner blind spot:** [`docs/controlled-experiment.md`](../controlled-experiment.md) shows axe-core finding 3 of our 6 planted barriers and missing the one that blocks payment.

## What did not work

- **Kiro Crew on Windows:** Night Watch installs and its nightly job runs, but Crew's agent could not reach the app's MCP server. Night Watch reports "could not check" instead of guessing.
- **AI accuracy:** without cloud AI access during most of the build, we used a scripted agent as the baseline. AI accuracy is not claimed until it is measured.

## AI disclosure

Built in Kiro. Claude helped on some coding tasks through Kiro. Six early dashboard commits were prototyped in Cursor, then reviewed and reworked in Kiro; [`docs/devlog.md`](../devlog.md) lists them by commit.
