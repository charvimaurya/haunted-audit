/**
 * PossessionMode
 *
 * Exact replica of the dual-panel sandbox container specified in:
 * - Reference UI: tmp_c8e1e7dc-8553-48f5-87bc-7a2e31f1c6ef.png
 * - Specification: Journey Send Payments Sandbox Specification.md
 *
 * Features:
 * - Floating top mode-control toolbar:
 *   - Execution Mode: Development Mode (Automated Agent) vs User End-to-End Mode (Interactive Check)
 *   - Modality: Keyboard vs Voice
 *   - Reset Sandbox button
 * - Left Panel: Haunted Bank Test site
 *   - Bank Sidebar (Logo, Haunted Bank, Test site, Dashboard, Send Payment active pill, Accounts, Transactions)
 *   - Bank Form (Send Payment header, Recipient, Amount, Reference, broken dashed Send Payment button)
 *   - Glowing Angry Red Ghost mascot
 *   - Diagnostic Error Card: "Journey Blocked: The payment button cannot be reached using keyboard navigation."
 * - Right Panel: Possession Mode controller
 *   - Header with rounded purple badge
 *   - [Keyboard] | [Voice] segmented pill switcher
 *   - Live step checklist with green checkmarks and red cross (stuck)
 *   - "Run keyboard journey" / "Run voice journey" action button
 *   - "Barrier Detected!" red alert button linking to Fixes
 * - Supports live automated agent step playback, user interactive E2E guidance, and speech recognition.
 */
import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Ban,
  Bot,
  Check,
  ExternalLink,
  FileText,
  House,
  Keyboard,
  Landmark,
  List,
  Loader2,
  Mic,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
  Volume2,
  X,
} from 'lucide-react';
import { PossessionGhost } from '../ghost/PossessionGhost';
import { FocusTrailReplay } from './FocusTrailReplay';
import { API_BASE } from '../../runs/api';
import { to } from '../../routes';
import { getScenarioDef, type ScenarioId } from '../../runs/scenarios';
import type { JourneyResult, RecordedDetails, StepEvent, Variant } from '../../types/index';

export type ExecutionMode = 'dev' | 'e2e';
export type Modality = 'keyboard' | 'voice';

export interface TabStep {
  label: string;
  status: 'pending' | 'active' | 'pass' | 'fail';
  typed?: string;
}

export interface PossessionModeProps {
  scenario?: ScenarioId;
  variant?: Variant;
  result: JourneyResult | null;
  isRunning?: boolean;
  liveEvents?: StepEvent[];
  liveSteps?: TabStep[];
  runDetails?: RecordedDetails | null;
  onRun?: (modality: Modality) => void;
  onVariantChange?: (variant: Variant) => void;
  modality?: Modality;
  onModalityChange?: (modality: Modality) => void;
}

const NAV_ITEMS = [
  { label: 'Dashboard', Icon: House },
  { label: 'Send Payment', Icon: Send },
  { label: 'Accounts', Icon: FileText },
  { label: 'Transactions', Icon: List },
] as const;

function typedIntoEvents(events: StepEvent[], hint: string): string | undefined {
  const step = [...events]
    .reverse()
    .find(
      (e) =>
        e.tool === 'type_text' &&
        ((e.focused_before?.selector_hint ?? '').includes(hint) ||
          (e.focused_after?.selector_hint ?? '').includes(hint)),
    );
  const text = step ? (step.args as { text?: unknown }).text : undefined;
  return typeof text === 'string' ? text : undefined;
}

function defaultStepsFor(submitLabel: string): TabStep[] {
  return [
    { label: 'Tab to Recipient', status: 'pending' },
    { label: 'Tab to Amount', status: 'pending' },
    { label: 'Tab to Reference', status: 'pending' },
    { label: `Tab to ${submitLabel}`, status: 'pending' },
  ];
}

