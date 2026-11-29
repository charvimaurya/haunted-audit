# Feature Specification: Journey Send Payments — Dual-Mode Accessibility Sandbox

## 1. Overview & Layout Requirements
* **Page Scope:** Strip out all global/page header sections on the **Journey Send Payments** page. The viewport must render **only** the interactive payment sandbox container and a minimal, floating mode-control toolbar.
* **Core Purpose:** Allow users to test and inspect the "Send Payments" user journey in two distinct execution modes:
  1. **Development Mode (Automated Agent):** Watch an automated agent execute the payment flow step-by-step.
  2. **User End-to-End Mode (Manual Accessibility Check):** Manually operate the payment flow using **Keyboard** or **Voice** controls to experience accessibility barriers firsthand.

---

## 2. Top-Level State & Controls
Create a clean floating control bar (pinned to the top or corner of the sandbox) managing the following states:

* `executionMode`: `'dev' | 'e2e'` (Default: `'dev'`)
* `modality`: `'keyboard' | 'voice'` (Applies to both agent visualization and user E2E guidance)
* `currentStepIndex`: `number`
* `blockerState`: `{ isBlocked: boolean; stepId: string | null; targetRect: DOMRect | null }`
* **Controls:**
  * Mode Toggle: **Development Mode** vs. **User End-to-End Mode**
  * Modality Toggle: **Keyboard** vs. **Voice**
  * **Reset Sandbox** button (clears form inputs, resets step index, and dismisses any active error overlays).

---

## 3. Mode 1: Development Mode (Automated Agent Execution)
In this mode, the user is a passive observer watching how an automated agent interacts with the UI.

1. **Input Lock:** Disable direct human mouse/keyboard interaction inside the payment sandbox (`pointer-events: none` / `inert`) so the user cannot interrupt the agent.
2. **Automated Execution Loop:**
   * Step through the Send Payments flow automatically with realistic delays (e.g., `800ms–1200ms` per action).
   * Render a **virtual agent cursor / focus indicator** that visibly moves to each target field or button before interacting.
   * Populate fields automatically (e.g., typing `"Emmanuel"` into the Recipient input, entering an amount, etc.).
3. **Agent Telemetry Panel / Toast:**
   * Display a live status overlay showing the agent's current action and underlying accessibility tree inspection (e.g., *"Agent focusing `[aria-label='Recipient']`..."*, *"Agent typing 'Emmanuel'..."*, or flagging when an element lacks proper semantics).

---

## 4. Mode 2: User End-to-End Mode (Interactive Accessibility Check)
In this mode, the user operates the payment sandbox themselves using either **Keyboard** or **Voice** navigation.

### A. Assisted Guidance Prompts (Keyboard & Voice)
At every active step in the journey, display a clear instruction banner telling the user what action to perform next based on the selected modality:

* **When `modality === 'keyboard'`:**
  * Show exact keyboard instructions for the current step (e.g., *"Press `Tab` to focus the Recipient field, then type `Emmanuel`"* or *"Press `Enter` to continue"*).
* **When `modality === 'voice'`:**
  * Mirror the keyboard flow using spoken commands. Display the exact phrase the user should say (e.g., *"Say: 'Type the name Emmanuel in recipient'"* or *"Say: 'Click Send Payment'"*).
  * **Voice Input Implementation:** Support browser speech recognition (`window.SpeechRecognition || window.webkitSpeechRecognition`) AND include a **"Simulate Voice Command"** button next to the prompt so users without microphone access can still trigger the exact voice step.

### B. The "Red Ghost" Accessibility Blocker
If the user reaches a step in the journey that is marked as **broken** (containing an accessibility defect), the flow must immediately halt and trigger the **Red Ghost**:

1. **Immediate Execution Freeze:**
   * Stop the user from progressing further in the journey. Block subsequent keystrokes, clicks, or voice actions inside the sandbox until resolved or reset.
