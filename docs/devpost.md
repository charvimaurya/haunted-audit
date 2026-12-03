
### The accessibility guardrail for every web application.

**Accessibility is a human need, a business responsibility and an engineering opportunity.**

**Feel the barrier. Fix the cause. Prove the journey. Prevent its return.**

Scanners find violations. Haunted Audit tests whether critical journeys can actually be completed.

*Every critical journey. Every industry. Every user.*

🌐 [**Live Application**](https://haunted-audit.vercel.app/) · 📊 [**Explore Our Vision**](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fcharvimaurya%2Fhaunted-audit%2Frefs%2Fheads%2Fmain%2Fdocs%2FHaunted_Audit_Deck_V1.pptx%3Fv%3Dfinal2)

💻 [**Source Code — Haunted Audit**](https://github.com/charvimaurya/haunted-audit) · 🌙 [**Night Watch — Kiro Crew App**](https://github.com/charvimaurya/haunted-audit-crew)

---

## 🟠 Haunted Audit at a Glance

| | |
|---|---|
| **Problem** | Finding accessibility violations does not establish whether people can complete critical tasks. |
| **Innovation** | An integrated accessibility guardrail connecting developer empathy, agent-assisted investigation, human-approved remediation, independent verification and regression protection. |
| **Proof** | axe-core detected 3/6 planted barriers · 10/10 correct scripted keyboard verdicts · 5/5 scripted repairs verified · 5/5 regression validations. |
| **Built with Kiro** | 26 specs · 9 steering files · 7 custom agents · 4 skills + 4 workflow guides · 2 hooks · MCP · Kiro Power · Kiro Crew |
| **Category** | Costume Contest |
| **Vision** | Continuous accessibility protection for critical digital journeys across industries. |

## Our Impact

| Impact | Value Proposition |
|---|---|
| **❤️ Human** | Enable independent access to essential digital services for people with disabilities. |
| **📈 Business** | Help reduce abandoned journeys, release risks and recurring remediation costs. |
| **⚙️ Technical** | Turn accessibility findings into actionable repairs, verified outcomes and repeatable regression tests. |
| **🌍 Societal** | Promote inclusive digital experiences across industries and public services. |

## The Invisible Barrier — What Inspired Us

Meet Emma. He needs to pay his €50 electricity bill.

His keyboard reaches the recipient, amount and reference fields, but skips the payment button.

**To the developer, the application works.**

**To Emma, it doesn't.**

Emma is fictional. The problem is not.

### Accessibility Is Not Just a Critical Gap — It Is Getting Worse

| **95.9%** | **56.1** | **51%** |
|---|---|---|
| Sampled homepages with detectable WCAG failures | Average detected accessibility errors per homepage | Homepages with at least one missing form input label |
| ↑ From 94.8% in 2025 | ↑ From 51 in 2025 | ↑ From 48.2% in 2025 |

*Source: [WebAIM Million 2026](https://webaim.org/projects/million/), February 2026.*

**Six years of gradual improvement in detectable WCAG failures reversed in 2026.**

Despite advances in technology and software development, digital accessibility remains a significant challenge.

As AI-assisted development accelerates software creation, accessibility verification must become an integral part of the development lifecycle — not an afterthought.

We introduced six known accessibility barriers into Haunted Bank, our synthetic banking application, and tested it using axe-core.

**Six barriers planted. Three detected. The critical payment blocker was missed.**

Finding violations is not the same as proving someone can finish.

**That is the gap we wanted to bridge. So we built Haunted Audit.**

**We must not just build software faster. We must build software that works for everyone.**


---

## 🎮 Don't Just See the Barrier. Experience It.

Try Haunted Audit through our [interactive journeys](https://haunted-audit.vercel.app/app/journeys).

1. **Experience:** Select Haunted Bank and attempt the broken keyboard journey.
2. **Investigate:** Run keyboard and voice-command tests to identify the barrier.
3. **Repair:** Review and approve the proposed native-button fix.
4. **Verify:** Replay both journeys and watch the red ghost turn green.
5. **Protect:** Reintroduce the defect and watch Regression Guard catch it.

**BLOCKED → FIXED → VERIFIED → PROTECTED**

*All transactions are synthetic. Free-tier backend hosting may delay the first request following inactivity.*

---

## 🛡️ What We Built

One connected accessibility protection lifecycle, from discovering barriers to preventing their return.

| Capability | What It Delivers |
|---|---|
| **01 · Discover** | Identify detectable accessibility violations. |
| **02 · Possession Mode** | Experience specific keyboard and voice-command interaction barriers. |
| **03 · Ghost Hunt** | Connect failed interactions to technical causes and human impact. |
| **04 · Exorcist** | Propose targeted repairs for developer approval. |
| **05 · Verifier** | Independently replay repaired journeys. |
| **06 · Regression Guard** | Protect verified repairs with repeatable Playwright tests. |
| **07 · Night Watch** | Revisit protected journeys and report returning accessibility barriers or unavailable checks. |

In Haunted Bank, an inaccessible clickable `div` blocks both tested interaction methods. A targeted native-button repair restores the journey.

**One defect. Two blocked interaction methods. One excluded customer.**

### Our Differentiator — The Returning Ghost

What happens when a repaired accessibility defect returns?

| Repair Applied | Defect Reintroduced | Repair Restored |
|---|---|---|
| 🟢 **PASS** | 🔴 **FAIL** | 🟢 **PASS** |

A successful repair becomes more valuable when a repeatable test protects it.

Haunted Audit complements established accessibility scanners and specialists by connecting discovery, developer empathy, remediation, verification and regression protection in one workflow.

We don't just ask, *"How many accessibility errors exist?"*

We ask, **"Can the user complete the journey — and will it still work tomorrow?"**

**AI assists. Humans approve. Deterministic checks verify.**

---

## 🌍 One Workflow. Many Critical Journeys.

| **Essential Services** | **Commerce & Finance** | **Work & Digital Services** |
|---|---|---|
| Banking — Send payment | Retail — Complete checkout | HR — Employee request |
| Healthcare — Confirm appointment | Fintech — Card dispute | SaaS — Invite team member |
| Government — Permit renewal | Subscriptions — Cancellation | Education — Registration |

Haunted Bank demonstrates our evaluated end-to-end accessibility lifecycle. The additional sandboxes illustrate its cross-industry potential.

**One accessibility protection lifecycle. Multiple industries. A shared human need.**

### Who Buys It, Who Uses It, and Who Benefits?

| Audience | Value Proposition |
|---|---|
| **Economic buyers** — Banks, fintechs and digital product organisations | Accessibility evidence before release and reduced journey-related risk. |
| **Daily users** — Developers, QA teams and accessibility specialists | Actionable findings, reviewed repairs and regression checks. |
| **Partners** — Agencies, consultancies and IT firms | Repeatable workflows and client-ready evidence. |
| **Primary beneficiaries** — People with disabilities | More opportunities to access essential digital services independently. |

Our MVP is designed for developers, evaluators and early testers. Commercial adoption and real-world pilots are our next validation milestones.

---

## ⚙️ How We Built It

**One architecture. Two agent layers. Human accountability.**

### System Architecture

    ENTRY POINTS

    Web Dashboard     Kiro IDE / MCP     Night Watch
           │                │                 │
           └────────────────┼─────────────────┘
                            ▼
                 FASTAPI ORCHESTRATION
           URL validation · Rate limits · Run state
                            │
                            ▼
                ACCESSIBILITY INVESTIGATION
             axe-core · Keyboard · Voice Command
                      Ghost Hunter
                            │
                            ▼
                       EXORCIST
                Targeted repair proposal
                            │
                            ▼
                  HUMAN APPROVAL GATE
                            │
                            ▼
                INDEPENDENT VERIFIER
                Real-browser journey replay
                            │
                            ▼
                 DETERMINISTIC VERDICT
                   VERIFIED / BLOCKED
                            │
                            ▼
              REGRESSION GUARD + EVIDENCE
           Playwright · SQLite · Reports · CI
                            │
                            ▼
                 NIGHT WATCH MONITORING
                            │
                   Returning barrier?
                            │
                            └── Reinvestigate

### Two Agent Layers. One Engineering Philosophy.

| Build-time — Kiro | Runtime — Haunted Audit |
|---|---|
| Planner, Architect, Developer, QA, Reviewer, Deployer and Monitor | Keyboard Agent, Voice-command Agent and Exorcist; Ghost Hunter and Verifier as deterministic runtime components |
| Builds, tests and improves Haunted Audit | Investigates, repairs and verifies accessibility journeys |

Built using real-browser automation, AI-assisted investigation and deterministic verification, Haunted Audit combines Playwright, axe-core and FastAPI with Kiro's developer ecosystem. Its optional AI mode runs on Groq by default, with Strands Agents on Amazon Bedrock as an alternative.

The application frontend is deployed on Vercel, supported by a containerised backend on Render.

Scripted execution provides a reproducible baseline. AI-assisted execution is identified separately, and deterministic checks establish the final journey outcome.

**AI where judgement helps. Rules where certainty matters. Humans where accountability matters.**

---

## 💜 Built with Kiro — Five Capabilities. One Mission.

Kiro didn't just change what we built. It changed how we approached engineering — from defining requirements to verifying outcomes and protecting future releases.

| Kiro | Role | Contribution |
|---|---|---|
| **IDE** | BUILD | Spec-driven development, steering, custom agents, reusable skills and scan-on-save hooks. |
| **CLI** | VERIFY | Repeatable QA and independent Reviewer checks before merging changes. |
| **Web** | RESPOND | Next step: issue-driven remediation of keyboard accessibility barriers. |
| **Crew** | MONITOR | Night Watch, our dedicated monitoring app with an agent, skill, MCP tool, scheduled job and tests. |
| **Power** | EXTEND | Reusable accessibility scanner for the developer workspace. |

### Our Kiro Engineering Toolkit

| **26** | **9** | **7** | **4 + 4** | **2** |
|---|---|---|---|---|
| Specs | Steering files | Custom agents | Skills + workflow guides | Hooks |

**Plus MCP integration, Kiro Power and a dedicated Kiro Crew application.**

### How Kiro Transformed Our Development

- **Specs before code:** Define requirements, design and success criteria before implementation.
- **Steering with accountability:** Never display a number we haven't measured. Applying this principle, we identified and removed 13 unsupported results from our dashboard.
- **Independent agent responsibilities:** QA cannot modify application code. Our read-only Reviewer uses a different model from the Developer.
- **Earlier feedback:** Accessibility hooks bring detection closer to the moment defects are introduced.
- **Property-based testing:** Hypothesis checks the checker's verdicts, the safety of the Exorcist's fixes, voice-command parsing and Night Watch outcomes across many generated inputs, not just a few hand-picked examples.
- **Specs instead of vibe coding:** each feature had written acceptance criteria before any code, so reviews checked work against requirements, not impressions.

Our favourite thing about Kiro is how it changed our engineering mindset:

**Define what working means. Build it. Prove it. Protect it.**

With Kiro Power, our vision is to bring accessibility safeguards directly into the developer's workspace.

---

## 🌙 Night Watch — Our Kiro Crew App

Accessibility regressions don't wait for developers to wake up.

Night Watch is designed to revisit protected journeys, identify returning accessibility barriers and report actionable findings.

Its intended monitoring lifecycle is:

**Schedule → Check → Detect → Report → Protect**

We demonstrated returning-ghost detection through a recorded scripted monitoring check. Scheduled execution remains limited by a documented MCP connectivity issue.

Rather than report a false all-clear, Night Watch transparently reports unavailable checks.

**An unchecked journey is not a verified journey.**

[**Explore Night Watch — Kiro Crew Repository**](https://github.com/charvimaurya/haunted-audit-crew)

---

## 📊 Measured, Not Promised

| Controlled Evaluation | Result |
|---|---:|
| Known barriers detected by axe-core | **3/6** |
| Scripted keyboard walker — correct verdicts | **10/10** |
| Voice-command journey blocked before repair | **5/5** |
| Voice-command journey completed after repair | **5/5** |
| Scripted Exorcist repairs independently verified | **5/5** |
| Regression Guard — PASS → FAIL → PASS | **5/5** |
| Night Watch — Returning Ghost | **Returning barrier detected** |

*Results are from controlled synthetic banking scenarios, not general accessibility accuracy claims or real-customer completion statistics. Voice-command simulation and scripted monitoring evidence are distinguished from live speech recognition and autonomous scheduled execution.*

### Our North Star

**Verified Critical Journey Completion Rate**

Can the tested journey achieve its intended outcome under the specified interaction method?

We measure successful journey executions against eligible completed test runs, separating broken and repaired variants, scripted and AI-assisted execution.

### Supporting Outcome Metrics

| Detection & Remediation | Verification & Protection |
|---|---|
| Known Barriers Detected | Journey Completion by Interaction Method |
| Verified Remediations | Regression Tests Validated |
| Returning Ghosts Detected | Journeys Protected |

Latency is secondary. Successful journey completion comes first.

Our next validation milestone is measuring independent task completion with real assistive-technology users.

**We measure what matters — outcomes, not just error counts.**

---

## 🎃 Halloween With a Purpose — Costume Contest

Haunted Audit is not simply an accessibility tool wearing a Halloween costume.

**Halloween is part of its functionality.**

| Halloween Element | Functional Meaning |
|---|---|
| 🔴 **Red Ghost** | Makes an accessibility barrier visible. |
| **Possession Mode** | Lets developers experience interaction constraints. |
| **Ghost Hunter** | Investigates the technical root cause. |
| **Exorcist** | Proposes the targeted repair. |
| 🟢 **Green Guardian** | Communicates independently verified success. |
| **Returning Ghost** | Represents a previously repaired defect returning. |
| 🌙 **Night Watch** | Revisits protected journeys to detect regressions. |

Our midnight-purple interface, haunted landscape, expressive ghosts and colour-coded workspaces make invisible accessibility barriers tangible.

Optional sound, reduced-motion controls and textual outcome labels support the experience.

The transformation from a red ghost to a green guardian is not simply an animation. It communicates a verified change in the tested journey's outcome.

**The ghosts tell a story. The tests provide the evidence.**

---

## 🧩 Challenges, Accomplishments and Learnings

Every challenge helped us build a more meaningful, trustworthy and resilient solution.

| Challenge | What We Accomplished | What We Learned |
|---|---|---|
| Critical barriers missed by scanners | Combined accessibility scanning with journey testing. | Outcomes matter more than error counts. |
| Invisible human impact | Created Possession Mode to make barriers tangible. | Empathy drives better engineering. |
| Trustworthy AI assistance | Combined AI, human approval and deterministic verification. | AI needs accountability. |
| Recurring accessibility defects | Built repeatable regression protection. | Prevention creates lasting value. |
| Unsupported dashboard metrics | Removed 13 unmeasured results. | Evidence matters more than impressive numbers. |
| Monitoring connectivity limitations | Designed transparent unavailable-check reporting. | An unchecked journey is not a verified journey. |

### What Makes Us Proud

We transformed an invisible accessibility barrier into an interactive experience, connected two interaction methods to one root cause, verified a targeted repair and demonstrated protection against its recurrence.

Kiro helped us move beyond code-first development towards spec-driven engineering, independent quality checks and evidence-led decisions.

Our greatest learning is that one inaccessible control can stand between someone and paying a bill, accessing healthcare or applying for a job.

**Accessibility is not an additional feature. It is a fundamental measure of software quality.**

---

## 🔒 Responsible AI, Safety and Trust

- Public scans are read-only and rate-limited.
- Active journeys use synthetic applications and fictional data.
- Every repair requires human approval.
- Repairs are verified on isolated copies, never automatically applied to production.
- Scripted and AI-assisted results are distinguished.
- Unavailable checks and unmeasured outcomes are reported transparently.

Haunted Audit complements accessibility specialists and testing with people with disabilities. It does not replace real-user validation or claim WCAG certification.

**Intelligent assistance. Accountable engineering. Verifiable outcomes.**

---

## 🚀 What's Next

### From One Haunted Payment to Every Critical Journey.

| NOW — Prove | NEXT — Validate | LATER — Scale |
|---|---|---|
| Verified synthetic banking journeys | Screen-reader testing | Multi-application coverage |
| Regression protection | Reviewed fix pull requests | Continuous CI integration |
| Developer feedback | Reliable scheduled monitoring | Scalable browser workers |
| Transparent evaluation | Real assistive-technology user sessions | Enterprise evidence management |
| Kiro integration | Banking, fintech and agency pilots | Cross-industry expansion |

### Proposed Commercial Direction

**Free discovery scans → Team journey protection → Enterprise accessibility governance.**

Customer adoption, pricing and willingness to pay will be validated through future pilots.

Our ambition is to make accessibility protection an integral part of how software is designed, built, verified and continuously improved.

---

## 🤝 Three People. One Mission.

**Shilpa** — Product vision, strategy, architecture, user experience, mentoring and Night Watch.

**Emmanuel** — Software development, technical implementation and Kiro-driven engineering.

**Charvi** — Technical development, testing, deployment and demo delivery.

### Explore Our Kiro Journey

📝 [**Bonus Blog — Our Kiro Development Journey**](https://dev.to/shilpa_agarwal_d49a69d6a3/every-user-matters-hunting-the-invisible-ghosts-of-the-web-with-kiro-280g)

📣 [**Social Blitz — Hunting the Invisible Ghosts of the Web**](https://lnkd.in/p/eSf43Tm4)

---

## ❤️ Every User Matters

Today, Emma's electricity bill.

Tomorrow, a medical appointment, a university registration, an insurance claim or a job application.

Thank you to AWS, Kiro and Devpost for giving us this incredible opportunity to build Haunted Audit.

Please explore our vision, experience our live demo and discover what's next.

We would love the opportunity to bring our vision to life:

**Every critical journey. Every industry. Every user.**

Because every customer deserves the opportunity to finish independently.

Because software doesn't truly work until everyone can use it.

### After all, every user matters.

**Empathy first. Evidence next. Prevention always.**

*Built with Kiro. Designed for everyone.*

🟠 **Haunted Audit · Kiroween 2026 · Costume Contest**