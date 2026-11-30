/**
 * PossessionMode
 *
 * Dual-panel accessibility sandbox container matching the Haunted Bank / Possession Mode layout:
 * - Compact toolbar: scenario picker, fixture (broken/fixed), agent runner mode (scripted/llm),
 *   open-live-site-tab toggle, Live Site link, and Reset button.
 * - Left panel: Haunted Bank test site (sidebar + Recipient/Amount/Reference form + broken/fixed
 *   target control + floating Angry Red Ghost & overlapping Journey Blocked diagnostic callout).
 * - Right panel: Possession Mode controller with single Keyboard | Voice pill toggle, live checklist
 *   steps, Run keyboard/voice journey button, Push to talk + Edit controls in Voice mode, and
 *   Barrier Detected! alert linking to Fixes.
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
  Pencil,
  Play,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { PossessionGhost } from '../ghost/PossessionGhost';
import { FocusTrailReplay } from './FocusTrailReplay';
import { detailsProblems, type DetailErrors, type DetailField } from './TestDetailsForm';
import { API_BASE } from '../../runs/api';
import { to } from '../../routes';
import { getScenarioDef, SCENARIOS, type ScenarioId } from '../../runs/scenarios';
import type { VoiceInputSource } from '../../voice/interpretVoiceCommand';
import { commandsFrom, type VoiceRunState } from '../../voice/useVoiceRun';
import type {
  AgentMode,
  JourneyResult,
  RecordedDetails,
  StepEvent,
  TestDetails,
  Variant,
} from '../../types/index';

export type Modality = 'keyboard' | 'voice';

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
  voiceRun?: VoiceRunState;
  voiceSpeech?: SpeechControl;
  voiceNotice?: string | null;
}

const NAV_ICONS = [House, Send, FileText, List] as const;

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
  isFixed: boolean,
): TabStep[] {
  const commands = commandsFrom(voiceCommandText);
  const effectiveCommands =
    commands.length > 0
      ? commands
      : ['type "Test recipient" in Recipient', 'type 50.00 in Amount', `click ${submitLabel}`];
  const runSteps = voiceRun?.steps ?? [];
  const running = voiceRun?.phase === 'running';

  return effectiveCommands.map((cmd, idx) => {
    const match = runSteps[idx];
    if (match) {
      if (match.outcome === 'done') {
        return { label: `Say "${cmd}"`, status: 'pass' };
      }
      if (match.outcome === 'failed') {
        return {
          label: `Say "${cmd}"`,
          sublabel: match.message ? `(${match.message})` : '(no button with that name)',
          status: 'fail',
        };
      }
      return {
        label: `Say "${cmd}"`,
        sublabel: match.message ? `(${match.message})` : undefined,
        status: 'fail',
      };
    }
    if (running && idx === runSteps.length) {
      return { label: `Say "${cmd}"`, status: 'active' };
    }
    if (!voiceRun || voiceRun.phase === 'idle') {
      return { label: `Say "${cmd}"`, status: 'pending' };
    }
    // If finished blocked on the last click step without an explicit failure line:
    if (voiceRun.phase === 'finished' && voiceRun.result?.verdict === 'BLOCKED' && !isFixed && idx === effectiveCommands.length - 1) {
      return {
        label: `Say "${cmd}"`,
        sublabel: '(no button with that name)',
        status: 'fail',
      };
    }
    return { label: `Say "${cmd}"`, status: 'pending' };
  });
}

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
  agentMode = 'scripted',
  onAgentModeChange,
  result,
  isRunning = false,
  liveEvents = [],
  liveSteps,
  runDetails = null,
  details,
  onDetailsChange,
  onRun,
  onReset,
  modality: externalModality,
  onModalityChange,
  autoOpenSandbox = true,
  onAutoOpenSandboxChange,
  voiceCommandText = '',
  onVoiceCommandTextChange,
  voiceRun,
  voiceSpeech,
  voiceNotice,
}: PossessionModeProps) {
  const activeScenario = getScenarioDef(result?.scenario ?? scenario);
  const activeResult =
    externalModality === 'voice' && voiceRun?.phase === 'finished' && voiceRun.result
      ? voiceRun.result
      : result;
  const effectiveVariant = isRunning ? variant : (activeResult?.variant ?? variant);
  const isFixed = effectiveVariant === 'fixed';

  const [internalModality, setInternalModality] = useState<Modality>('keyboard');
  const modality = externalModality ?? internalModality;

  const [localValues, setLocalValues] = useState<TestDetails>({ recipient: '', amount: '', reference: '' });
  const formValues = details ?? localValues;
  const setFormValues = (next: TestDetails) => {
    if (onDetailsChange) onDetailsChange(next);
    else setLocalValues(next);
  };

  const [errors, setErrors] = useState<DetailErrors>({});
  const [editingVoice, setEditingVoice] = useState(false);
  const [speechUnavailableMsg, setSpeechUnavailableMsg] = useState<string | null>(null);
  const [localBlocked, setLocalBlocked] = useState(false);
  const [focusedField, setFocusedField] = useState<DetailField | null>(null);

  const recipientRef = useRef<HTMLInputElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const referenceRef = useRef<HTMLInputElement>(null);

  const handleModalityChange = (nextModality: Modality) => {
    setInternalModality(nextModality);
    onModalityChange?.(nextModality);
  };

  useEffect(() => {
    setLocalValues({ recipient: '', amount: '', reference: '' });
    setErrors({});
    setLocalBlocked(false);
  }, [result]);

  const handleFieldChange = (field: DetailField, val: string) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setFormValues({ ...formValues, [field]: val });
  };

  const handleReset = () => {
    setFormValues({ recipient: '', amount: '', reference: '' });
    setErrors({});
    setLocalBlocked(false);
    setSpeechUnavailableMsg(null);
    onReset?.();
  };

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

  const handlePushToTalk = () => {
    if (!voiceSpeech) return;
    if (!voiceSpeech.supported) {
      setSpeechUnavailableMsg('Microphone speech recognition is unavailable in this browser. Use Edit to adjust commands.');
      return;
    }
    setSpeechUnavailableMsg(null);
    if (voiceSpeech.listening) voiceSpeech.stop();
    else voiceSpeech.start();
  };

  const derivedSteps: TabStep[] = useMemo(() => {
    if (liveSteps) return liveSteps;
    if (modality === 'voice') {
      return voiceStepsFromState(voiceCommandText, voiceRun, activeScenario.submitLabel, isFixed);
    }
    if (isRunning && liveEvents.length > 0) {
      return liveKeyboardSteps(liveEvents, activeScenario.submitLabel);
    }
    return stepsFromKeyboardResult(result, runDetails, activeScenario.submitLabel);
  }, [
    liveSteps,
    modality,
    voiceCommandText,
    voiceRun,
    activeScenario.submitLabel,
    isFixed,
    isRunning,
    liveEvents,
    result,
    runDetails,
  ]);

  const voiceBlocked =
    modality === 'voice' &&
    voiceRun?.phase === 'finished' &&
    voiceRun.result?.verdict === 'BLOCKED';
  const kbdBlocked =
    modality === 'keyboard' && !isRunning && result?.verdict === 'BLOCKED';
  const ghostActive = !isFixed && (localBlocked || voiceBlocked || kbdBlocked);

  const blockerText = useMemo(() => {
    if (modality === 'voice') {
      const failedStep = voiceRun?.steps.find((s) => s.outcome === 'failed');
      if (failedStep?.message && failedStep.message !== 'no button with that name') {
        return failedStep.message;
      }
      return `"${activeScenario.submitLabel}" is not a button, so a voice user cannot say its name to press it.`;
    }
    return `"${activeScenario.submitLabel}" cannot be reached using keyboard navigation.`;
  }, [modality, voiceRun, activeScenario.submitLabel]);

  const fixHref = activeResult?.run_id
    ? `${to('app-fixes')}/${encodeURIComponent(activeResult.run_id)}`
    : to('app-fixes');

  // Highlight active field from live SSE keyboard run or human focus
  const liveFocusedHint = isRunning
    ? liveEvents[liveEvents.length - 1]?.focused_after?.selector_hint ?? ''
    : '';
  const activeField: DetailField | null = liveFocusedHint.includes('#recipient')
    ? 'recipient'
    : liveFocusedHint.includes('#amount')
      ? 'amount'
      : liveFocusedHint.includes('#reference')
        ? 'reference'
        : focusedField;

  const isAnyRunning = isRunning || voiceRun?.phase === 'running';

  return (
    <div className="w-full">
      {/* Compact single-strip sandbox configuration toolbar (no duplicate toggles) */}
      {(onScenarioChange || onVariantChange || onAgentModeChange || onAutoOpenSandboxChange) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#615478] bg-[#191b32]/95 px-3.5 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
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

            {onAgentModeChange && modality === 'keyboard' && (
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
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onAutoOpenSandboxChange && modality === 'keyboard' && (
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
            <a
              href={`${API_BASE}/sandbox/${encodeURIComponent(activeScenario.id)}?variant=${encodeURIComponent(effectiveVariant)}${activeResult?.run_id ? `&run_id=${encodeURIComponent(activeResult.run_id)}${typeof window !== 'undefined' ? `&return_to=${encodeURIComponent(`${window.location.origin}/app/fixes/${activeResult.run_id}`)}` : ''}` : ''}`}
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
      )}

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
                <h3 className="m-0 text-xl sm:text-2xl font-bold text-white font-ui">
                  {activeScenario.submitLabel}
                </h3>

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
                      disabled={isAnyRunning}
                      value={formValues.recipient}
                      onFocus={() => setFocusedField('recipient')}
                      onBlur={() => setFocusedField((f) => (f === 'recipient' ? null : f))}
                      onChange={(e) => handleFieldChange('recipient', e.target.value)}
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

                  {/* Amount Input */}
                  <div>
                    <label
                      htmlFor="pm-amount"
                      className="block text-xs sm:text-sm font-semibold text-[#e2e8ff] mb-1.5 font-ui"
                    >
                      Amount
                    </label>
                    <input
                      ref={amountRef}
                      id="pm-amount"
                      type="text"
                      inputMode="decimal"
                      disabled={isAnyRunning}
                      value={formValues.amount}
                      onFocus={() => setFocusedField('amount')}
                      onBlur={() => setFocusedField((f) => (f === 'amount' ? null : f))}
                      onChange={(e) => handleFieldChange('amount', e.target.value)}
                      placeholder="e.g. €50.00"
                      aria-invalid={errors.amount ? true : undefined}
                      className={`w-full h-11 rounded-lg border bg-[#13172d] px-3.5 text-sm font-ui text-white placeholder-[#8c95b5] focus:outline-none transition-all disabled:opacity-60 ${
                        activeField === 'amount'
                          ? 'border-[#66c6a7] shadow-[0_0_0_2px_rgba(102,198,167,0.28)]'
                          : 'border-[#465071]'
                      }`}
                    />
                    {errors.amount && (
                      <p role="alert" className="m-0 mt-1 text-xs text-[#ff9c9c]">
                        {errors.amount}
                      </p>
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
                      disabled={isAnyRunning}
                      value={formValues.reference}
                      onFocus={() => setFocusedField('reference')}
                      onBlur={() => setFocusedField((f) => (f === 'reference' ? null : f))}
                      onChange={(e) => handleFieldChange('reference', e.target.value)}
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
                        id="pm-send-payment"
                        type="button"
                        className="h-11 min-w-[13.5rem] px-7 rounded-lg border border-[#81c9a9] bg-[#305346] hover:bg-[#386152] text-white font-semibold text-sm sm:text-base font-ui shadow-[0_0_0_3px_rgba(116,198,162,0.18)] transition-all"
                      >
                        {activeScenario.submitLabel}
                      </button>
                    ) : (
                      <div
                        id="pm-send-payment"
                        role="button"
                        tabIndex={0}
                        aria-disabled="true"
                        aria-label={`${activeScenario.submitLabel} — blocked: this element is not keyboard accessible in the test fixture`}
                        onClick={() => setLocalBlocked(true)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setLocalBlocked(true);
                          }
                        }}
                        className="h-11 min-w-[13.5rem] px-7 rounded-lg border-2 border-dashed border-[#ff727e] bg-[#351c2e] text-white font-semibold text-sm sm:text-base font-ui shadow-[0_0_0_3px_rgba(242,104,117,0.18)] flex items-center justify-center cursor-not-allowed select-none"
                      >
                        {activeScenario.submitLabel}
                      </div>
                    )}

                    {isFixed && !isRunning && result?.verdict === 'PASSED' && (
                      <div className="shrink-0 pointer-events-none drop-shadow-[0_0_12px_rgba(71,214,156,0.55)]">
                        <PossessionGhost size={76} state="verified" />
                      </div>
                    )}
                  </div>

                  {/* Overlapping Red Ghost + Journey Blocked Diagnostic Card matching reference image */}
                  {ghostActive && (
                    <div className="mt-3 sm:mt-0 sm:relative">
                      <div className="flex flex-col sm:block">
                        <div className="pointer-events-none drop-shadow-[0_0_12px_rgba(255,82,107,0.6)] sm:absolute sm:-top-16 sm:left-[12.75rem] z-10">
                          <PossessionGhost size={82} state="blocked" />
                        </div>
                        <div
                          className="sm:ml-[7.5rem] sm:w-[16.5rem] sm:mt-2 rounded-xl border border-[#bf687c] bg-[#3b202e]/95 p-3.5 text-xs sm:text-sm text-[#faf7ff] shadow-2xl backdrop-blur-sm relative z-20"
                          role="alert"
                          aria-live="assertive"
                        >
                          <div className="flex items-center gap-2 font-bold text-[#ffbac2] font-ui text-sm sm:text-base whitespace-nowrap">
                            <Ban size={16} className="shrink-0 text-[#ff727e]" aria-hidden="true" />
                            <span>Journey Blocked</span>
                          </div>
                          <p className="m-0 mt-1.5 text-[#f0e6f0] font-ui text-xs leading-relaxed">
                            {blockerText}
                          </p>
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
                    {modality === 'keyboard' ? 'Keyboard-only demonstration' : 'Voice-command demonstration'}
                  </p>
                </div>
              </div>

              {/* Single Keyboard | Voice Pill Toggle */}
              <div className="mb-4 rounded-xl border border-[#54466e] bg-[#131326] p-1 flex items-center gap-1">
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

              {/* Inline Voice Command Editor when Edit is active */}
              {modality === 'voice' && editingVoice && onVoiceCommandTextChange ? (
                <div className="mb-4 flex flex-col gap-1.5">
                  <label htmlFor="pm-voice-commands-edit" className="text-xs font-semibold text-[#e0d7ef]">
                    Commands (one per line)
                  </label>
                  <textarea
                    id="pm-voice-commands-edit"
                    rows={4}
                    value={voiceCommandText}
                    onChange={(e) => onVoiceCommandTextChange(e.target.value, 'typed')}
                    placeholder={`type "Test recipient" in Recipient\ntype 50.00 in Amount\nclick ${activeScenario.submitLabel}`}
                    className="w-full resize-y rounded-lg border border-[#586482] bg-[#111628] px-3 py-2 font-mono text-xs text-[#eee7ff] focus:outline-none focus:border-[#ffd28c]"
                  />
                </div>
              ) : (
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
              )}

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
              {modality === 'voice' &&
                (voiceRun?.phase === 'failed' || voiceRun?.phase === 'refused' || voiceRun?.phase === 'offline') &&
                voiceRun.message && (
                  <p className="m-0 mt-2 text-xs text-[#ff9ba5]" role="alert">
                    {voiceRun.message}
                  </p>
                )}
              {modality === 'voice' && voiceRun?.phase === 'finished' && voiceRun.result && (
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
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-2.5 pt-1">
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
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
