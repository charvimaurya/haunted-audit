import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page } from '../layout/Page';
import { PossessionMode, type ExecutionMode } from './PossessionMode';
import { detailsProblems, formatAmount } from './TestDetailsForm';
// import { RunNotice } from './RunNotice';
import type { AgentKind } from './AgentToggle';
import { API_BASE } from '../../runs/api';
import { useRun } from '../../runs/runContext';
import { getScenarioDef, isScenarioId, type ScenarioId } from '../../runs/scenarios';
import type { VoiceInputSource } from '../../voice/interpretVoiceCommand';
// import { commandsFrom, useVoiceRun } from '../../voice/useVoiceRun';
import { useSpeechInput } from '../../voice/useSpeechInput';
import { commandsFromDetails } from '../../voice/commandsFromDetails';
// import { useVoiceDetailsFill } from '../../voice/useVoiceDetailsFill';

/**
 * PossessionJourney: connects the unified dual-panel PossessionMode sandbox
 * to manual keyboard and voice E2E testing (automated agent mode commented out).
 */
export function PossessionJourney({ pageId = 'possession' }: { pageId?: 'possession' }) {
  const {
    scenario,
    setScenario,
    variant,
    setVariant,
    // mode,
    // setMode,
    details,
    setDetails,
    // runDetails,
    // setVoiceResult,
    // result,
    // liveEvents,
    // isRunning,
    apiStatus,
    // runError,
    // notice,
    // run,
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
  // Manual-only Possession Mode (automated agent mode commented out)
  const [executionMode] = useState<ExecutionMode>('e2e');
  // const [executionMode, setExecutionMode] = useState<ExecutionMode>(
  //   params.get('mode') === 'e2e' ? 'e2e' : 'agent',
  // );
  // const [autoOpenSandbox, setAutoOpenSandbox] = useState(true);
  const [editedText, setEditedText] = useState<string | null>(null);
  const commandText = editedText ?? commandsFromDetails(details, activeScenario.submitLabel).join('\n');
  const setCommandText = (text: string) => setEditedText(text);
  const [source, setSource] = useState<VoiceInputSource>('typed');
  const [emptyNotice, setEmptyNotice] = useState<string | null>(null);
  const [lastSpeechCommand, setLastSpeechCommand] = useState<{ text: string; seq: number } | null>(null);
  const [autoRedirecting, setAutoRedirecting] = useState(false);
  const [autoRedirectError, setAutoRedirectError] = useState<string | null>(null);
  // const voice = useVoiceRun();

  // const onDetailsChange = useVoiceDetailsFill(voice.state, details, setDetails);
  const speech = useSpeechInput((text) => {
    setCommandText(text);
    setSource('speech');
    setEmptyNotice(null);
    setLastSpeechCommand((prev) => ({ text, seq: (prev?.seq ?? 0) + 1 }));
    // if (executionMode === 'agent') {
    //   void voice.start(variant, commandsFrom(text), 'speech', scenario);
    // }
  });

  // useEffect(() => {
  //   if (voice.state.phase === 'finished' && voice.state.result) {
  //     setVoiceResult(voice.state.result);
  //   }
  // }, [voice.state.phase, voice.state.result, setVoiceResult]);

  function handleScenarioChange(nextId: ScenarioId) {
    setScenario(nextId);
    setEditedText(null);
    setEmptyNotice(null);
    setAutoRedirecting(false);
    setAutoRedirectError(null);
    const nextParams = new URLSearchParams(params);
    nextParams.set('scenario', nextId);
    setParams(nextParams, { replace: true });
  }

  function handleModalityChange(modality: 'keyboard' | 'voice') {
    setAgent(modality);
    setEmptyNotice(null);
    setAutoRedirecting(false);
    setAutoRedirectError(null);
    const nextParams = new URLSearchParams(params);
    if (modality === 'voice') {
      nextParams.set('agent', 'voice');
    } else {
      nextParams.delete('agent');
    }
    setParams(nextParams, { replace: true });
  }

  async function triggerAutoRedirectLiveCheck() {
    setAutoRedirectError(null);
    setAutoRedirecting(true);
    const recipient = details.recipient.trim();
    const formattedAmount = formatAmount(details.amount);
    const problems = detailsProblems(details);
    const hasValidDetails = Boolean(
      recipient && formattedAmount && !problems.recipient && !problems.amount && !problems.reference,
    );
    try {
      const res = await fetch(`${API_BASE}/runs`, {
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
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const msg =
          typeof body?.detail === 'string'
            ? body.detail
            : `Live verification could not start (HTTP ${res.status}).`;
        setAutoRedirectError(msg);
        setAutoRedirecting(false);
        return;
      }
      const { run_id } = (await res.json()) as { run_id: string };
      const returnTo =
        typeof window !== 'undefined'
          ? `${window.location.origin}/app/fixes/${encodeURIComponent(run_id)}`
          : `/app/fixes/${encodeURIComponent(run_id)}`;
      const liveUrl = `${API_BASE}/sandbox/${encodeURIComponent(scenario)}?variant=${encodeURIComponent(variant)}&run_id=${encodeURIComponent(run_id)}&return_to=${encodeURIComponent(returnTo)}`;
      window.location.assign(liveUrl);
    } catch {
      setAutoRedirectError('Could not reach the live audit server to start automatic verification.');
      setAutoRedirecting(false);
    }
  }

  // function handleExecutionModeChange(nextExec: ExecutionMode) {
  //   setExecutionMode(nextExec);
  //   setEmptyNotice(null);
  // }

  // function runKeyboard() {
  //   setVoiceResult(null);
  //   const liveTab =
  //     autoOpenSandbox && typeof window !== 'undefined'
  //       ? window.open('', '_blank')
  //       : null;
  //   if (liveTab) {
  //     try {
  //       liveTab.document.open();
  //       liveTab.document.write(
  //         '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Launching Haunted Audit Sandbox…</title>' +
  //         '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#131020;color:#faf7ff;font:600 16px/1.5 ui-sans-serif,system-ui,sans-serif}' +
  //         '.box{max-width:420px;padding:24px;border:1px solid #655478;border-radius:16px;background:#191b32;text-align:center}' +
  //         '.sub{margin-top:8px;font-size:13px;font-weight:400;color:#d0c8e0}</style></head>' +
  //         '<body><div class="box"><div>Starting Haunted Audit sandbox…</div>' +
  //         '<div class="sub">Connecting to the backend runner and loading the live walkthrough.</div></div></body></html>',
  //       );
  //       liveTab.document.close();
  //     } catch {
  //       /* ignore popup restrictions in headless / restricted contexts */
  //     }
  //   }
  //   return run({ liveTab });
  // }

  // function runVoice() {
  //   const commands = commandsFrom(commandText);
  //   if (commands.length === 0) {
  //     setEmptyNotice('No commands yet. Type details in the form, use Push to talk, or Edit commands to add one.');
  //     return;
  //   }
  //   setEmptyNotice(null);
  //   void voice.start(variant, commands, source, scenario);
  // }

  const pageLead = `Manual user check of ${activeScenario.name} (${activeScenario.submitLabel}). Navigate with keyboard or voice yourself to feel the barrier firsthand.`;
  // const pageLead =
  //   executionMode === 'e2e'
  //     ? `Manual user check of ${activeScenario.name} (${activeScenario.submitLabel}). Navigate with keyboard or voice yourself to feel the barrier firsthand.`
  //     : agent === 'voice'
  //       ? `Voice-command run of ${activeScenario.name} (${activeScenario.submitLabel}) targeting controls strictly by accessible label and role.`
  //       : undefined;

  return (
    <Page id={pageId} lead={pageLead}>
      <div className="w-full" data-page={pageId}>
        {/* {(notice || runError) && executionMode === 'agent' && (
          <div className="mb-3">
            <RunNotice
              kind={notice?.kind ?? 'offline'}
              message={notice?.message ?? runError ?? 'The run stopped with an error.'}
            />
          </div>
        )} */}
        <PossessionMode
          scenario={scenario}
          onScenarioChange={handleScenarioChange}
          variant={variant}
          onVariantChange={setVariant}
          // agentMode={mode}
          // onAgentModeChange={setMode}
          executionMode={executionMode}
          // onExecutionModeChange={handleExecutionModeChange}
          apiStatus={apiStatus}
          result={null}
          // isRunning={isRunning}
          // liveEvents={liveEvents}
          // runDetails={runDetails}
          details={details}
          onDetailsChange={setDetails}
          // onRun={(mod) => (mod === 'voice' ? runVoice() : runKeyboard())}
          onReset={() => {
            setEditedText(null);
            setEmptyNotice(null);
            setAutoRedirecting(false);
            setAutoRedirectError(null);
            // setVoiceResult(null);
          }}
          modality={agent}
          onModalityChange={handleModalityChange}
          onBrokenAutoRedirect={triggerAutoRedirectLiveCheck}
          autoRedirecting={autoRedirecting}
          autoRedirectError={autoRedirectError}
          // autoOpenSandbox={autoOpenSandbox}
          // onAutoOpenSandboxChange={setAutoOpenSandbox}
          voiceCommandText={commandText}
          onVoiceCommandTextChange={(text, src) => {
            setCommandText(text);
            setSource(src);
          }}
          voiceInputSource={source}
          lastSpeechCommand={lastSpeechCommand}
          // voiceRun={voice.state}
          voiceSpeech={speech}
          voiceNotice={emptyNotice}
        />
      </div>
    </Page>
  );
}