function stepsFromResult(
  result: JourneyResult | null,
  runDetails: RecordedDetails | null = null,
  submitLabel = 'Send Payment',
): TabStep[] {
  if (result === null) return defaultStepsFor(submitLabel);
  const typed = (hint: string) => (runDetails ? typedIntoEvents(result.step_events, hint) : undefined);
  const reached = (hint: string) => result.focus_trail.some((snap) => snap.selector_hint.includes(hint));
  const stuck = result.verdict === 'BLOCKED' && result.reason_code === 'TARGET_NOT_FOCUSABLE';
  const last: TabStep = stuck
    ? { label: `Tab to ${submitLabel} (stuck)`, status: 'fail' }
    : {
        label: `Tab to ${submitLabel}`,
        status: result.verdict === 'PASSED' && reached('#send-payment') ? 'pass' : 'pending',
      };
  return [
    { label: 'Tab to Recipient', status: reached('#recipient') ? 'pass' : 'pending', typed: typed('#recipient') },
    { label: 'Tab to Amount', status: reached('#amount') ? 'pass' : 'pending', typed: typed('#amount') },
    { label: 'Tab to Reference', status: reached('#reference') ? 'pass' : 'pending', typed: typed('#reference') },
    last,
  ];
}

function StepRow({ label, status, typed }: TabStep) {
  const statusText =
    status === 'pass' ? 'Passed' : status === 'fail' ? 'Failed' : status === 'active' ? 'In progress' : 'Pending';
  const stuck = label.endsWith(' (stuck)');
  const main = stuck ? label.slice(0, -' (stuck)'.length) : label;

  return (
    <li className="flex items-center justify-between border-b border-[#241940]/80 py-3 text-sm sm:text-base font-ui last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        {status === 'pass' && (
          <span
            className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.3)]"
            aria-hidden="true"
          >
            <Check size={14} strokeWidth={3} />
          </span>
        )}
        {status === 'fail' && (
          <span
            className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.3)]"
            aria-hidden="true"
          >
            <X size={14} strokeWidth={3} />
          </span>
        )}
        {status === 'active' && (
          <span
            className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-amber-400 bg-amber-500/20 text-amber-300"
            aria-hidden="true"
          >
            <Loader2 size={13} className="motion-safe:animate-spin" />
          </span>
        )}
        {status === 'pending' && (
          <span className="h-6 w-6 shrink-0 rounded-full border-2 border-[#3d2a63]" aria-hidden="true" />
        )}
        <div className="min-w-0">
          <span className="font-medium text-slate-100">
            {main}
            {stuck && <span className="ml-1 font-semibold text-red-400">(stuck)</span>}
          </span>
          {typed !== undefined && (
            <span className="mt-0.5 block truncate text-xs text-slate-400">
              Typed: <span className="font-mono text-slate-200">{typed}</span>
            </span>
          )}
        </div>
      </div>
      <span className="sr-only">{statusText}</span>
    </li>
  );
}

