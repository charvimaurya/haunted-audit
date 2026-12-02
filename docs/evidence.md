# Evidence

Measured on the scripted keyboard walker on 27 Nov 2026 (`artifacts/eval/results.json`, generated `2026-11-27T03:40:54Z`). The full results, with every run ID, are in [`docs/eval.md`](eval.md). LLM rows were not executed, so no AI accuracy is claimed. Re-run `python -m agent.eval.run_eval` to reproduce. Artifacts stay gitignored.

| mode | variant | runs | correct verdicts | avg steps | avg latency ms | avg cost usd | mismatches | reliable |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| llm | broken | 0/5 | 0 | n/a | n/a | n/a | 0 | no |
| llm | fixed | 0/5 | 0 | n/a | n/a | n/a | 0 | no |
| scripted | broken | 5/5 | 5 | 20.0 | 10334.1 | 0.000000 | 0 | yes |
| scripted | fixed | 5/5 | 5 | 16.0 | 8618.8 | 0.000000 | 0 | yes |

Broken verdict: `BLOCKED` / `TARGET_NOT_FOCUSABLE`, blocked element `div.pay-btn`. Fixed verdict: `PASSED`. The checker, not the model, decided both.

Run times vary between machines and runs; the correct-verdict counts are what matter.