2. **Red Ghost Visual Overlay:**
   * Calculate the exact bounding box (`getBoundingClientRect()`) of the broken DOM element (using a top-level Portal and `ResizeObserver` so parent `overflow: hidden` styles do not clip it).
   * Render a translucent **Red Ghost highlight** (`rgba(239, 68, 68, 0.25)` background with a pulsing `2px solid #EF4444` border) directly over the broken element.
3. **Diagnostic Error Callout:**
   * Anchor a diagnostic card right next to the Red Ghost explaining:
     * **Where** the error occurred (component/element selector).
     * **Why** it broke for Keyboard or Voice users (e.g., *"Unfocusable `<div>` used as a button: missing `role='button'` and `tabindex='0'`"* or *"Missing accessible name: Voice control cannot target 'Recipient' field"*).
     * **WCAG Reference** (e.g., *WCAG 2.1.1 Keyboard* or *WCAG 4.1.2 Name, Role, Value*).
   * Include a **"Reset Flow"** button (and optionally a **"Simulated Fix / Bypass"** toggle if the user wants to see how the fixed element behaves).

---

## 5. Data Model for Journey Steps
Structure the Send Payments flow as a declarative array of steps so both **Development Mode** and **User End-to-End Mode** share the exact same journey definition:

```typescript
export interface AccessibilityDefect {
  isBroken: boolean;
  errorType: 'MISSING_LABEL' | 'KEYBOARD_TRAP' | 'NO_SEMANTIC_ROLE' | 'BROKEN_FOCUS_ORDER';
  title: string;
  explanation: string;
  wcagRule: string;
  elementSelector: string;
}

export interface PaymentJourneyStep {
  id: string;
  stepNumber: number;
  targetSelector: string;
  actionType: 'INPUT' | 'CLICK' | 'SELECT';
  sampleValue?: string; // e.g., "Emmanuel"
  guidance: {
    keyboard: string;   // e.g., "Press Tab to focus Recipient, then type 'Emmanuel'"
    voice: string;      // e.g., "Say: 'Type the name Emmanuel in recipient'"
  };
  agentLogText: string; // e.g., "Agent locating Recipient field and entering 'Emmanuel'"
  defect?: AccessibilityDefect;
}
```

---

## 6. Example Journey Sequence (Send Payments)
1. **Step 1 — Recipient Input (Working):**
   * *Keyboard Prompt:* "Press `Tab` to focus Recipient, then type `Emmanuel`."
   * *Voice Prompt:* "Say: 'Type the name Emmanuel in recipient'."
2. **Step 2 — Amount Input (Working):**
   * *Keyboard Prompt:* "Press `Tab` to focus Amount, then type `250`."
   * *Voice Prompt:* "Say: 'Type 250 in amount'."
3. **Step 3 — Confirm / Send Button (Broken Accessibility Step):**
   * *Keyboard Prompt:* "Press `Tab` to focus 'Send Payment' and press `Enter`."
   * *Voice Prompt:* "Say: 'Click Send Payment'."
   * *Expected Behavior:* Because the button is implemented as a non-semantic `<div onClick={...}>` without `tabindex` or `role="button"`, attempting to focus/activate it via Keyboard or Voice **triggers the Red Ghost** over the button, freezes interaction, and displays the accessibility error report.

---

## 7. Implementation Checklist for AI
- [ ] Remove all header elements from the Journey Send Payments page; render full-height sandbox only.
- [ ] Build the mode switcher (`Development Mode` vs. `User End-to-End Mode`) and modality switcher (`Keyboard` vs. `Voice`).
- [ ] Implement automated agent runner with virtual cursor and action telemetry for `Development Mode`.
- [ ] Implement step-by-step Keyboard and Voice guidance prompts (with Web Speech API + fallback "Simulate Voice" button) for `User End-to-End Mode`.
- [ ] Build the Portal-based **Red Ghost** overlay + diagnostic error card that locks user progression whenever a broken step is encountered.