import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PossessionMode } from './PossessionMode';
import { VoiceCommandsCard } from './VoiceCommandsCard';
import { TestDetailsForm } from './TestDetailsForm';
import type { AgentKind } from './AgentToggle';
import { useRun } from '../../runs/runContext';
import { getScenarioDef, isScenarioId } from '../../runs/scenarios';
import type { VoiceInputSource } from '../../voice/interpretVoiceCommand';
import { commandsFrom, useVoiceRun } from '../../voice/useVoiceRun';
import { useSpeechInput } from '../../voice/useSpeechInput';
import { commandsFromDetails } from '../../voice/commandsFromDetails';
import { useVoiceDetailsFill } from '../../voice/useVoiceDetailsFill';

/**
 * PossessionJourney: renders the Send Payments interactive sandbox container.
 * As specified in 'Journey Send Payments Sandbox Specification.md', outer page/heading
 * clutter is removed so the viewport renders directly the dedicated dual-mode sandbox
 * and minimal floating mode-control toolbar.
 */
export function PossessionJourney({ pageId = 'possession' }: { pageId?: 'possession' }) {
  const {
    scenario,
    setScenario,
    variant,
    details,
    setDetails,
    runDetails,
    setVoiceResult,
    result,
    liveEvents,
    isRunning,
    setVariant,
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

  const isVoice = agent === 'voice';

  useEffect(() => {
    if (voice.state.phase === 'finished' && voice.state.result) setVoiceResult(voice.state.result);
  }, [voice.state.phase, voice.state.result, setVoiceResult]);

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
    return run({ liveTab: null });
  }

  function runVoice() {
    const commands = commandsFrom(commandText);
    if (commands.length === 0) {
      setEmptyNotice('There are no commands yet. Use Push to talk or Edit commands to add one.');
      return;
    }
    setEmptyNotice(null);
    void voice.start(variant, commands, source, scenario);
  }

  return (
    <div className="w-full" data-page={pageId}>
      {/* Interactive Possession Sandbox */}
      <PossessionMode
        scenario={scenario}
        variant={variant}
        result={result}
        isRunning={isRunning || voice.state.phase === 'running'}
        liveEvents={liveEvents}
        runDetails={runDetails}
        modality={agent}
        onModalityChange={handleModalityChange}
        onVariantChange={setVariant}
        onRun={(mod) => (mod === 'voice' ? runVoice() : runKeyboard())}
      />

      {/* Voice Controls Panel when Voice modality is selected */}
      {isVoice && (
        <div className="mt-5 flex flex-col gap-4">
          <div className="rounded-xl border border-[#2d224d] bg-[#120b24] p-4 sm:p-5 shadow-xl">
            <h3 className="m-0 mb-3 text-base font-bold text-white font-ui">Test Details</h3>
            <TestDetailsForm
              details={details}
              onChange={onDetailsChange}
              errors={{}}
              disabled={voice.state.phase === 'running' || isRunning}
            />
          </div>

          <VoiceCommandsCard
            commandText={commandText}
            onCommandTextChange={(text, src) => { setCommandText(text); setSource(src); }}
            source={source}
            run={voice.state}
            speech={speech}
            notice={emptyNotice}
          />
        </div>
      )}
    </div>
  );
}
