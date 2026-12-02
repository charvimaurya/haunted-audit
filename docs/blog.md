---
title: We planted 6 accessibility barriers. The scanner found 3. Here's how Kiro helped us build the fix.
published: false
tags: kiro, accessibility, hackathon, testing
cover_image: https://raw.githubusercontent.com/charvimaurya/haunted-audit/main/haunted-audit-banner.png
---

Meet Emma. She wants to pay a €50 electricity bill using only her keyboard.

She tabs to the recipient field. Then the amount. Then the reference. Then she presses Tab one more time, and the cursor jumps right past the **Send Payment** button.

To the developer, the page works. To Emma, it doesn't.

Emma is fictional. The problem is not. The [WebAIM Million 2026](https://webaim.org/projects/million/) report found detectable WCAG failures on 95.9% of the homepages it tested.

This is the story of how our team (Shilpa, Emmanuel and Charvi) built **Haunted Audit** for Kiroween 2026, and how Kiro changed the way we built it.

## The experiment that started it

We built a small fake bank called Haunted Bank and planted six accessibility barriers in it. Then we ran axe-core, a widely used accessibility scanner, against it.

**It found 3 of the 6.** One of the three it missed was the worst one: a "button" that was really a `<div>`. It looked fine and worked with a mouse, but a keyboard could never reach it. Nobody using only a keyboard could send a payment.

Scanners check code against rules. They don't check whether a person can actually finish the task. That gap is what we set out to close.

## What we built

Haunted Audit tests whether real journeys can be completed, not just whether rules are broken:

1. **Experience it.** Possession Mode lets a developer try the journey with only a keyboard or voice commands and feel the barrier.
2. **Find it.** A keyboard agent and a voice-command agent walk the journey. A rule-based checker, not the AI, decides PASSED or BLOCKED.
3. **Fix it.** The Exorcist proposes a fix. A person must approve it.
4. **Prove it.** The Verifier replays both journeys on a patched copy.
5. **Keep it fixed.** Regression Guard writes a Playwright test that fails if the bug ever comes back.

When the bug returns, the red ghost comes back. When the fix holds, it turns into a green guardian. The Halloween theme isn't decoration. It's how the result is shown.

You can try it at [haunted-audit.vercel.app](https://haunted-audit.vercel.app).

## How Kiro changed the way we built

### 1. Specs before code

Every feature started as a Kiro spec: requirements, then design, then a numbered task list. We wrote 26 of them.

This mattered most for the Exorcist. Writing the spec first made us decide the rules before writing any code: a person approves every fix, and fixes only ever touch a temporary copy. Those rules were never up for debate later, because they were written down before the first line of code.

### 2. Steering files as team rules

Steering files are rules Kiro follows every time it works on the project. We had nine.

One rule changed the project more than any feature: **never show a number we haven't measured.** When we checked our own dashboard against it, we found and removed 13 results that looked impressive but had never been measured. It's uncomfortable to delete your best-looking numbers two weeks before a deadline. It also made every number we kept defensible.

### 3. Custom agents with real limits

We set up seven custom agents: Planner, Architect, Developer, QA, Reviewer, Deployer and Monitor. The interesting part was what we stopped them from doing:

- **QA** can only write test cases (`evals/cases.yaml`). It cannot change application code, so it can't quietly "fix" a test to make it pass.
- **Reviewer** is read-only and runs on a different model from the Developer, so the same model isn't grading its own work.

That paid off. On one pull request, the Reviewer caught that a text colour on **our own accessibility tool** had a contrast ratio of 2.57:1. The WCAG AA minimum for normal text is 4.5:1. We fixed it to 5.37:1. An accessibility tool failing accessibility would have been an embarrassing ghost to ship.

We also ran the QA and Reviewer agents from the **Kiro CLI** on pull requests, so the same checks ran outside the IDE.

### 4. Hooks that catch problems on save

Our `scan-on-save` hook flags form fields with no label the moment a file is saved. The check itself takes about 26 ms, so it never slowed anyone down. The best time to fix an accessibility bug is a few seconds after you write it.

### 5. MCP and a Kiro Power

We built an MCP server so Kiro chat could scan a page or run a journey without leaving the editor. Then we packaged the scanner and our accessibility rules as a **Kiro Power**, so another developer can install the same checks in their own workspace.

### 6. Kiro Crew: Night Watch

Fixes don't stay fixed on their own. So we built **Night Watch**, a Kiro Crew app that is meant to revisit protected journeys every night and report any barrier that comes back.

In a recorded check, Night Watch caught the "returning ghost": the bug we had fixed, put back on purpose, detected and reported.

It wasn't all smooth. On Windows, Crew's agent couldn't reach Night Watch's MCP server, so scheduled checks couldn't run there. Instead of reporting a false all-clear, Night Watch reports **"could not check."** An unchecked journey is not a verified journey.

## Proving it, not promising it

All of these come from controlled tests on our synthetic bank, not from real customers:

| Check | Result |
|---|---|
| Planted barriers found by axe-core | 3 of 6 |
| Scripted keyboard verdicts correct | 10 of 10 |
| Voice-command journey blocked before the fix, completed after | 5 of 5, 5 of 5 |
| Scripted fixes verified | 5 of 5 |
| Regression Guard (pass, fail when bug returns, pass again) | 5 of 5 |

We also used Hypothesis property-based tests to check the checker's verdicts, the safety of the Exorcist's fixes, and voice-command parsing across many generated inputs, not just a few hand-picked examples.

## What didn't go to plan

- **AI accuracy isn't claimed yet.** For most of the build we had no cloud AI access, so a scripted agent became our baseline. The AI mode works, but we won't publish an accuracy number until we've measured one.
- **Night Watch on Windows** still has the MCP connection issue described above.
- **Kiro Web** is our next step: turning tester-reported accessibility issues into reviewed fixes.

## What we learned

- **Define "working" before you build.** Specs made us decide what success meant before we wrote code.
- **Limit your agents.** The most useful agent rules said what an agent may *not* do.
- **Evidence beats impressive numbers.** Deleting 13 unmeasured results made the project stronger, not weaker.
- **Accessibility is a quality measure, not a feature.** One unreachable button can stand between someone and paying a bill.

## Try it

- 🌐 Live demo: [haunted-audit.vercel.app](https://haunted-audit.vercel.app)
- 💻 Code: [github.com/charvimaurya/haunted-audit](https://github.com/charvimaurya/haunted-audit)
- 🌙 Night Watch (Kiro Crew app): [github.com/charvimaurya/haunted-audit-crew](https://github.com/charvimaurya/haunted-audit-crew)

Built for Kiroween 2026 by Shilpa, Emmanuel and Charvi.

**Empathy first. Evidence next. Prevention always.**

#kiro #kiroween