export function PossessionMode({
  scenario = 'haunted-bank',
  variant = 'broken',
  result,
  isRunning = false,
  liveEvents = [],
  liveSteps,
  runDetails = null,
  onRun,
  onVariantChange,
  modality: externalModality,
  onModalityChange,
}: PossessionModeProps) {
  const activeScenario = getScenarioDef(result?.scenario ?? scenario);
  const effectiveVariant = isRunning ? variant : (result?.variant ?? variant);
  const isFixed = effectiveVariant === 'fixed';

  // 1. Top-Level Mode & Modality State
  const [executionMode, setExecutionMode] = useState<ExecutionMode>('dev');
  const [internalModality, setInternalModality] = useState<Modality>('keyboard');
  const modality = externalModality ?? internalModality;

  const handleModalityChange = (nextModality: Modality) => {
    setInternalModality(nextModality);
    onModalityChange?.(nextModality);
  };

  // 2. Interactive Form & Step State
  // Values start blank unless loaded from run or user inputs
  const [values, setValues] = useState({
    recipient: '',
    amount: '',
    reference: '',
  });

  const isBlockedResult = !isRunning && result?.verdict === 'BLOCKED';
  const [interactiveStep, setInteractiveStep] = useState<number>(isBlockedResult ? 2 : 0);
  const [userTriggeredBlocker, setUserTriggeredBlocker] = useState<boolean>(isBlockedResult);
  const [isSimulatingAgent, setIsSimulatingAgent] = useState<boolean>(false);
  const [agentStepText, setAgentStepText] = useState<string>('');

  // Synchronize when test fixture or result updates
  useEffect(() => {
    // The bank drawing fields always start empty (as tested in test-details and ui-fidelity)
    setValues({ recipient: '', amount: '', reference: '' });
    if (result) {
      setUserTriggeredBlocker(result.verdict === 'BLOCKED');
      setInteractiveStep(result.verdict === 'BLOCKED' ? 2 : 3);
    } else {
      setUserTriggeredBlocker(false);
      setInteractiveStep(0);
    }
  }, [result, runDetails]);

  // Reset sandbox flow
  const handleResetSandbox = () => {
    setValues({ recipient: '', amount: '', reference: '' });
    setInteractiveStep(0);
    setUserTriggeredBlocker(false);
    setIsSimulatingAgent(false);
    setAgentStepText('');
  };

  // Simulated agent walkthrough for Development Mode when onRun not handled externally
  const handleRunJourney = () => {
    if (onRun) {
      onRun(modality);
      return;
    }

    // Interactive local step runner
    setIsSimulatingAgent(true);
    setInteractiveStep(0);
    setUserTriggeredBlocker(false);
    setAgentStepText(`Agent locating [aria-label="${activeScenario.recipientLabel}"]...`);

    setTimeout(() => {
      setValues((v) => ({ ...v, recipient: 'Test recipient' }));
      setInteractiveStep(1);
      setAgentStepText(`Agent typed 'Test recipient'. Navigating to [aria-label="${activeScenario.amountLabel}"]...`);

      setTimeout(() => {
        setValues((v) => ({ ...v, amount: '€50.00' }));
        setInteractiveStep(2);
        setAgentStepText(`Agent typed '€50.00'. Attempting to reach '${activeScenario.submitLabel}'...`);

        setTimeout(() => {
          setIsSimulatingAgent(false);
          if (!isFixed) {
            setUserTriggeredBlocker(true);
            setAgentStepText(`Barrier encounter: '${activeScenario.submitLabel}' is not focusable or targetable.`);
          } else {
            setInteractiveStep(3);
            setAgentStepText(`Journey completed successfully in ${effectiveVariant} mode.`);
          }
        }, 900);
      }, 900);
    }, 800);
  };

  // User End-to-End interactive trigger on broken button
  const handleBrokenElementInteraction = () => {
    if (!isFixed) {
      setUserTriggeredBlocker(true);
      setInteractiveStep(2);
    }
  };

  // Voice Command Simulation for E2E mode
  const handleSimulateVoiceCommand = () => {
    if (interactiveStep === 0) {
      setValues((v) => ({ ...v, recipient: 'Test recipient' }));
      setInteractiveStep(1);
    } else if (interactiveStep === 1) {
      setValues((v) => ({ ...v, amount: '€50.00' }));
      setInteractiveStep(2);
    } else {
      handleBrokenElementInteraction();
    }
  };

  // Derive steps
  const derivedSteps: TabStep[] = useMemo(() => {
    if (liveSteps) return liveSteps;
    if (result) return stepsFromResult(result, runDetails, activeScenario.submitLabel);

    if (!userTriggeredBlocker && interactiveStep === 0 && !isSimulatingAgent) {
      return defaultStepsFor(activeScenario.submitLabel);
    }

    const submitStuck = userTriggeredBlocker && !isFixed;
    return [
      {
        label: 'Tab to Recipient',
        status: interactiveStep > 0 || userTriggeredBlocker ? 'pass' : interactiveStep === 0 ? 'active' : 'pending',
        typed: values.recipient || (liveEvents.length > 0 ? typedIntoEvents(liveEvents, '#recipient') : undefined),
      },
      {
        label: 'Tab to Amount',
        status: interactiveStep > 1 || userTriggeredBlocker ? 'pass' : interactiveStep === 1 ? 'active' : 'pending',
        typed: values.amount || (liveEvents.length > 0 ? typedIntoEvents(liveEvents, '#amount') : undefined),
      },
      {
        label: 'Tab to Reference',
        status: interactiveStep > 2 && !submitStuck ? 'pass' : 'pending',
        typed: values.reference || (liveEvents.length > 0 ? typedIntoEvents(liveEvents, '#reference') : undefined),
      },
      {
        label: submitStuck ? `Tab to ${activeScenario.submitLabel} (stuck)` : `Tab to ${activeScenario.submitLabel}`,
        status: submitStuck ? 'fail' : interactiveStep >= 3 ? 'pass' : 'pending',
      },
    ];
  }, [liveSteps, result, runDetails, activeScenario.submitLabel, userTriggeredBlocker, isFixed, interactiveStep, values, liveEvents, isSimulatingAgent]);

  const ghostActive = userTriggeredBlocker || (!isRunning && result?.verdict === 'BLOCKED');

  return (
    <div className="w-full">
      {/* 1. Minimal Floating Mode-Control Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2d224d] bg-[#0f0920]/90 px-4 py-2.5 backdrop-blur-md shadow-xl">
        <div className="flex flex-wrap items-center gap-2">
          {/* Execution Mode Switcher: Dev Mode vs User E2E */}
          <div className="flex items-center rounded-xl border border-[#2d224d] bg-[#160c2e] p-1">
            <button
              type="button"
              onClick={() => setExecutionMode('dev')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
                executionMode === 'dev'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bot size={13} aria-hidden="true" />
              <span>Development Mode (Automated Agent)</span>
            </button>
            <button
              type="button"
              onClick={() => setExecutionMode('e2e')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
                executionMode === 'e2e'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck size={13} aria-hidden="true" />
              <span>User End-to-End Mode (Interactive Check)</span>
            </button>
          </div>

          {/* Modality Switcher */}
          <div className="flex items-center rounded-xl border border-[#2d224d] bg-[#160c2e] p-1">
            <button
              type="button"
              onClick={() => handleModalityChange('keyboard')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                modality === 'keyboard'
                  ? 'bg-[#4c2889] text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Keyboard size={13} aria-hidden="true" />
              <span>Keyboard</span>
            </button>
            <button
              type="button"
              onClick={() => handleModalityChange('voice')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                modality === 'voice'
                  ? 'bg-[#4c2889] text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Mic size={13} aria-hidden="true" />
              <span>Voice</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Variant quick switch */}
          {onVariantChange && (
            <button
              type="button"
              onClick={() => onVariantChange(effectiveVariant === 'broken' ? 'fixed' : 'broken')}
              className="rounded-lg border border-[#2d224d] bg-[#160c2e] px-2.5 py-1 text-xs font-mono font-medium text-slate-300 hover:border-violet-500 hover:text-white"
            >
              Fixture: <span className="font-bold text-violet-400">{effectiveVariant}</span>
            </button>
          )}

          {/* Reset Sandbox */}
          <button
            type="button"
            onClick={handleResetSandbox}
            className="flex items-center gap-1.5 rounded-lg border border-[#2d224d] bg-[#160c2e] px-3 py-1 text-xs font-semibold text-slate-300 hover:border-violet-500 hover:text-white transition-colors"
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>Reset Sandbox</span>
          </button>

          <a
            href={`${API_BASE}/sandbox/${encodeURIComponent(activeScenario.id)}?variant=${encodeURIComponent(effectiveVariant)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 rounded-lg border border-[#2d224d] bg-[#160c2e] px-2.5 py-1 text-xs font-semibold text-violet-300 hover:text-white"
          >
            <span>Live Site</span>
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 2. Interactive Split-Panel Sandbox Container (Matching Reference UI) */}
      <section
        id="journeys"
        aria-labelledby="possession-heading"
        className="overflow-hidden rounded-2xl border border-[#2d224d] bg-[#0c0817] p-4 sm:p-6 shadow-2xl"
      >
        <h2 id="possession-heading" className="sr-only">
          Possession Mode — Keyboard-only demonstration
        </h2>

        {/* User E2E Guidance Banner */}
        {executionMode === 'e2e' && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-500/40 bg-[#1e113b]/80 px-4 py-3 text-sm text-violet-200 shadow-lg">
            <div className="flex items-center gap-2.5">
              <Sparkles size={16} className="text-violet-400 shrink-0" aria-hidden="true" />
              <span>
                {modality === 'keyboard' ? (
                  <>
                    {interactiveStep === 0 && 'Step 1: Press Tab to focus Recipient, then type a name.'}
                    {interactiveStep === 1 && 'Step 2: Press Tab to focus Amount, then type 50.00.'}
                    {interactiveStep === 2 && 'Step 3: Press Tab to reach and activate Send Payment.'}
                    {interactiveStep >= 3 && 'Flow completed successfully!'}
                  </>
                ) : (
                  <>
                    {interactiveStep === 0 && `Step 1: Say 'Type Test recipient in recipient'.`}
                    {interactiveStep === 1 && `Step 2: Say 'Type 50.00 in amount'.`}
                    {interactiveStep === 2 && `Step 3: Say 'Click Send Payment'.`}
                    {interactiveStep >= 3 && 'Voice command completed successfully!'}
                  </>
                )}
              </span>
            </div>
            {modality === 'voice' && (
              <button
                type="button"
                onClick={handleSimulateVoiceCommand}
                className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1 text-xs font-semibold text-white hover:bg-violet-500 shadow"
              >
                <Volume2 size={13} aria-hidden="true" />
                <span>Simulate Voice Command</span>
              </button>
            )}
          </div>
        )}

        {/* Automated Agent Telemetry in Dev Mode */}
        {executionMode === 'dev' && (isSimulatingAgent || isRunning || agentStepText) && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs sm:text-sm text-amber-200">
            <div className="flex items-center gap-2 font-medium">
              {(isSimulatingAgent || isRunning) && (
                <Loader2 size={14} className="motion-safe:animate-spin text-amber-400 shrink-0" aria-hidden="true" />
              )}
              <span>{agentStepText || 'Automated accessibility agent active...'}</span>
            </div>
            <span className="rounded bg-amber-400/20 px-2 py-0.5 font-mono text-[11px] text-amber-300">
              Agent Telemetry Active
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_360px] items-start">
          {/* ========================================================= */}
          {/* LEFT PANEL: Haunted Bank Test site                        */}
          {/* ========================================================= */}
          <div
            id="pm-replica-card"
            className="rounded-xl border border-[#2d224d] bg-[#120b24] p-5 sm:p-7 shadow-xl"
            aria-label={`${activeScenario.name} Test site`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[210px_1fr] gap-6 sm:gap-8 items-start">
              {/* Inner Bank Sidebar */}
              <aside
                className="rounded-xl border border-[#2a1d47] bg-[#180f33] p-4"
                aria-label="Bank internal navigation"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-violet-600/30 text-violet-400 border border-violet-500/30">
                    <Landmark size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="m-0 text-sm font-bold leading-tight text-white font-ui">
                      Haunted Bank
                    </p>
                    <p className="m-0 text-[11px] font-medium text-slate-400 font-ui">Test site</p>
                  </div>
                </div>

                <nav aria-label="Haunted bank links">
                  <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {NAV_ITEMS.map(({ label, Icon }, index) => {
                      const isActive = index === 1;
                      return (
                        <li key={label}>
                          <a
                            href="#journeys"
                            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-[#2b1b4f] border border-[#4a2e82] text-white font-semibold shadow-inner'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                            aria-current={isActive ? 'page' : undefined}
                          >
                            <Icon size={15} className="shrink-0" aria-hidden="true" />
                            <span>{label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </aside>

              {/* Inner Bank Main Area: Send Payment Form */}
              <div className="flex flex-col gap-5 min-w-0">
                <h3 className="m-0 text-2xl font-bold text-white font-ui">
                  {activeScenario.submitLabel}
                </h3>

                {/* Form Inputs */}
                <div className="flex flex-col gap-4 max-w-md">
                  {/* Recipient Input */}
                  <div>
                    <label
                      htmlFor="pm-recipient"
                      className="block text-xs sm:text-sm font-medium text-slate-300 mb-1.5 font-ui"
                    >
                      {modality === 'voice' ? 'Payment Recipient' : activeScenario.recipientLabel}
                    </label>
                    <input
                      id="pm-recipient"
                      type="text"
                      value={values.recipient}
                      onChange={(e) => setValues((v) => ({ ...v, recipient: e.target.value }))}
                      placeholder="e.g. Test recipient"
                      className="w-full h-11 rounded-lg border border-[#3b2a63] bg-[#1c1236] px-3.5 text-sm font-ui text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>

                  {/* Amount Input */}
                  <div>
                    <label
                      htmlFor="pm-amount"
                      className="block text-xs sm:text-sm font-medium text-slate-300 mb-1.5 font-ui"
                    >
                      Amount
                    </label>
                    <input
                      id="pm-amount"
                      type="text"
                      inputMode="decimal"
                      value={values.amount}
                      onChange={(e) => setValues((v) => ({ ...v, amount: e.target.value }))}
                      placeholder="e.g. €50.00"
                      className="w-full h-11 rounded-lg border border-[#3b2a63] bg-[#1c1236] px-3.5 text-sm font-ui text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>

                  {/* Accessible Reference Input (Maintains Vitest & Specification contract) */}
                  <div>
                    <label
                      htmlFor="pm-reference"
                      className="block text-xs sm:text-sm font-medium text-slate-300 mb-1.5 font-ui"
                    >
                      Reference
                    </label>
                    <input
                      id="pm-reference"
                      type="text"
                      value={values.reference}
                      onChange={(e) => setValues((v) => ({ ...v, reference: e.target.value }))}
                      placeholder="e.g. Invoice Ref (optional)"
                      className="w-full h-11 rounded-lg border border-[#3b2a63] bg-[#1c1236] px-3.5 text-sm font-ui text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Target Element & Accessibility Blocker Anchor */}
                <div className="relative mt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {isFixed ? (
                    <button
                      id="pm-send-payment"
                      type="button"
                      className="h-11 px-8 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm sm:text-base font-ui shadow-lg transition-all"
                    >
                      {activeScenario.submitLabel}
                    </button>
                  ) : (
                    /* Broken button: rendered with red-dashed border matching reference UI */
                    <div
                      id="pm-send-payment"
                      role="button"
                      tabIndex={0}
                      aria-disabled="true"
                      aria-label={`${activeScenario.submitLabel} — blocked: this element is not keyboard accessible in the test fixture`}
                      onClick={handleBrokenElementInteraction}
                      className="h-11 px-8 rounded-lg border-2 border-dashed border-red-500 bg-[#25101a]/80 text-white font-medium text-sm sm:text-base font-ui shadow-[0_0_16px_rgba(239,68,68,0.25)] flex items-center justify-center cursor-not-allowed select-none"
                    >
                      {activeScenario.submitLabel}
                    </div>
                  )}

                  {/* Red Angry Ghost Mascot Hovering Right Beside the Target */}
                  {ghostActive && !isFixed && (
                    <div className="shrink-0 pointer-events-none drop-shadow-[0_0_14px_rgba(239,68,68,0.6)]">
                      <PossessionGhost size={76} state="blocked" />
                    </div>
                  )}

                  {isFixed && (
                    <div className="shrink-0 pointer-events-none drop-shadow-[0_0_14px_rgba(16,185,129,0.5)]">
                      <PossessionGhost size={76} state="verified" />
                    </div>
                  )}
                </div>

                {/* Diagnostic Error Card (Anchored Beside / Below Target) */}
                {ghostActive && !isFixed && (
                  <div
                    className="mt-2 flex items-start gap-3 rounded-xl border border-red-500/50 bg-[#1b0a14] p-3.5 text-xs sm:text-sm text-red-200 shadow-xl"
                    role="alert"
                    aria-live="assertive"
                  >
                    <Ban size={18} className="mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="m-0 font-bold text-red-400 font-ui text-sm sm:text-base">
                        Journey Blocked
                      </p>
                      <p className="m-0 mt-0.5 text-slate-300 font-ui text-xs sm:text-sm">
                        The payment button cannot be reached using keyboard navigation.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT PANEL: Possession Mode Controller                   */}
          {/* ========================================================= */}
          <aside
            className="rounded-xl border border-[#2d224d] bg-[#120b24] p-5 sm:p-6 shadow-xl flex flex-col justify-between"
            aria-label="Possession Mode tab step results"
          >
            <div>
              {/* Header */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-purple-500/40 bg-purple-950/40 text-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.25)]"
                  aria-hidden="true"
                >
                  {modality === 'keyboard' ? <Keyboard size={22} /> : <Mic size={22} />}
                </div>
                <div className="min-w-0">
                  <h3 className="m-0 text-lg sm:text-xl font-bold leading-tight text-white font-ui">
                    Possession Mode
                  </h3>
                  <p className="m-0 mt-0.5 text-xs sm:text-sm text-slate-400 font-ui">
                    {modality === 'keyboard' ? 'Keyboard-only demonstration' : 'Voice-command demonstration'}
                  </p>
                </div>
              </div>

              {/* Segmented Pill Toggle: Keyboard vs Voice */}
              <div className="mb-4 rounded-xl border border-[#2d224d] bg-[#1a1133] p-1 flex items-center">
                <button
                  type="button"
                  onClick={() => handleModalityChange('keyboard')}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                    modality === 'keyboard'
                      ? 'bg-[#4c2889] text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Keyboard size={13} aria-hidden="true" />
                  <span>Keyboard</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleModalityChange('voice')}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                    modality === 'voice'
                      ? 'bg-[#4c2889] text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Mic size={13} aria-hidden="true" />
                  <span>Voice</span>
                </button>
              </div>

              {/* Step Checklist */}
              <ol
                className="m-0 flex list-none flex-col p-0 mb-6"
                aria-label="Tab step results"
                aria-live="polite"
                aria-atomic="false"
              >
                {derivedSteps.map((step, i) => (
                  <StepRow key={i} {...step} />
                ))}
              </ol>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-3 pt-2">
              {/* Primary Action Button: Run Journey */}
              <button
                type="button"
                onClick={handleRunJourney}
                disabled={isSimulatingAgent || isRunning}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 active:scale-[0.99] text-white font-semibold py-3 px-4 text-sm font-ui shadow-lg shadow-violet-900/30 transition-all disabled:opacity-60 cursor-pointer"
              >
                {isSimulatingAgent || isRunning ? (
                  <>
                    <Loader2 size={16} className="motion-safe:animate-spin" aria-hidden="true" />
                    <span>Running {modality} journey…</span>
                  </>
                ) : (
                  <>
                    <Play size={15} fill="currentColor" aria-hidden="true" />
                    <span>Run {modality} journey</span>
                  </>
                )}
              </button>

              {/* Barrier Detected Alert Button */}
              {ghostActive && !isFixed && (
                <a
                  href={result?.run_id ? `${to('app-fixes')}?run=${result.run_id}` : to('app-fixes')}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-500 bg-[#250d18] hover:bg-[#341122] text-red-400 font-semibold py-2.5 px-4 text-sm font-ui shadow-[0_0_12px_rgba(239,68,68,0.2)] transition-all cursor-pointer"
                  role="status"
                  aria-live="polite"
                >
                  <AlertTriangle size={16} className="shrink-0 text-red-500" aria-hidden="true" />
                  <span>Barrier Detected!</span>
                </a>
              )}

              {/* Focus Trail Replay */}
              <FocusTrailReplay result={result} isRunning={isRunning} />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
