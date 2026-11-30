import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PossessionMode } from './PossessionMode';
import { RunNotice } from './RunNotice';
import type { AgentKind } from './AgentToggle';
import { useRun } from '../../runs/runContext';
import { getScenarioDef, isScenarioId, type ScenarioId } from '../../runs/scenarios';
import type { VoiceInputSource } from '../../voice/interpretVoiceCommand';
import { commandsFrom, useVoiceRun } from '../../voice/useVoiceRun';
import { useSpeechInput } from '../../voice/useSpeechInput';
import { commandsFromDetails } from '../../voice/commandsFromDetails';
import { useVoiceDetailsFill } from '../../voice/useVoiceDetailsFill';

/**
 * PossessionJourney: connects the unified dual-panel PossessionMode sandbox
 * to live keyboard (/runs) and voice (/voice-runs) runners, speech input,
 * and split-origin sandbox tab previews without extra duplicated cards.
 */
export function PossessionJourney({ pageId = 'possession' }: { pageId?: 'possession' }) {
  const {
    scenario,
    setScenario,
    variant,
    setVariant,
    mode,
    setMode,
    details,
    setDetails,
    runDetails,
    setVoiceResult,
    result,
    liveEvents,
    isRunning,
    notice,
    run,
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
  const [autoOpenSandbox, setAutoOpenSandbox] = useState(true);
  const [editedText, setEditedText] = useState<string | null>(null);
  const commandText = editedText ?? commandsFromDetails(details, activeScenario.submitLabel).join('\n');
  const setCommandText = (text: string) => setEditedText(text);
  const [source, setSource] = useState<VoiceInputSource>('typed');
  const [emptyNotice, setEmptyNotice] = useState<string | null>(null);
  const voice = useVoiceRun();

  const onDetailsChange = useVoiceDetailsFill(voice.state, details, setDetails);
  const speech = useSpeechInput((text) => {
    setCommandText(text);
    setSource('speech');
    setEmptyNotice(null);
    void voice.start(variant, commandsFrom(text), 'speech', scenario);
  });

  useEffect(() => {
    if (voice.state.phase === 'finished' && voice.state.result) {
      setVoiceResult(voice.state.result);
    }
  }, [voice.state.phase, voice.state.result, setVoiceResult]);

  function handleScenarioChange(nextId: ScenarioId) {
    setScenario(nextId);
    setEditedText(null);
    setEmptyNotice(null);
    const nextParams = new URLSearchParams(params);
    nextParams.set('scenario', nextId);
    setParams(nextParams, { replace: true });
  }

  function handleModalityChange(modality: 'keyboard' | 'voice') {
    setAgent(modality);
    const nextParams = new URLSearchParams(params);
    if (modality === 'voice') {
      nextParams.set('agent', 'voice');
    } else {
      nextParams.delete('agent');
    }
    setParams(nextParams, { replace: true });
  }

  function runKeyboard() {
    setVoiceResult(null);
    const liveTab =
      autoOpenSandbox && typeof window !== 'undefined'
        ? window.open('', '_blank')
        : null;
    if (liveTab) {
      try {
        liveTab.document.open();
        liveTab.document.write(
          '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Launching Haunted Audit Sandbox…</title>' +
          '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#131020;color:#faf7ff;font:600 16px/1.5 ui-sans-serif,system-ui,sans-serif}' +
          '.box{max-width:420px;padding:24px;border:1px solid #655478;border-radius:16px;background:#191b32;text-align:center}' +
          '.sub{margin-top:8px;font-size:13px;font-weight:400;color:#d0c8e0}</style></head>' +
          '<body><div class="box"><div>Starting Haunted Audit sandbox…</div>' +
          '<div class="sub">Connecting to the backend runner and loading the live walkthrough.</div></div></body></html>',
        );
        liveTab.document.close();
      } catch {
        /* ignore popup restrictions in headless / restricted contexts */
      }
    }
    return run({ liveTab });
  }

  function runVoice() {
    const fallbackCommands = commandsFromDetails(
      details.recipient.trim() && details.amount.trim()
        ? details
        : { recipient: 'Test recipient', amount: '50.00', reference: '' },
      activeScenario.submitLabel,
    );
    const commands = commandsFrom(commandText);
    const effective = commands.length > 0 ? commands : fallbackCommands;
    if (effective.length === 0) {
      setEmptyNotice('There are no commands yet. Use Push to talk or Edit to add one.');
      return;
    }
    setEmptyNotice(null);
    void voice.start(variant, effective, source, scenario);
  }

  return (
    <div className="w-full" data-page={pageId}>
      {notice && (
        <div className="mb-3">
          <RunNotice {...notice} />
        </div>
      )}
      <PossessionMode
        scenario={scenario}
        onScenarioChange={handleScenarioChange}
        variant={variant}
        onVariantChange={setVariant}
        agentMode={mode}
        onAgentModeChange={setMode}
        result={result}
        isRunning={isRunning}
        liveEvents={liveEvents}
        runDetails={runDetails}
        details={details}
        onDetailsChange={onDetailsChange}
        onRun={(mod) => (mod === 'voice' ? runVoice() : runKeyboard())}
        onReset={() => {
          setEditedText(null);
          setEmptyNotice(null);
          setVoiceResult(null);
        }}
        modality={agent}
        onModalityChange={handleModalityChange}
        autoOpenSandbox={autoOpenSandbox}
        onAutoOpenSandboxChange={setAutoOpenSandbox}
        voiceCommandText={commandText}
        onVoiceCommandTextChange={(text, src) => {
          setCommandText(text);
          setSource(src);
        }}
        voiceRun={voice.state}
        voiceSpeech={speech}
        voiceNotice={emptyNotice}
      />
    </div>
  );
}
