/**
 * PossessionMode
 *
 * Dual-panel accessibility sandbox supporting:
 * 1. Automated Agent Mode (real Playwright keyboard /runs and voice /voice-runs checks).
 * 2. Manual E2E Mode (human keyboard Tab/Enter and voice command / simulation checks with
 *    authentic DOM barriers and Red Ghost blocker overlay).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Ban,
  Check,
  ExternalLink,
  FileText,
  House,
  Keyboard,
  Landmark,
  List,
  Loader2,
  Mic,
  MicOff,
  // Pencil,
  Play,
  RotateCcw,
  Send,
  // UserCheck,
  // Bot,
  X,
} from 'lucide-react';
import { PossessionGhost } from '../ghost/PossessionGhost';
// import { FocusTrailReplay } from './FocusTrailReplay';
import { detailsProblems, formatAmount, type DetailErrors, type DetailField } from './TestDetailsForm';
import { API_BASE } from '../../runs/api';
import type { ApiStatus } from '../../runs/runContext';
// import { to } from '../../routes';
import { getScenarioDef, SCENARIOS, type ScenarioId } from '../../runs/scenarios';
import type { VoiceInputSource } from '../../voice/interpretVoiceCommand';
import { type VoiceRunState } from '../../voice/useVoiceRun';
import type {
  AgentMode,
  JourneyResult,
  RecordedDetails,
  StepEvent,
  TestDetails,
  Variant,
} from '../../types/index';

export type Modality = 'keyboard' | 'voice';
export type ExecutionMode = 'agent' | 'e2e';

export interface TabStep {
  label: string;
  sublabel?: string;
  status: 'pending' | 'active' | 'pass' | 'fail';
  typed?: string;
}

export interface SpeechControl {
  supported: boolean;
  listening: boolean;
  heard: string;
  error: string | null;
  start: () => void;
  stop: () => void;
}

export interface PossessionModeProps {
  scenario?: ScenarioId;
  onScenarioChange?: (scenario: ScenarioId) => void;
  variant?: Variant;
  onVariantChange?: (variant: Variant) => void;
  agentMode?: AgentMode;
  onAgentModeChange?: (mode: AgentMode) => void;
  executionMode?: ExecutionMode;
  onExecutionModeChange?: (mode: ExecutionMode) => void;
  apiStatus?: ApiStatus;
  result: JourneyResult | null;
  isRunning?: boolean;
  liveEvents?: StepEvent[];
  liveSteps?: TabStep[];
  runDetails?: RecordedDetails | null;
  details?: TestDetails;
  onDetailsChange?: (next: TestDetails) => void;
  onRun?: (modality: Modality) => void;
  onReset?: () => void;
  modality?: Modality;
  onModalityChange?: (modality: Modality) => void;
  autoOpenSandbox?: boolean;
  onAutoOpenSandboxChange?: (open: boolean) => void;
  voiceCommandText?: string;
  onVoiceCommandTextChange?: (text: string, source: VoiceInputSource) => void;
  voiceInputSource?: VoiceInputSource;
  lastSpeechCommand?: { text: string; seq: number } | null;
  voiceRun?: VoiceRunState;
  voiceSpeech?: SpeechControl;
  voiceNotice?: string | null;
  onBrokenAutoRedirect?: () => Promise<void> | void;
  autoRedirecting?: boolean;
  autoRedirectError?: string | null;
}

interface E2EBlocker {
  code: 'TARGET_NOT_FOCUSABLE' | 'MISSING_LABEL' | 'NO_ACTIVATION';
  target: 'amount' | 'submit';
  title: string;
  reason: string;
  wcag: string;
  selector: string;
}

const NAV_ICONS = [House, Send, FileText, List] as const;

/* Automated Agent mode helpers commented out for manual-only Possession Mode
const VOICE_SOURCE_LABEL: Record<VoiceInputSource, string> = {
  typed: 'voice-command simulation',
  speech: 'browser speech recognition (Chrome)',
};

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

function defaultKeyboardSteps(submitLabel: string): TabStep[] {
  return [
    { label: 'Tab to Recipient', status: 'pending' },
    { label: 'Tab to Amount', status: 'pending' },
    { label: 'Tab to Reference', status: 'pending' },
    { label: `Tab to ${submitLabel}`, status: 'pending' },
  ];
}

function stepsFromKeyboardResult(
  result: JourneyResult | null,
  runDetails: RecordedDetails | null = null,
  submitLabel = 'Send Payment',
): TabStep[] {
  if (result === null) return defaultKeyboardSteps(submitLabel);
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

function liveKeyboardSteps(events: StepEvent[], submitLabel: string): TabStep[] {
  const reached = (hint: string) =>
    events.some(
      (e) =>
        (e.focused_after?.selector_hint ?? '').includes(hint) ||
        (e.focused_before?.selector_hint ?? '').includes(hint),
    );
  const typed = (hint: string) => typedIntoEvents(events, hint);
  const rec = reached('#recipient');
  const amt = reached('#amount');
  const ref = reached('#reference');
  return [
    { label: 'Tab to Recipient', status: rec ? 'pass' : 'active', typed: typed('#recipient') },
    { label: 'Tab to Amount', status: amt ? 'pass' : rec ? 'active' : 'pending', typed: typed('#amount') },
    { label: 'Tab to Reference', status: ref ? 'pass' : amt ? 'active' : 'pending', typed: typed('#reference') },
    { label: `Tab to ${submitLabel}`, status: reached('#send-payment') ? 'pass' : ref ? 'active' : 'pending' },
  ];
}

function voiceStepsFromState(
  voiceCommandText: string,
  voiceRun: VoiceRunState | undefined,
  submitLabel: string,
): TabStep[] {
  const commands = commandsFrom(voiceCommandText);
  const runSteps = voiceRun?.steps ?? [];
  const running = voiceRun?.phase === 'running';

  // If speech recognition ran steps without filling commandText directly, show real runner steps.
  if (commands.length === 0 && runSteps.length > 0) {
    return runSteps.map((match) => ({
      label: match.message,
      sublabel:
        match.outcome === 'done'
          ? undefined
          : match.element?.tag
            ? `Element: <${match.element.tag}>`
            : undefined,
      status: match.outcome === 'done' ? 'pass' : 'fail',
    }));
  }

  if (commands.length === 0) {
    return [
      { label: 'Enter Recipient & Amount, or speak with Push to talk', status: 'pending' },
      { label: 'Voice runner resolves each control by accessible label/role', status: 'pending' },
      { label: `Activate ${submitLabel} by button name`, status: 'pending' },
    ];
  }

  return commands.map((cmd, idx) => {
    const match = runSteps[idx];
    if (match) {
      if (match.outcome === 'done') {
        return { label: `Say "${cmd}"`, status: 'pass' };
      }
      const tagHint = match.element?.tag ? ` (<${match.element.tag}>)` : '';
      return {
        label: `Say "${cmd}"`,
        sublabel: `${match.message || 'Control not reachable by accessible name'}${tagHint}`,
        status: 'fail',
      };
    }
    if (running && idx === runSteps.length) {
      return { label: `Say "${cmd}"`, status: 'active' };
    }
    return { label: `Say "${cmd}"`, status: 'pending' };
  });
}
*/

