import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Page } from '../layout/Page';
import { PossessionMode, type ExecutionMode, type ManualOutcome } from './PossessionMode';
import { detailsProblems, formatAmount } from './TestDetailsForm';
import type { AgentKind } from './AgentToggle';
import { API_BASE } from '../../runs/api';
import { to } from '../../routes';
import { useRun } from '../../runs/runContext';
import { getScenarioDef, isScenarioId, type ScenarioId } from '../../runs/scenarios';
import type { FocusSnapshot, JourneyResult, ReasonCode } from '../../types';
import type { VoiceInputSource } from '../../voice/interpretVoiceCommand';
import { useSpeechInput } from '../../voice/useSpeechInput';
import { commandsFromDetails } from '../../voice/commandsFromDetails';

export function PossessionJourney({ pageId = 'possession' }: { pageId?: 'possession' }) {
  const navigate = useNavigate();
  const {
    scenario,
    setScenario,
    variant,
    setVariant,
    details,
    setDetails,
    apiStatus,
    recordManualRun,
  } = useRun();
  const [params, setParams] = useSearchParams();
  const paramScenario = params.get('scenario');

  useEffect(() => {
    if (isScenarioId(paramScenario)) {
      setScenario(paramScenario);
    }
  }, [paramScenario, setScenario]);

  const activeScenario = getScenarioDef(scenario);

  const [agent, setAgent] = useState<AgentKind>(params.get('agent') === 'voice' ? 'voice' : 'keyboard');
  const [executionMode] = useState<ExecutionMode>('e2e');
  const [editedText, setEditedText] = useState<string | null>(null);
  const commandText = editedText ?? commandsFromDetails(details, activeScenario.submitLabel).join('\n');
  const setCommandText = (text: string) => setEditedText(text);
  const [source, setSource] = useState<VoiceInputSource>('typed');
  const [emptyNotice, setEmptyNotice] = useState<string | null>(null);
  const [lastSpeechCommand, setLastSpeechCommand] = useState<{ text: string; seq: number } | null>(null);
  const [openingFixes, setOpeningFixes] = useState(false);

  const activeManualRunIdRef = useRef<string | null>(null);
  const pendingBackendRunRef = useRef<Promise<string | null> | null>(null);

  const speech = useSpeechInput((text) => {
    setCommandText(text);
    setSource('speech');
    setEmptyNotice(null);
    setLastSpeechCommand((prev) => ({ text, seq: (prev?.seq ?? 0) + 1 }));
  });

  function handleScenarioChange(nextId: ScenarioId) {
    setScenario(nextId);
    setEditedText(null);
    setEmptyNotice(null);
    setOpeningFixes(false);
    activeManualRunIdRef.current = null;
    pendingBackendRunRef.current = null;
    const nextParams = new URLSearchParams(params);
    nextParams.set('scenario', nextId);
    setParams(nextParams, { replace: true });
  }

  function handleModalityChange(modality: 'keyboard' | 'voice') {
    setAgent(modality);
    setEmptyNotice(null);
    setOpeningFixes(false);
    activeManualRunIdRef.current = null;
    pendingBackendRunRef.current = null;
    const nextParams = new URLSearchParams(params);
    if (modality === 'voice') {
      nextParams.set('agent', 'voice');
    } else {
      nextParams.delete('agent');
    }
    setParams(nextParams, { replace: true });
  }

  function buildManualResult(runId: string, outcome: ManualOutcome): JourneyResult {
    const blocked = outcome.verdict === 'BLOCKED' && outcome.blocker !== null;
    const reasonCode: ReasonCode | null = !blocked
      ? null
      : outcome.blocker?.code === 'MISSING_LABEL'
        ? 'NO_ACTIVATION'
        : (outcome.blocker?.code ?? null);
    const blockedEl =
      outcome.blocker?.target === 'amount'
        ? {
            selector: '#pm-amount',
            bounding_box: null,
            tag: 'input',
            accessible_name: null,
            text: 'Amount',
          }
        : outcome.blocker?.target === 'submit'
          ? {
              selector: 'div#pm-send-payment',
              bounding_box: null,
              tag: 'div',
              accessible_name: null,
              text: activeScenario.submitLabel,
            }
          : null;

    const snapRef: FocusSnapshot = {
      tag: 'input',
      role: 'textbox',
      accessible_name: 'Reference',
      selector_hint: '#pm-reference',
      bounding_box: null,
      is_visible: true,
    };
    const snapSubmit: FocusSnapshot = {
      tag: variant === 'fixed' ? 'button' : 'div',
      role: variant === 'fixed' ? 'button' : null,
      accessible_name: activeScenario.submitLabel,
      selector_hint: '#pm-send-payment',
      bounding_box: null,
      is_visible: true,
    };
    const toolName = outcome.modality === 'voice' ? 'voice_say' : 'press_tab';
    const nowIso = new Date().toISOString();

    return {
      run_id: runId,
      scenario,
      verdict: outcome.verdict,
      reason_code: reasonCode,
      blocked_element: blockedEl,
      focus_trail: [snapRef],
      screenshots: [],
      agent_kind: outcome.modality,
      agent_mode: 'scripted',
      step_events: [
        {
          step: 1,
          tool: toolName,
          args: { outcome: 'done', typed_text: details.recipient.trim() || 'Test recipient' },
          focused_before: null,
          focused_after: snapRef,
          timestamp: nowIso,
          screenshot_path: null,
        },
        {
          step: 2,
          tool: toolName,
          args: {
            outcome: blocked ? 'blocked' : 'done',
            reason: outcome.blocker?.reason ?? outcome.confirmation ?? 'Completed',
          },
          focused_before: snapRef,
          focused_after: blocked ? snapRef : snapSubmit,
          timestamp: nowIso,
          screenshot_path: null,
        },
      ],
      tokens: { input_tokens: 0, output_tokens: 0, total_tokens: 0 },
      latency_ms: 0,
      cost_usd: 0,
      agent_claim: null,
      agent_claim_reason: null,
      agent_claim_mismatch: false,
      target_ever_focused: !blocked,
      last_focused_element: snapRef,
      skipped_element: blocked && outcome.blocker?.target === 'submit' ? snapSubmit : null,
      variant,
      goal: `Manual ${outcome.modality} check of ${activeScenario.name}`,
      stop_reason: 'completed',
      error: null,
    };
  }

  function handleManualOutcome(outcome: ManualOutcome) {
    const localId = `manual-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const localResult = buildManualResult(localId, outcome);
    activeManualRunIdRef.current = localId;
    recordManualRun(localResult);

    if (apiStatus === 'offline') {
      pendingBackendRunRef.current = null;
      return;
    }

    const recipient = details.recipient.trim();
    const formattedAmount = formatAmount(details.amount);
    const problems = detailsProblems(details);
    const hasValidDetails = Boolean(
      recipient && formattedAmount && !problems.recipient && !problems.amount && !problems.reference,
    );

    const reqPromise = fetch(`${API_BASE}/runs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenario,
        variant,
        mode: 'scripted',
        ...(hasValidDetails
          ? {
              recipient,
              amount: formattedAmount,
              ...(details.reference.trim() ? { reference: details.reference.trim() } : {}),
            }
          : {}),
      }),
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as { run_id?: string };
        if (!data.run_id) return null;
        const upgraded: JourneyResult = { ...localResult, run_id: data.run_id };
        if (activeManualRunIdRef.current === localId) {
          activeManualRunIdRef.current = data.run_id;
        }
        recordManualRun(upgraded, localId);
        return data.run_id;
      })
      .catch(() => null);

    pendingBackendRunRef.current = reqPromise;
  }

  async function handleOpenFixes() {
    setOpeningFixes(true);
    try {
      let targetRunId = activeManualRunIdRef.current;
      if (pendingBackendRunRef.current) {
        const resolved = await Promise.race([
          pendingBackendRunRef.current,
          new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 1500)),
        ]);
        if (resolved) targetRunId = resolved;
      }
      if (targetRunId) {
        navigate(`${to('app-fixes')}/${encodeURIComponent(targetRunId)}`);
      } else {
        navigate(to('app-fixes'));
      }
    } finally {
      setOpeningFixes(false);
    }
  }

  const pageLead =
    activeScenario.id === 'haunted-bank'
      ? 'Haunted Bank · Send a payment independently'
      : `${activeScenario.name} · ${activeScenario.submitLabel} independently`;

  return (
    <Page id={pageId} lead={pageLead}>
      <div className="w-full" data-page={pageId}>
        <PossessionMode
          scenario={scenario}
          onScenarioChange={handleScenarioChange}
          variant={variant}
          onVariantChange={setVariant}
          executionMode={executionMode}
          apiStatus={apiStatus}
          result={null}
          details={details}
          onDetailsChange={setDetails}
          onReset={() => {
            setEditedText(null);
            setEmptyNotice(null);
            setOpeningFixes(false);
            activeManualRunIdRef.current = null;
            pendingBackendRunRef.current = null;
          }}
          modality={agent}
          onModalityChange={handleModalityChange}
          onManualOutcome={handleManualOutcome}
          onOpenFixes={() => void handleOpenFixes()}
          openingFixes={openingFixes}
          voiceCommandText={commandText}
          onVoiceCommandTextChange={(text, src) => {
            setCommandText(text);
            setSource(src);
          }}
          voiceInputSource={source}
          lastSpeechCommand={lastSpeechCommand}
          voiceSpeech={speech}
          voiceNotice={emptyNotice}
        />
      </div>
    </Page>
  );
}
