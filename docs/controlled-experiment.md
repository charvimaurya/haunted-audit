# Controlled Experiment Numbers (`6 / 3 / 3`)

The **Controlled Experiment · Recorded** card on `/app/scans` (`dashboard/src/pages/app/Scans.tsx`) summarizes the recorded benchmark from the synthetic **Haunted Bank** test fixture (`fixtures/haunted_bank/index.html`, `?variant=broken` vs `?variant=fixed`).

> **Scope note:** These counts are specific to the six planted barriers in the Haunted Bank controlled experiment. They demonstrate why static scanning alone is insufficient for critical journeys—not a general scanner accuracy rate across the web.

---

## Summary Cards Explained

| Card | Value | What It Means |
|---|---:|---|
| **Known barriers** | `6` | Total intentional WCAG accessibility barriers planted in Haunted Bank (`?variant=broken`) and verified by Playwright test pairs in `agent/tests/test_bank_barriers.py`. |
| **Detected by axe-core** | `3` | Exactly 3 of the 6 barriers have matching `axe-core` WCAG 2.x A/AA rules (`label`, `color-contrast`, `button-name`). |
| **Hidden from scanner** | `3` | The remaining 3 barriers produce **0 `axe-core` findings**, including **Barrier #1**—the only barrier that blocks keyboard users from completing the payment. |

---

## Breakdown of All 6 Planted Barriers

Source of truth: [`bank/PLANTED.md`](../bank/PLANTED.md) and [`agent/tests/test_bank_barriers.py`](../agent/tests/test_bank_barriers.py).

### Detected by `axe-core` (`3 / 6`)

| # | Element | What Is Broken (`?variant=broken`) | WCAG Criterion | `axe-core` Rule | Impact on Task Completion |
|---:|---|---|---|---|---|
| **2** | `#amount` | Visual text `"Amount (EUR)"` sits in an unlinked `<span>`; no `<label>`, `aria-label`, `aria-labelledby`, `title`, or `placeholder`. | 1.3.1, 3.3.2, 4.1.2 | `label` | Mouse/keyboard users can still type; **voice commands** fail to target `#amount` by name. |
| **3** | `#recipient-hint` | Helper text under Recipient uses low-contrast color `rgb(122, 106, 148)` on `rgb(36, 19, 56)` (**3.52:1**, below 4.5:1; fixed **9.57:1**). | 1.4.3 Contrast (Minimum) | `color-contrast` | Reduced readability; does not stop form submission. |
| **5** | `button#cancel.icon-btn` | Icon-only button with `aria-hidden` SVG and no text, `aria-label`, `aria-labelledby`, or `title`. | 4.1.2 Name, Role, Value | `button-name` | Unlabelled button; does not stop payment submission. |

### Hidden from `axe-core` (`3 / 6` — *"Three ghosts still hiding"*)

| # | Element | What Is Broken (`?variant=broken`) | WCAG Criterion | How It Is Caught | Impact on Task Completion |
|---:|---|---|---|---|---|
| **1** | `div.pay-btn#send-payment` | Styled `<div onclick="...">` instead of `<button>` with no `tabindex` and no `role`. | 2.1.1 Keyboard, 4.1.2 Name, Role, Value | **Keyboard / Possession / Journey check** (`Tab` x20 and `Shift+Tab` x20 never focus `#send-payment`). | **Critical blocker:** mouse clicks succeed, but keyboard-only and voice-activation users cannot finish sending the payment. |
| **4** | `#recipient` (focus styles) | Focus styles strip outline and shadow (`outline-style: none`, `box-shadow: none`, unchanged border color). | 2.4.7 Focus Visible | **Keyboard / computed-style check** before vs after `Tab`. | Keyboard users cannot visually tell focus arrived on `#recipient`. |
| **6** | `#form-error`, `#recipient`, `#amount` | Validation error text renders visually on empty submit, but `#form-error` lacks `role="alert"` / `aria-live` and fields lack `aria-invalid` / `aria-describedby` or focus movement. | 4.1.3 Status Messages | **DOM / status-message check** after empty `submitPayment()`. | Screen readers receive no announcement when submission fails. |

---

## Automated Verification in the Codebase

Each number (`6`, `3`, `3`) is backed by automated assertions in [`agent/tests/test_bank_barriers.py`](../agent/tests/test_bank_barriers.py):

- **Individual barrier proof (1–6):** Paired `test_barrier_<n>_present_in_haunted` and `test_barrier_<n>_repaired_in_fixed` Playwright tests verify all six defects on `?variant=broken` and their fixes on `?variant=fixed`.
- **Exact `3 / 6` scanner coverage proof:** `test_axe_on_the_haunted_page_finds_exactly_the_planted_rules` runs real `axe-core` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) and asserts the returned violations equal **exactly** `AXE_PLANTED = {"label", "color-contrast", "button-name"}`.
- **Proof that repairing only Barrier #1 keeps `axe-core` unchanged:** `test_with_only_barrier_1_repaired_the_keyboard_finishes_the_payment` proves keyboard payment succeeds once `#send-payment` becomes `<button type="submit">`, while `test_axe_on_the_copy_with_only_barrier_1_repaired_finds_the_same_three` confirms `axe-core` still sees only `{label, color-contrast, button-name}`.
- **Fixed variant:** `test_axe_on_the_fixed_page_finds_nothing` asserts zero `axe-core` violations on `?variant=fixed`.

---

## Why the Card Says *"Experience the hidden barrier →"*

- **`6` / `3` / `3`** shows the core Haunted Audit thesis visually: `axe-core` reported 3 violations yet missed the very defect (`#send-payment` `<div>`) that locks a keyboard-only user out of paying.
- Clicking **`Experience the hidden barrier →`** opens **Possession Mode** (`/app/journeys/possession`), where a user or reviewer can navigate the flow with `Tab` / `Enter` or Voice and experience Barrier #1 (`TARGET_NOT_FOCUSABLE`) directly before sending the journey to live agent verification and `/app/fixes`.