function StepRow({ label, sublabel, status, typed }: TabStep) {
  const statusText =
    status === 'pass' ? 'Passed' : status === 'fail' ? 'Failed' : status === 'active' ? 'In progress' : 'Pending';
  const stuck = label.endsWith(' (stuck)');
  const main = stuck ? label.slice(0, -' (stuck)'.length) : label;

  return (
    <li className="flex items-start justify-between border-b border-[#241940]/80 py-2.5 text-sm font-ui last:border-b-0">
      <div className="flex items-start gap-3 min-w-0">
        {status === 'pass' && (
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.3)]"
            aria-hidden="true"
          >
            <Check size={14} strokeWidth={3} />
          </span>
        )}
        {status === 'fail' && (
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.3)]"
            aria-hidden="true"
          >
            <X size={14} strokeWidth={3} />
          </span>
        )}
        {status === 'active' && (
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-amber-400 bg-amber-500/20 text-amber-300"
            aria-hidden="true"
          >
            <Loader2 size={13} className="motion-safe:animate-spin" />
          </span>
        )}
        {status === 'pending' && (
          <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full border-2 border-[#3d2a63]" aria-hidden="true" />
        )}
        <div className="min-w-0">
          <span className="font-medium text-slate-100 break-words">
            {main}
            {stuck && <span className="ml-1 font-semibold text-red-400">(stuck)</span>}
          </span>
          {sublabel && (
            <span className="mt-0.5 block text-xs font-medium text-red-400 break-words">{sublabel}</span>
          )}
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
  onScenarioChange,
  variant = 'broken',
  onVariantChange,
  // agentMode = 'scripted',
  // onAgentModeChange,
  // executionMode: externalExecMode,
  // onExecutionModeChange,
  apiStatus = 'online',
  // result,
  // isRunning = false,
  // liveEvents = [],
  // liveSteps,
  // runDetails = null,
  details,
  onDetailsChange,
  // onRun,
  onReset,
  modality: externalModality,
  onModalityChange,
  // autoOpenSandbox = true,
  // onAutoOpenSandboxChange,
  // voiceCommandText = '',
  // onVoiceCommandTextChange,
  // voiceInputSource = 'typed',
  lastSpeechCommand = null,
  // voiceRun,
  voiceSpeech,
  voiceNotice,
  onBrokenAutoRedirect,
  autoRedirecting = false,
  autoRedirectError = null,
}: PossessionModeProps) {
  const activeScenario = getScenarioDef(scenario);
  // const activeResult =
  //   externalModality === 'voice' && voiceRun?.phase === 'finished' && voiceRun.result
  //     ? voiceRun.result
  //     : result;
  const effectiveVariant = variant;
  const isFixed = effectiveVariant === 'fixed';

  const [internalModality, setInternalModality] = useState<Modality>('keyboard');
  const modality = externalModality ?? internalModality;

  // Manual-only Possession Mode (automated agent mode commented out)
  const isManual = true;
  // const [internalExecMode, setInternalExecMode] = useState<ExecutionMode>('agent');
  // const executionMode = externalExecMode ?? internalExecMode;
  // const isManual = executionMode === 'e2e';

  const [localValues, setLocalValues] = useState<TestDetails>({ recipient: '', amount: '', reference: '' });
  const formValues = details ?? localValues;
  const setFormValues = (next: TestDetails) => {
    if (onDetailsChange) onDetailsChange(next);
    else setLocalValues(next);
  };

  const [errors, setErrors] = useState<DetailErrors>({});
  // const [editingVoice, setEditingVoice] = useState(false);
  const [speechUnavailableMsg, setSpeechUnavailableMsg] = useState<string | null>(null);
  const [localBlocked, setLocalBlocked] = useState(false);
  const [focusedField, setFocusedField] = useState<DetailField | null>(null);

  // Manual User E2E state
  const [e2eStep, setE2eStep] = useState<number>(0); // 0=Recipient, 1=Amount, 2=Submit, 3=Confirmed
  const [e2eBlocker, setE2eBlocker] = useState<E2EBlocker | null>(null);
  const [e2eStatusNote, setE2eStatusNote] = useState<string | null>(null);
  const [e2eConfirmation, setE2eConfirmation] = useState<string | null>(null);
  const [autoRedirectCancelled, setAutoRedirectCancelled] = useState(false);

  const recipientRef = useRef<HTMLInputElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const referenceRef = useRef<HTMLInputElement>(null);
  const sendBtnRef = useRef<HTMLButtonElement>(null);

  const resetE2E = () => {
    setE2eStep(0);
    setE2eBlocker(null);
    setE2eStatusNote(null);
    setE2eConfirmation(null);
    setLocalBlocked(false);
    setAutoRedirectCancelled(false);
  };

  const handleModalityChange = (nextModality: Modality) => {
    setInternalModality(nextModality);
    onModalityChange?.(nextModality);
    resetE2E();
  };

  // const handleExecModeChange = (nextExec: ExecutionMode) => {
  //   setInternalExecMode(nextExec);
  //   onExecutionModeChange?.(nextExec);
  //   setErrors({});
  //   resetE2E();
  // };

  // useEffect(() => {
  //   setLocalValues({ recipient: '', amount: '', reference: '' });
  //   setErrors({});
  //   setLocalBlocked(false);
  // }, [result]);

  useEffect(() => {
    resetE2E();
  }, [effectiveVariant, scenario]);

  // Auto-redirect to the live server when a broken barrier is hit in Manual E2E mode
  // so the automatic agent re-verifies the error and redirects to /app/fixes/{run_id}.
  useEffect(() => {
    if (!e2eBlocker || isFixed || !onBrokenAutoRedirect || apiStatus === 'offline' || autoRedirectCancelled) {
      return;
    }
    const timer = window.setTimeout(() => {
      void onBrokenAutoRedirect();
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [e2eBlocker, isFixed, onBrokenAutoRedirect, apiStatus, autoRedirectCancelled]);

  const handleFieldChange = (field: DetailField, val: string) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setFormValues({ ...formValues, [field]: val });
    if (isManual && !e2eBlocker) {
      if (field === 'recipient' && val.trim() && e2eStep < 1) setE2eStep(1);
      if (field === 'amount' && val.trim() && e2eStep < 2) setE2eStep(2);
    }
  };

  const handleReset = () => {
    setFormValues({ recipient: '', amount: '', reference: '' });
    setErrors({});
    setSpeechUnavailableMsg(null);
    resetE2E();
    onReset?.();
  };

  const triggerBrokenSubmitBlocker = (via: 'keyboard' | 'voice') => {
    setAutoRedirectCancelled(false);
    setLocalBlocked(true);
    setE2eBlocker({
      code: via === 'voice' ? 'NO_ACTIVATION' : 'TARGET_NOT_FOCUSABLE',
      target: 'submit',
      title: `Broken Control: ${activeScenario.submitLabel}`,
      reason:
        via === 'voice'
          ? `Voice control looks for a button role and accessible name "${activeScenario.submitLabel}". This is an unsemantic <div>, so it cannot be activated by voice.`
          : `Unfocusable <div> used instead of <button>: missing role="button" and tabindex="0", so pressing Tab skipped straight past "${activeScenario.submitLabel}".`,
      wcag: 'WCAG 2.1.1 Keyboard · 4.1.2 Name, Role, Value',
      selector: `<div id="pm-send-payment">`,
    });
  };

  const triggerBrokenAmountBlocker = () => {
    setAutoRedirectCancelled(false);
    setLocalBlocked(true);
    setE2eBlocker({
      code: 'MISSING_LABEL',
      target: 'amount',
      title: 'Missing Accessible Name: Amount',
      reason:
        'Could not type in Amount: no accessible label. The visible "Amount" text is a plain <span> with no <label for>, aria-label, or title, so voice control cannot target this input.',
      wcag: 'WCAG 1.3.1 Info & Relationships · 3.3.2 Labels · 4.1.2 Name, Role, Value',
      selector: '<input id="pm-amount"> (unlabelled)',
    });
  };

  const completeManualSubmit = () => {
    const problems = detailsProblems(formValues);
    const first = (['recipient', 'amount', 'reference'] as DetailField[]).find((f) => problems[f]);
    setErrors(problems);
    if (first) {
      const refMap = { recipient: recipientRef, amount: amountRef, reference: referenceRef };
      refMap[first].current?.focus();
      return;
    }
    const formatted = formatAmount(formValues.amount) ?? formValues.amount.trim();
    setE2eBlocker(null);
    setLocalBlocked(false);
    setE2eStep(3);
    setE2eStatusNote(null);
    setE2eConfirmation(`Sent EUR ${formatted} to ${formValues.recipient.trim()}.`);
  };

  const runE2EVoiceStep = (stepIdx: number, overrideText?: string) => {
    if (e2eBlocker && stepIdx !== 2) return;
    if (stepIdx === 0) {
      const typedRec = overrideText?.trim() || formValues.recipient.trim() || 'Test recipient';
      setFormValues({ ...formValues, recipient: typedRec });
      setErrors((p) => ({ ...p, recipient: undefined }));
      setE2eStep(1);
      setE2eStatusNote(`Voice resolved <label for="pm-recipient">Recipient</label> and typed "${typedRec}".`);
      recipientRef.current?.focus();
      return;
    }
    if (stepIdx === 1) {
      if (!isFixed) {
        triggerBrokenAmountBlocker();
        setE2eStatusNote('Could not type in Amount: no accessible label.');
        return;
      }
      const typedAmt = formatAmount(overrideText ?? formValues.amount) ?? '50.00';
      setFormValues({ ...formValues, amount: typedAmt });
      setErrors((p) => ({ ...p, amount: undefined }));
      setE2eStep(2);
      setE2eStatusNote(`Voice resolved <label for="pm-amount">Amount</label> and entered ${typedAmt}.`);
      amountRef.current?.focus();
      return;
    }
    if (stepIdx >= 2) {
      if (!isFixed) {
        triggerBrokenSubmitBlocker('voice');
        setE2eStatusNote(`Could not activate "${activeScenario.submitLabel}": no accessible role or name.`);
        return;
      }
      const nextRec = formValues.recipient.trim() || 'Test recipient';
      const nextAmt = formatAmount(formValues.amount) ?? '50.00';
      setFormValues({ ...formValues, recipient: nextRec, amount: nextAmt });
      setE2eBlocker(null);
      setLocalBlocked(false);
      setE2eStep(3);
      setE2eConfirmation(`Sent EUR ${nextAmt} to ${nextRec}.`);
      setE2eStatusNote(`Voice activated native <button>${activeScenario.submitLabel}</button>.`);
    }
  };

  // Handle real microphone speech in Manual E2E Voice mode
  useEffect(() => {
    if (!isManual || modality !== 'voice' || !lastSpeechCommand) return;
    const lower = lastSpeechCommand.text.trim().toLowerCase();
    if (!lower) return;
    if (lower.includes('recipient') || e2eStep === 0) {
      const m = lastSpeechCommand.text.match(/(?:type|enter|to)\s+["']?([^"']+?)["']?(?:\s+in\s+recipient|$)/i);
      runE2EVoiceStep(0, m?.[1]);
    } else if (lower.includes('amount') || /^\d/.test(lower) || e2eStep === 1) {
      const m = lastSpeechCommand.text.match(/(\d+(?:\.\d{1,2})?)/);
      runE2EVoiceStep(1, m?.[1]);
    } else if (
      lower.includes('send') ||
      lower.includes('click') ||
      lower.includes('pay') ||
      lower.includes('confirm') ||
      lower.includes('submit') ||
      e2eStep >= 2
    ) {
      runE2EVoiceStep(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastSpeechCommand?.seq]);

  /* Automated Agent run handler commented out for manual-only Possession Mode
  const handleRunClick = () => {
    if (isRunning) return;
    if (modality === 'voice') {
      onRun?.('voice');
      return;
    }
    if (onDetailsChange) {
      const problems = detailsProblems(formValues);
      const first = (['recipient', 'amount', 'reference'] as DetailField[]).find((f) => problems[f]);
      setErrors(problems);
      if (first) {
        const refMap = { recipient: recipientRef, amount: amountRef, reference: referenceRef };
        refMap[first].current?.focus();
        return;
      }
    }
    setLocalBlocked(false);
    onRun?.('keyboard');
  };
  */

  const handlePushToTalk = () => {
    if (!voiceSpeech) return;
    if (!voiceSpeech.supported) {
      setSpeechUnavailableMsg('Microphone speech recognition is unavailable in this browser. Use Simulate Voice Step.');
      return;
    }
    setSpeechUnavailableMsg(null);
    if (voiceSpeech.listening) voiceSpeech.stop();
    else voiceSpeech.start();
  };

  const derivedSteps: TabStep[] = useMemo(() => {
    if (modality === 'voice') {
      return [
        {
          label: `Say: 'type "<name>" in Recipient'`,
          status: e2eStep >= 1 ? 'pass' : 'active',
        },
        {
          label: `Say: 'type 50.00 in Amount'`,
          sublabel: e2eBlocker?.target === 'amount' ? 'Missing <label> — voice cannot find Amount' : undefined,
          status:
            e2eBlocker?.target === 'amount'
              ? 'fail'
              : e2eStep >= 2
                ? 'pass'
                : e2eStep === 1
                  ? 'active'
                  : 'pending',
        },
        {
          label: `Say: 'click ${activeScenario.submitLabel}'`,
          sublabel: e2eBlocker?.target === 'submit' ? 'No button role or accessible name' : undefined,
          status:
            e2eBlocker?.target === 'submit'
              ? 'fail'
              : e2eStep >= 3
                ? 'pass'
                : e2eStep === 2
                  ? 'active'
                  : 'pending',
        },
      ];
    }
    return [
      {
        label: 'Tab to Recipient and type a name',
        status: e2eStep >= 1 || formValues.recipient.trim() ? 'pass' : focusedField === 'recipient' ? 'active' : 'pending',
      },
      {
        label: 'Tab to Amount and enter euros',
        status: e2eStep >= 2 || formValues.amount.trim() ? 'pass' : focusedField === 'amount' ? 'active' : 'pending',
      },
      {
        label: `Tab to ${activeScenario.submitLabel} and press Enter`,
        sublabel: e2eBlocker?.target === 'submit' ? 'Tab skipped <div> — not focusable' : undefined,
        status:
          e2eBlocker?.target === 'submit'
            ? 'fail'
            : e2eStep >= 3
              ? 'pass'
              : focusedField === 'reference'
                ? 'active'
                : 'pending',
      },
    ];
    /* Automated Agent step derivation commented out for manual-only Possession Mode
    if (liveSteps) return liveSteps;
    if (modality === 'voice') {
      return voiceStepsFromState(voiceCommandText, voiceRun, activeScenario.submitLabel);
    }
    if (isRunning && liveEvents.length > 0) {
      return liveKeyboardSteps(liveEvents, activeScenario.submitLabel);
    }
    return stepsFromKeyboardResult(result, runDetails, activeScenario.submitLabel);
    */
  }, [
    modality,
    e2eStep,
    e2eBlocker,
    formValues.recipient,
    formValues.amount,
    focusedField,
    activeScenario.submitLabel,
  ]);

  // const voiceBlocked =
  //   !isManual &&
  //   modality === 'voice' &&
  //   voiceRun?.phase === 'finished' &&
  //   voiceRun.result?.verdict === 'BLOCKED';
  // const kbdBlocked =
  //   !isManual &&
  //   modality === 'keyboard' &&
  //   !isRunning &&
  //   result?.verdict === 'BLOCKED';
  const ghostActive = !isFixed && (e2eBlocker !== null || localBlocked);

  const blockerText = useMemo(() => {
    if (e2eBlocker) return e2eBlocker.reason;
    if (modality === 'voice') {
      return `"${activeScenario.submitLabel}" is not a button, so a voice user cannot say its name to press it.`;
    }
    return `"${activeScenario.submitLabel}" cannot be reached using keyboard navigation.`;
  }, [e2eBlocker, modality, activeScenario.submitLabel]);

  // const fixHref = activeResult?.run_id
  //   ? `${to('app-fixes')}/${encodeURIComponent(activeResult.run_id)}`
  //   : to('app-fixes');

  // Highlight active field from human focus
  const activeField: DetailField | null = focusedField;

  const isAnyRunning = false;

  return (
    <div className="w-full">
      {/* Compact single-strip sandbox configuration toolbar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#615478] bg-[#191b32]/95 px-3.5 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Automated Agent vs Manual User E2E mode switcher commented out — Manual E2E only
          <div
            className="inline-flex rounded-lg border border-[#76618f] bg-[#141123] p-0.5"
            role="group"
            aria-label="Execution mode"
          >
            <button
              type="button"
              disabled={isAnyRunning}
              aria-pressed={!isManual}
              onClick={() => handleExecModeChange('agent')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                !isManual
                  ? 'bg-[#563e8f] text-white shadow-sm'
                  : 'text-[#d0c8e0] hover:text-white'
              }`}
            >
              <Bot size={12} aria-hidden="true" />
              <span>Automated Agent</span>
            </button>
            <button
              type="button"
              disabled={isAnyRunning}
              aria-pressed={isManual}
              onClick={() => handleExecModeChange('e2e')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                isManual
                  ? 'bg-[#563e8f] text-white shadow-sm'
                  : 'text-[#d0c8e0] hover:text-white'
              }`}
            >
              <UserCheck size={12} aria-hidden="true" />
              <span>Manual E2E</span>
            </button>
          </div>
          */}

          {onScenarioChange && (
            <label className="flex items-center gap-1.5 text-[#d0c8e0]">
              <span className="font-semibold text-[#c8b9e0]">Scenario</span>
              <select
                aria-label="Sandbox scenario"
                value={scenario}
                disabled={isAnyRunning}
                onChange={(e) => onScenarioChange(e.target.value as ScenarioId)}
                className="rounded-lg border border-[#76618f] bg-[#211a34] px-2.5 py-1 text-xs font-semibold text-[#f6f0ff] focus:outline-none focus:ring-2 focus:ring-[#ffd28c]"
              >
                {SCENARIOS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </select>
            </label>
          )}

          {onVariantChange && (
            <button
              type="button"
              disabled={isAnyRunning}
              onClick={() => onVariantChange(effectiveVariant === 'broken' ? 'fixed' : 'broken')}
              className="rounded-lg border border-[#76618f] bg-[#211a34] px-2.5 py-1 font-mono text-xs text-[#f6f0ff] hover:border-[#bda6d6]"
            >
              Fixture: <span className={isFixed ? 'font-bold text-[#9ce0ba]' : 'font-bold text-[#ff9c9c]'}>{effectiveVariant}</span>
            </button>
          )}

          {/* Automated Agent mode selector commented out — Manual E2E only
          {onAgentModeChange && !isManual && modality === 'keyboard' && (
            <label className="flex items-center gap-1.5 text-[#d0c8e0]">
              <span className="font-semibold text-[#c8b9e0]">Agent</span>
              <select
                aria-label="Agent mode"
                value={agentMode}
                disabled={isAnyRunning}
                onChange={(e) => onAgentModeChange(e.target.value as AgentMode)}
                className="rounded-lg border border-[#76618f] bg-[#211a34] px-2.5 py-1 text-xs font-semibold text-[#f6f0ff] focus:outline-none focus:ring-2 focus:ring-[#ffd28c]"
              >
                <option value="scripted">scripted (no AI)</option>
                <option value="llm">llm (AI Groq)</option>
              </select>
            </label>
          )}
          */}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Automated Open live tab checkbox commented out — Manual E2E only
          {onAutoOpenSandboxChange && !isManual && modality === 'keyboard' && (
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#76618f] bg-[#211a34] px-2.5 py-1 text-xs text-[#e3d6fc] hover:text-white">
              <input
                type="checkbox"
                checked={autoOpenSandbox}
                onChange={(e) => onAutoOpenSandboxChange(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#a58ae5]"
              />
              <span>Open live tab</span>
            </label>
          )}
          */}
          <a
            href={`${API_BASE}/sandbox/${encodeURIComponent(activeScenario.id)}?variant=${encodeURIComponent(effectiveVariant)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-[#76618f] bg-[#211a34] px-2.5 py-1 text-xs font-semibold text-[#d9c3ff] hover:border-[#bda6d6] hover:text-white"
          >
            <span>Live Site</span>
            <ExternalLink size={11} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg border border-[#76618f] bg-[#211a34] px-2.5 py-1 text-xs font-semibold text-[#e3d6fc] hover:border-[#bda6d6] hover:text-white"
          >
            <RotateCcw size={11} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Dual-Panel Possession Sandbox */}
      <section
        id="journeys"
        aria-labelledby="possession-heading"
        className="rounded-2xl border border-[#655478] bg-[#151225] p-3.5 sm:p-5 shadow-[0_5px_30px_rgba(0,0,0,0.35)]"
      >
        <h2 id="possession-heading" className="sr-only">
          Possession Mode — {modality === 'voice' ? 'Voice-command' : 'Keyboard-only'} demonstration
        </h2>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px] items-stretch">
          {/* ========================================================= */}
          {/* LEFT PANEL: Haunted Bank Test Site                        */}
          {/* ========================================================= */}
          <div
            id="pm-replica-card"
            className="rounded-xl border border-[#414d6e] bg-[#171b31] shadow-xl overflow-visible"
            aria-label={`${activeScenario.name} Test site`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] h-full">
              {/* Inner Bank Sidebar */}
              <aside
                className="border-b md:border-b-0 md:border-r border-[#393951] bg-[#14182b] p-4 rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
                aria-label="Bank internal navigation"
              >
                <div className="mb-5 flex items-center gap-2.5 px-1">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#273b58] text-[#a4d5ff] border border-[#465071]">
                    <Landmark size={17} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="m-0 truncate text-sm font-bold leading-tight text-white font-ui">
                      {activeScenario.name}
                    </p>
                    <p className="m-0 text-[11px] font-medium text-[#c9bddc] font-ui">Test site</p>
                  </div>
                </div>

                <nav aria-label="Haunted bank links">
                  <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {activeScenario.navItems.map((label, index) => {
                      const Icon = NAV_ICONS[index] ?? Send;
                      const isActive = index === 1;
                      return (
                        <li key={label}>
                          <a
                            href="#journeys"
                            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-[#273b58] border border-[#465071] text-[#a4d5ff] font-semibold'
                                : 'text-[#e2e8ff]/80 hover:text-white hover:bg-white/5'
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
              <div className="flex flex-col gap-4 p-5 sm:p-7 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="m-0 text-xl sm:text-2xl font-bold text-white font-ui">
                    {activeScenario.submitLabel}
                  </h3>
                  {isManual && (
                    <span className="rounded-full border border-[#76618f] bg-[#211a34] px-2.5 py-0.5 text-[11px] font-semibold text-[#d9c3ff]">
                      Manual E2E · {modality === 'voice' ? 'Voice' : 'Keyboard'}
                    </span>
                  )}
                </div>

                {/* Manual E2E Step Guidance / Confirmation Banner */}
                {isManual && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                      e2eBlocker
                        ? 'border-[#bf687c] bg-[#3b202e]/85 text-[#ffd2d7]'
                        : e2eConfirmation
                          ? 'border-[#5aa382] bg-[#1e3d33]/90 text-[#c9f5df]'
                          : 'border-[#54466e] bg-[#131326]/90 text-[#e4dcf6]'
                    }`}
                  >
                    {e2eBlocker ? (
                      <span>
                        <strong className="text-[#ff9c9c]">Execution frozen:</strong> {e2eBlocker.title}. Review the WCAG card below or reset to try again.
                      </span>
                    ) : e2eConfirmation ? (
                      <span>
                        <strong className="text-[#9ce0ba]">Journey clear:</strong> {e2eConfirmation}
                      </span>
                    ) : modality === 'voice' ? (
                      <span>
                        <strong className="text-[#d8b8ff]">Next voice step:</strong>{' '}
                        {e2eStep === 0 && `Say or simulate: type "<name>" in Recipient`}
                        {e2eStep === 1 && `Say or simulate: type 50.00 in Amount`}
                        {e2eStep >= 2 && `Say or simulate: click ${activeScenario.submitLabel}`}
                      </span>
                    ) : (
                      <span>
                        <strong className="text-[#d8b8ff]">Next keyboard step:</strong>{' '}
                        {e2eStep === 0 && 'Press Tab to focus Recipient and type a made-up name.'}
                        {e2eStep === 1 && 'Press Tab to focus Amount and type an amount (e.g. 50.00).'}
                        {e2eStep >= 2 &&
                          `Press Tab through Reference toward "${activeScenario.submitLabel}" and press Enter.`}
                      </span>
                    )}
                    {e2eStatusNote && !e2eBlocker && !e2eConfirmation && (
                      <p className="m-0 mt-1 text-[11px] text-[#cbbce8]">{e2eStatusNote}</p>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-3.5 max-w-md">
                  {/* Recipient Input */}
                  <div>
                    <label
                      htmlFor="pm-recipient"
                      className="block text-xs sm:text-sm font-semibold text-[#e2e8ff] mb-1.5 font-ui"
                    >
                      Recipient
                    </label>
                    <input
                      ref={recipientRef}
                      id="pm-recipient"
                      type="text"
                      disabled={isAnyRunning || (isManual && e2eBlocker !== null)}
                      value={formValues.recipient}
                      onFocus={() => setFocusedField('recipient')}
                      onBlur={() => setFocusedField((f) => (f === 'recipient' ? null : f))}
                      onChange={(e) => handleFieldChange('recipient', e.target.value)}
                      onKeyDown={(e) => {
                        if (isManual && modality === 'keyboard' && e.key === 'Enter') {
                          e.preventDefault();
                          if (isFixed) completeManualSubmit();
                          else triggerBrokenSubmitBlocker('keyboard');
                        }
                      }}
                      placeholder="e.g. Test recipient"
                      aria-invalid={errors.recipient ? true : undefined}
                      className={`w-full h-11 rounded-lg border bg-[#13172d] px-3.5 text-sm font-ui text-white placeholder-[#8c95b5] focus:outline-none transition-all disabled:opacity-60 ${
                        activeField === 'recipient'
                          ? 'border-[#66c6a7] shadow-[0_0_0_2px_rgba(102,198,167,0.28)]'
                          : 'border-[#465071]'
                      }`}
                    />
                    {errors.recipient && (
                      <p role="alert" className="m-0 mt-1 text-xs text-[#ff9c9c]">
                        {errors.recipient}
                      </p>
                    )}
                  </div>

                  {/* Amount Input (faithful missing-label barrier in Manual E2E broken fixture) */}
                  <div className="relative">
                    {!isManual || isFixed ? (
                      <label
                        htmlFor="pm-amount"
                        className="block text-xs sm:text-sm font-semibold text-[#e2e8ff] mb-1.5 font-ui"
                      >
                        Amount
                      </label>
                    ) : (
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[#e2e8ff] font-ui">
                          Amount
                        </span>
                        <span className="rounded bg-[#3b202e] px-1.5 py-0.5 font-mono text-[10px] text-[#ffbac2]">
                          no &lt;label&gt;
                        </span>
                      </div>
                    )}
                    <input
                      ref={amountRef}
                      id="pm-amount"
                      type="text"
                      inputMode="decimal"
                      disabled={isAnyRunning || (isManual && e2eBlocker !== null)}
                      value={formValues.amount}
                      onFocus={() => setFocusedField('amount')}
                      onBlur={() => setFocusedField((f) => (f === 'amount' ? null : f))}
                      onChange={(e) => handleFieldChange('amount', e.target.value)}
                      onKeyDown={(e) => {
                        if (isManual && modality === 'keyboard' && e.key === 'Enter') {
                          e.preventDefault();
                          if (isFixed) completeManualSubmit();
                          else triggerBrokenSubmitBlocker('keyboard');
                        }
                      }}
                      placeholder={!isManual || isFixed ? 'e.g. €50.00' : undefined}
                      aria-invalid={errors.amount ? true : undefined}
                      className={`w-full h-11 rounded-lg border px-3.5 text-sm font-ui text-white placeholder-[#8c95b5] focus:outline-none transition-all disabled:opacity-60 ${
                        e2eBlocker?.target === 'amount'
                          ? 'border-2 border-[#ef4444] bg-[#ef4444]/20 shadow-[0_0_0_4px_rgba(239,68,68,0.25)] motion-safe:animate-pulse'
                          : activeField === 'amount'
                            ? 'border-[#66c6a7] bg-[#13172d] shadow-[0_0_0_2px_rgba(102,198,167,0.28)]'
                            : 'border-[#465071] bg-[#13172d]'
                      }`}
                    />
                    {errors.amount && (
                      <p role="alert" className="m-0 mt-1 text-xs text-[#ff9c9c]">
                        {errors.amount}
                      </p>
                    )}

                    {/* Red Ghost + Diagnostic Callout when blocked on Amount (Barrier 2) */}
                    {e2eBlocker?.target === 'amount' && (
                      <div
                        className="mt-3 rounded-xl border border-[#bf687c] bg-[#3b202e]/95 p-3.5 text-xs text-[#faf7ff] shadow-2xl"
                        role="alert"
                        aria-live="assertive"
                      >
                        <div className="flex items-start gap-2.5">
                          <PossessionGhost size={52} state="blocked" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 font-bold text-[#ffbac2] text-sm">
                              <Ban size={15} className="shrink-0 text-[#ff727e]" aria-hidden="true" />
                              <span>{e2eBlocker.title}</span>
                            </div>
                            <p className="m-0 mt-1 text-[#f0e6f0] leading-relaxed">{e2eBlocker.reason}</p>
                            <p className="m-0 mt-1 font-mono text-[11px] text-[#ffd2d7]">
                              {e2eBlocker.selector} · {e2eBlocker.wcag}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => triggerBrokenSubmitBlocker('voice')}
                                className="rounded-lg border border-[#927bb0] bg-[#2a1f3d] px-2.5 py-1 text-xs font-semibold text-[#e9d8ff] hover:bg-[#3a2b54]"
                              >
                                Test &ldquo;{activeScenario.submitLabel}&rdquo; barrier
                              </button>
                              <button
                                type="button"
                                onClick={handleReset}
                                className="rounded-lg border border-[#bf687c] bg-[#4c2437] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#5e2d45]"
                              >
                                Reset Flow
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Optional Reference Input */}
                  <div>
                    <label
                      htmlFor="pm-reference"
                      className="block text-xs sm:text-sm font-semibold text-[#e2e8ff] mb-1.5 font-ui"
                    >
                      Reference
                    </label>
                    <input
                      ref={referenceRef}
                      id="pm-reference"
                      type="text"
                      disabled={isAnyRunning || (isManual && e2eBlocker !== null)}
                      value={formValues.reference}
                      onFocus={() => setFocusedField('reference')}
                      onBlur={() => setFocusedField((f) => (f === 'reference' ? null : f))}
                      onChange={(e) => handleFieldChange('reference', e.target.value)}
                      onKeyDown={(e) => {
                        if (isManual && modality === 'keyboard' && e.key === 'Enter') {
                          e.preventDefault();
                          if (isFixed) completeManualSubmit();
                          else triggerBrokenSubmitBlocker('keyboard');
                          return;
                        }
                        if (isManual && modality === 'keyboard' && !isFixed && e.key === 'Tab' && !e.shiftKey) {
                          setTimeout(() => {
                            if (document.activeElement?.id !== 'pm-send-payment') {
                              triggerBrokenSubmitBlocker('keyboard');
                            }
                          }, 0);
                        }
                      }}
                      placeholder="Optional note"
                      aria-invalid={errors.reference ? true : undefined}
                      className={`w-full h-10 rounded-lg border bg-[#13172d] px-3.5 text-sm font-ui text-white placeholder-[#8c95b5] focus:outline-none transition-all disabled:opacity-60 ${
                        activeField === 'reference'
                          ? 'border-[#66c6a7] shadow-[0_0_0_2px_rgba(102,198,167,0.28)]'
                          : 'border-[#465071]'
                      }`}
                    />
                    {errors.reference && (
                      <p role="alert" className="m-0 mt-1 text-xs text-[#ff9c9c]">
                        {errors.reference}
                      </p>
                    )}
                  </div>
                </div>

                {/* Target Button + Anchored Angry Red Ghost + Journey Blocked Card */}
                <div className="relative mt-2 max-w-md pb-4">
                  <div className="flex items-center gap-3">
                    {isFixed ? (
                      <button
                        ref={sendBtnRef}
                        id="pm-send-payment"
                        type="button"
                        disabled={isAnyRunning}
                        onClick={completeManualSubmit}
                        className="h-11 min-w-[13.5rem] px-7 rounded-lg border border-[#81c9a9] bg-[#305346] hover:bg-[#386152] text-white font-semibold text-sm sm:text-base font-ui shadow-[0_0_0_3px_rgba(116,198,162,0.18)] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd28c]"
                      >
                        {activeScenario.submitLabel}
                      </button>
                    ) : (
                      /* REQ-PAY-02: plain <div> with NO tabIndex and NO role so keyboard Tab genuinely skips it */
                      <div
                        id="pm-send-payment"
                        onClick={() => {
                          if (isManual) {
                            setE2eStatusNote(
                              `Mouse click reached <div id="pm-send-payment"> — keyboard Tab & voice still fail here.`,
                            );
                          } else {
                            setLocalBlocked(true);
                          }
                        }}
                        className={`h-11 min-w-[13.5rem] px-7 rounded-lg text-white font-semibold text-sm sm:text-base font-ui flex items-center justify-center select-none ${
                          e2eBlocker?.target === 'submit'
                            ? 'border-2 border-[#ef4444] bg-[#ef4444]/25 shadow-[0_0_0_4px_rgba(239,68,68,0.28)] motion-safe:animate-pulse cursor-not-allowed'
                            : 'border-2 border-dashed border-[#ff727e] bg-[#351c2e] shadow-[0_0_0_3px_rgba(242,104,117,0.18)] cursor-pointer'
                        }`}
                      >
                        {activeScenario.submitLabel}
                      </div>
                    )}

                    {isFixed && isManual && e2eConfirmation && (
                      <div className="shrink-0 pointer-events-none drop-shadow-[0_0_12px_rgba(71,214,156,0.55)]">
                        <PossessionGhost size={76} state="verified" />
                      </div>
                    )}
                  </div>

                  {/* Overlapping Red Ghost + Journey Blocked Diagnostic Card */}
                  {ghostActive && e2eBlocker?.target !== 'amount' && (
                    <div className="mt-3">
                      <div
                        className="rounded-xl border border-[#bf687c] bg-[#3b202e]/95 p-3.5 text-xs sm:text-sm text-[#faf7ff] shadow-2xl backdrop-blur-sm"
                        role="alert"
                        aria-live="assertive"
                      >
                        <div className="flex items-start gap-3">
                          <div className="shrink-0 pointer-events-none drop-shadow-[0_0_10px_rgba(255,82,107,0.6)]">
                            <PossessionGhost size={64} state="blocked" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 font-bold text-[#ffbac2] font-ui text-sm sm:text-base">
                              <Ban size={16} className="shrink-0 text-[#ff727e]" aria-hidden="true" />
                              <span>{e2eBlocker ? e2eBlocker.title : 'Journey Blocked'}</span>
                            </div>
                            <p className="m-0 mt-1.5 text-[#f0e6f0] font-ui text-xs leading-relaxed">
                              {blockerText}
                            </p>
                            {e2eBlocker && (
                              <>
                                <p className="m-0 mt-1.5 font-mono text-[11px] text-[#ffd2d7]">
                                  {e2eBlocker.code} · {e2eBlocker.selector} · {e2eBlocker.wcag}
                                </p>
                                <button
                                  type="button"
                                  onClick={handleReset}
                                  className="mt-2.5 rounded-lg border border-[#bf687c] bg-[#4c2437] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#5e2d45]"
                                >
                                  Reset Flow
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT PANEL: Possession Mode Controller                   */}
          {/* ========================================================= */}
          <aside
            className="rounded-xl border border-[#766797] bg-[linear-gradient(145deg,#29243f,#1b2036_62%,#17192e)] p-4 sm:p-5 shadow-[0_8px_24px_rgba(12,9,29,0.4)] flex flex-col justify-between gap-4"
            aria-label="Possession Mode tab step results"
          >
            <div>
              {/* Header */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#9b82d3]/60 bg-[#382956] text-[#c4a5ff]"
                  aria-hidden="true"
                >
                  {modality === 'keyboard' ? <Keyboard size={20} /> : <Mic size={20} />}
                </div>
                <div className="min-w-0">
                  <h3 className="m-0 text-base sm:text-lg font-bold leading-tight text-white font-ui">
                    Possession Mode
                  </h3>
                  <p className="m-0 mt-0.5 text-xs text-[#cfc2e9] font-ui">
                    {modality === 'keyboard' ? 'Manual keyboard check' : 'Manual voice check'}
                  </p>
                </div>
              </div>

              {/* Single Keyboard | Voice Pill Toggle */}
              <div className="mb-3 rounded-xl border border-[#54466e] bg-[#131326] p-1 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleModalityChange('keyboard')}
                  aria-pressed={modality === 'keyboard'}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                    modality === 'keyboard'
                      ? 'border border-[#9b82d3] bg-[linear-gradient(115deg,#6344ac,#443078)] text-white shadow'
                      : 'border border-transparent text-[#d0cbe5] hover:text-white'
                  }`}
                >
                  <Keyboard size={13} aria-hidden="true" />
                  <span>Keyboard</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleModalityChange('voice')}
                  aria-pressed={modality === 'voice'}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                    modality === 'voice'
                      ? 'border border-[#9b82d3] bg-[linear-gradient(115deg,#6344ac,#443078)] text-white shadow'
                      : 'border border-transparent text-[#d0cbe5] hover:text-white'
                  }`}
                >
                  <Mic size={13} aria-hidden="true" />
                  <span>Voice</span>
                </button>
              </div>

              {/* Automated Voice source & privacy notes and inline command editor commented out — Manual E2E only
              {modality === 'voice' && !isManual && (
                <div className="mb-3 flex flex-col gap-1.5 rounded-xl border border-[#54466e] bg-[#141123]/80 px-3 py-2 text-[11px] text-[#d6cae9]">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-semibold text-white">Source:</span>
                    <span className="rounded-full border border-[#6a568e] bg-[#241b3d] px-2 py-0.5 font-mono text-[10px] text-[#e5d8ff]">
                      {VOICE_SOURCE_LABEL[voiceInputSource]}
                    </span>
                  </div>
                  <p className="m-0 text-[#c3b5dc]">
                    Chrome sends audio to its speech service. Audio is never stored.
                  </p>
                  {apiStatus === 'offline' && (
                    <p className="m-0 font-semibold text-[#f2cf91]">
                      Example only, not a real run (API offline).
                    </p>
                  )}
                </div>
              )}

              {!isManual && modality === 'voice' && editingVoice && onVoiceCommandTextChange ? (
                <div className="mb-4 flex flex-col gap-1.5">
                  <label htmlFor="pm-voice-commands-edit" className="text-xs font-semibold text-[#e0d7ef]">
                    Commands (one per line)
                  </label>
                  <textarea
                    id="pm-voice-commands-edit"
                    rows={4}
                    value={voiceCommandText}
                    onChange={(e) => onVoiceCommandTextChange(e.target.value, 'typed')}
                    placeholder={`type "<name>" in Recipient\ntype 50.00 in Amount\nclick ${activeScenario.submitLabel}`}
                    className="w-full resize-y rounded-lg border border-[#586482] bg-[#111628] px-3 py-2 font-mono text-xs text-[#eee7ff] focus:outline-none focus:border-[#ffd28c]"
                  />
                </div>
              ) : (
              */}
              <ol
                className="m-0 flex list-none flex-col p-0"
                aria-label="Tab step results"
                aria-live="polite"
                aria-atomic="false"
              >
                {derivedSteps.map((step, i) => (
                  <StepRow key={i} {...step} />
                ))}
              </ol>

              {/* Voice live status / errors */}
              {modality === 'voice' && voiceSpeech?.listening && (
                <p className="m-0 mt-2 text-xs text-[#d8c7eb]" role="status">
                  Listening… {voiceSpeech.heard || '(speak now)'}
                </p>
              )}
              {modality === 'voice' && (voiceNotice || speechUnavailableMsg || voiceSpeech?.error) && (
                <p className="m-0 mt-2 text-xs text-[#ff9ba5]" role="alert">
                  {voiceNotice || speechUnavailableMsg || voiceSpeech?.error}
                </p>
              )}
              {/* Automated Voice run status commented out — Manual E2E only
              {!isManual &&
                modality === 'voice' &&
                (voiceRun?.phase === 'failed' || voiceRun?.phase === 'refused' || voiceRun?.phase === 'offline') &&
                voiceRun.message && (
                  <p className="m-0 mt-2 text-xs text-[#ff9ba5]" role="alert">
                    {voiceRun.message}
                  </p>
                )}
              {!isManual && modality === 'voice' && voiceRun?.phase === 'finished' && voiceRun.result && (
                <>
                  <p className="m-0 mt-2 text-xs text-[#d0c8e0]" role="status">
                    Checker: {voiceRun.result.verdict}
                    {voiceRun.result.reason_code ? ` (${voiceRun.result.reason_code})` : ''}. Voice agent,{' '}
                    {voiceRun.result.agent_mode} mode, {voiceRun.result.variant} page.
                  </p>
                  {voiceRun.result.verdict === 'BLOCKED' &&
                    (voiceRun.result.blocked_element?.tag?.toLowerCase() === 'button' ||
                      (voiceRun.result.variant === 'fixed' &&
                        voiceRun.steps.every((s) => s.outcome === 'done'))) && (
                      <p
                        className="m-0 mt-2 rounded-lg border border-[#8f735d] bg-[#392e36] px-3 py-2 text-xs leading-relaxed text-[#ffe2ac]"
                        role="note"
                      >
                        All voice commands executed on the native <code className="font-mono">&lt;button&gt;</code> ({voiceRun.result.variant} page).
                        Confirmation did not appear because form validation rejected an input (for example, Haunted Bank&apos;s balance limit is EUR 1000.00), not because of an accessibility barrier.
                      </p>
                    )}
                </>
              )}
              */}
            </div>

            {/* Bottom Actions (Manual E2E only; Automated Agent actions commented out) */}
            <div className="flex flex-col gap-2.5 pt-1">
              {e2eBlocker && (
                <div
                  className="rounded-xl border border-[#bf687c] bg-[#3b202e]/90 p-3 text-xs text-[#ffd2d7]"
                  role="status"
                >
                  <div className="flex items-center gap-1.5 font-bold text-[#ffbac2]">
                    <AlertTriangle size={14} className="shrink-0 text-[#ff727e]" aria-hidden="true" />
                    <span>Broken Barrier Detected ({e2eBlocker.code})</span>
                  </div>
                  <p className="m-0 mt-1 font-mono text-[11px] text-[#f5dce1]">
                    {e2eBlocker.selector}
                  </p>
                  {onBrokenAutoRedirect && !isFixed && apiStatus !== 'offline' && (
                    <div className="mt-2 space-y-1.5">
                      {autoRedirectError ? (
                        <p className="m-0 text-[11px] text-[#ff9ba5]" role="alert">
                          {autoRedirectError}
                        </p>
                      ) : autoRedirecting ? (
                        <p className="m-0 text-[11px] text-[#fde68a]">
                          Launching automatic agent check on live server…
                        </p>
                      ) : !autoRedirectCancelled ? (
                        <p className="m-0 text-[11px] text-[#fde68a]">
                          Auto-redirecting to live server for automatic agent check &amp; Fixes…
                        </p>
                      ) : null}
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          disabled={autoRedirecting}
                          onClick={() => {
                            setAutoRedirectCancelled(true);
                            void onBrokenAutoRedirect();
                          }}
                          className="flex-1 rounded-lg border border-[#927bb0] bg-[#2a1f3d] hover:bg-[#3a2b54] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors disabled:opacity-60"
                        >
                          {autoRedirecting ? 'Redirecting…' : 'Verify on Live Server Now'}
                        </button>
                        {!autoRedirecting && !autoRedirectCancelled && (
                          <button
                            type="button"
                            onClick={() => setAutoRedirectCancelled(true)}
                            className="rounded-lg border border-[#bf687c] bg-[#4c2437] hover:bg-[#5e2d45] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {modality === 'keyboard' ? (
                <button
                  type="button"
                  onClick={() => {
                    if (e2eBlocker) resetE2E();
                    recipientRef.current?.focus();
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#a98ee1] bg-[linear-gradient(110deg,#6042a0,#39276e)] hover:brightness-110 text-white font-bold py-2.5 px-4 text-sm font-ui transition-all cursor-pointer"
                >
                  <Keyboard size={15} aria-hidden="true" />
                  <span>{e2eBlocker ? 'Retry from Recipient' : 'Focus Sandbox Form'}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={Boolean(e2eBlocker && e2eStep >= 2) || e2eConfirmation !== null}
                    onClick={() => runE2EVoiceStep(Math.min(e2eStep, 2))}
                    className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#a98ee1] bg-[linear-gradient(110deg,#6042a0,#39276e)] hover:brightness-110 text-white font-bold py-2.5 px-4 text-sm font-ui transition-all disabled:opacity-55 cursor-pointer"
                  >
                    <Play size={14} fill="currentColor" aria-hidden="true" />
                    <span>Simulate Voice Step</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={voiceSpeech?.listening ?? false}
                    onClick={handlePushToTalk}
                    className={`w-full flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold font-ui transition-colors ${
                      voiceSpeech?.listening
                        ? 'border-[#8ee5c6] bg-[#245e54] text-white'
                        : 'border-[#65769a] bg-[#28354f] hover:bg-[#374664] text-[#f3efff]'
                    }`}
                  >
                    {voiceSpeech?.listening ? (
                      <MicOff size={15} aria-hidden="true" />
                    ) : (
                      <Mic size={15} aria-hidden="true" />
                    )}
                    <span>{voiceSpeech?.listening ? 'Stop listening' : 'Push to talk'}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#65769a] bg-[#211a34] hover:bg-[#31284c] px-4 py-2 text-sm font-semibold font-ui text-[#e3d6fc] transition-colors"
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset Flow</span>
              </button>

              {/* Automated Agent Bottom Actions commented out for manual-only Possession Mode
              <button
                type="button"
                onClick={handleRunClick}
                disabled={isAnyRunning}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#a98ee1] bg-[linear-gradient(110deg,#6042a0,#39276e)] hover:brightness-110 active:scale-[0.99] text-white font-bold py-2.5 px-4 text-sm font-ui transition-all disabled:opacity-55 cursor-pointer"
              >
                {isAnyRunning ? (
                  <>
                    <Loader2 size={15} className="motion-safe:animate-spin" aria-hidden="true" />
                    <span>Running {modality} journey…</span>
                  </>
                ) : (
                  <>
                    <Play size={14} fill="currentColor" aria-hidden="true" />
                    <span>Run {modality} journey</span>
                  </>
                )}
              </button>

              {modality === 'voice' && (
                <>
                  <button
                    type="button"
                    aria-pressed={voiceSpeech?.listening ?? false}
                    onClick={handlePushToTalk}
                    className={`w-full flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold font-ui transition-colors ${
                      voiceSpeech?.listening
                        ? 'border-[#8ee5c6] bg-[#245e54] text-white'
                        : 'border-[#65769a] bg-[#28354f] hover:bg-[#374664] text-[#f3efff]'
                    }`}
                  >
                    {voiceSpeech?.listening ? (
                      <MicOff size={15} aria-hidden="true" />
                    ) : (
                      <Mic size={15} aria-hidden="true" />
                    )}
                    <span>{voiceSpeech?.listening ? 'Stop listening' : 'Push to talk'}</span>
                  </button>

                  {onVoiceCommandTextChange && (
                    <button
                      type="button"
                      aria-label={editingVoice ? 'Done editing' : 'Edit commands'}
                      aria-pressed={editingVoice}
                      onClick={() => setEditingVoice((v) => !v)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#65769a] bg-[#28354f] hover:bg-[#374664] px-4 py-2 text-sm font-semibold font-ui text-[#f3efff] transition-colors"
                    >
                      <Pencil size={14} aria-hidden="true" />
                      <span>{editingVoice ? 'Done editing' : 'Edit'}</span>
                    </button>
                  )}
                </>
              )}

              {ghostActive && (
                <a
                  href={fixHref}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#bf687c] bg-[#3b202e] hover:bg-[#492739] text-[#ffbac2] font-semibold py-2.5 px-4 text-sm font-ui transition-all"
                >
                  <AlertTriangle size={15} className="shrink-0 text-[#ff727e]" aria-hidden="true" />
                  <span>Barrier Detected!</span>
                </a>
              )}

              {modality === 'keyboard' && <FocusTrailReplay result={result} isRunning={isRunning} />}
              */}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
