import { useState } from 'react';
import { Button, Card, CardBody, CardHeader, Chip } from '@heroui/react';
import { Activity, Bot, Database, RefreshCw, Shield, Sparkles, Trash2, Volume2, VolumeX } from 'lucide-react';
import { Page } from '../../components/layout/Page';
import { ReportsSettingsGhost } from '../../components/results/ReportsSettingsGhost';
import { useFix } from '../../fixes/fixContext';
import { useImmersion } from '../../immersion/ImmersionContext';
import { API_BASE } from '../../runs/api';
import {
  isHistorySavingEnabled,
  readAuditDefaults,
  setHistorySavingEnabled,
  writeAuditDefaults,
} from '../../runs/possessionHistory';
import { useRun } from '../../runs/runContext';
import type { AgentMode, Variant } from '../../types';

export default function Settings() {
  const { calm, systemReduce, soundOn, toggleCalm, toggleSound } = useImmersion();
  const { variant, mode, setVariant, setMode, history, clearHistory, apiStatus } = useRun();
  const flow = useFix();
  const [defaults, setDefaults] = useState(() => readAuditDefaults());
  const [saveHistory, setSaveHistory] = useState(() => isHistorySavingEnabled());
  const [pingResult, setPingResult] = useState<string | null>(null);
  const [pinging, setPinging] = useState(false);

  const trackedFixCount = Object.keys(flow?.trackedFixes ?? {}).length;

  function applyDefaultVariant(next: Variant) {
    const updated = { ...defaults, variant: next };
    setDefaults(updated);
    writeAuditDefaults(updated);
    setVariant(next);
  }

  function applyDefaultMode(next: AgentMode) {
    const updated = { ...defaults, mode: next };
    setDefaults(updated);
    writeAuditDefaults(updated);
    setMode(next);
  }

  function toggleHistoryPersistence(enabled: boolean) {
    setSaveHistory(enabled);
    setHistorySavingEnabled(enabled);
  }

  async function pingBackend() {
    setPinging(true);
    const t0 = performance.now();
    try {
      const res = await fetch(`${API_BASE}/health`);
      const ms = Math.round(performance.now() - t0);
      setPingResult(res.ok ? `Healthy (HTTP ${res.status}, ${ms} ms)` : `Refused (HTTP ${res.status})`);
    } catch {
      setPingResult('Offline: FastAPI backend did not respond on port 8000.');
    } finally {
      setPinging(false);
    }
  }

  return (
    <Page id="app-settings">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* 1. Default Agent Runner & Target Variant */}
        <Card className="ha-tone-blue text-white shadow-none relative">
          <CardHeader className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-5 sm:pt-5">
            <div className="flex items-center gap-2.5">
              <span className="ha-tone-icon grid h-8 w-8 place-items-center rounded-lg">
                <Bot size={18} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-lg font-bold">Default Runner &amp; Variant</h2>
            </div>
            <Chip size="sm" variant="flat" className="border border-[#62517f] bg-[#27213d] text-[#e3d6ff]">{defaults.mode}</Chip>
          </CardHeader>
          <div className="hidden sm:flex absolute top-2 right-2 h-16 w-16 items-center justify-center" style={{ pointerEvents: 'none' }}>
            <ReportsSettingsGhost type="runner" />
          </div>
          <CardBody className="flex flex-col gap-3 px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="m-0 text-sm text-[#ded5ed]">
              Choose the initial sandbox variant and runner loaded in Possession Mode.
            </p>
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#cbb9e2]">Default Variant</span>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Default bank variant">
                  {(['broken', 'fixed'] as Variant[]).map((v) => (
                    <Button
                      key={v}
                      type="button"
                      size="sm"
                      variant={defaults.variant === v ? 'solid' : 'flat'}
                      onPress={() => applyDefaultVariant(v)}
                      aria-pressed={defaults.variant === v}
                      className={
                        defaults.variant === v
                          ? 'border border-[#bba1e6] bg-[#59437e] font-semibold text-white'
                          : 'border border-[#524363] bg-[#18172a] text-[#e5def2]'
                      }
                    >
                      {v === 'broken' ? 'Broken (Haunted)' : 'Fixed (Clean)'}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#cbb9e2]">Runner Mode</span>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Default agent runner">
                  {(['scripted', 'llm'] as AgentMode[]).map((m) => (
                    <Button
                      key={m}
                      type="button"
                      size="sm"
                      variant={defaults.mode === m ? 'solid' : 'flat'}
                      onPress={() => applyDefaultMode(m)}
                      aria-pressed={defaults.mode === m}
                      className={
                        defaults.mode === m
                          ? 'border border-[#bba1e6] bg-[#59437e] font-semibold text-white'
                          : 'border border-[#524363] bg-[#18172a] text-[#e5def2]'
                      }
                    >
                      {m === 'scripted' ? 'Scripted (0 tokens)' : 'LLM model'}
                    </Button>
                  ))}
                </div>
              </div>
              <p className="m-0 text-xs text-[#c9bddc]">
                Current session: <span className="font-mono text-white">{variant}</span> · <span className="font-mono text-white">{mode}</span>
              </p>
            </div>
          </CardBody>
        </Card>

        {/* 2. Underground Halloween Audio */}
        <Card className="ha-tone-violet text-white shadow-none relative">
          <CardHeader className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-5 sm:pt-5">
            <div className="flex items-center gap-2.5">
              <span className="ha-tone-icon grid h-8 w-8 place-items-center rounded-lg">
                {soundOn ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
              </span>
              <h2 className="m-0 text-lg font-bold">Underground Halloween Audio</h2>
            </div>
            <Chip size="sm" variant="flat" className="border border-[#62517f] bg-[#27213d] text-[#e3d6ff]">{soundOn ? 'On' : 'Off'}</Chip>
          </CardHeader>
          <div className="hidden sm:flex absolute top-2 right-2 h-16 w-16 items-center justify-center" style={{ pointerEvents: 'none' }}>
            <ReportsSettingsGhost type="audio" />
          </div>
          <CardBody className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="m-0 text-sm text-[#ded5ed]">
              Play eerie ambient chimes, cavern drones and haunted sound effects.
            </p>
            <div className="self-end sm:self-auto shrink-0">
              <input
                type="checkbox"
                role="switch"
                className="ha-switch"
                checked={soundOn}
                onChange={() => toggleSound()}
                aria-label="Toggle underground Halloween sound"
              />
            </div>
          </CardBody>
        </Card>

        {/* 3. Calm Mode (Motion Guard) */}
        <Card className="ha-tone-green text-white shadow-none relative">
          <CardHeader className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-5 sm:pt-5">
            <div className="flex items-center gap-2.5">
              <span className="ha-tone-icon grid h-8 w-8 place-items-center rounded-lg">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-lg font-bold">Calm Mode</h2>
            </div>
            <Chip size="sm" variant="flat" className="border border-[#62517f] bg-[#27213d] text-[#e3d6ff]">{calm ? 'On' : 'Off'}</Chip>
          </CardHeader>
          <div className="hidden sm:flex absolute top-2 right-2 h-16 w-16 items-center justify-center" style={{ pointerEvents: 'none' }}>
            <ReportsSettingsGhost type="calm" />
          </div>
          <CardBody className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="m-0 text-sm text-[#ded5ed]">
              Stop decorative ghost animations and transitions for a calmer experience.
              {systemReduce ? ' Currently active from your OS reduced-motion setting.' : ''}
            </p>
            <div className="self-end sm:self-auto shrink-0">
              <input
                type="checkbox"
                role="switch"
                className="ha-switch"
                checked={calm}
                disabled={systemReduce}
                onChange={() => toggleCalm()}
                aria-label="Toggle Calm mode"
              />
            </div>
          </CardBody>
        </Card>

        {/* 4. Local Run Storage & Fix Tracking */}
        <Card className="ha-tone-rose text-white shadow-none relative">
          <CardHeader className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-5 sm:pt-5">
            <div className="flex items-center gap-2.5">
              <span className="ha-tone-icon grid h-8 w-8 place-items-center rounded-lg">
                <Database size={18} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-lg font-bold">Possession Storage &amp; Reset</h2>
            </div>
            <Chip size="sm" variant="flat" className="border border-[#62517f] bg-[#27213d] font-mono text-xs text-[#e3d6ff]">
              {history.length} runs · {trackedFixCount} fixes
            </Chip>
          </CardHeader>
          <div className="hidden sm:flex absolute top-2 right-2 h-16 w-16 items-center justify-center" style={{ pointerEvents: 'none' }}>
            <ReportsSettingsGhost type="storage" />
          </div>
          <CardBody className="flex flex-col gap-3 px-4 pb-4 sm:px-5 sm:pb-5">
            <div className="flex items-center justify-between gap-3">
              <p className="m-0 text-sm text-[#ded5ed]">
                Save recorded journey verdicts and fix rounds in browser storage across reloads (personal details are never saved).
              </p>
              <input
                type="checkbox"
                role="switch"
                className="ha-switch"
                checked={saveHistory}
                onChange={(e) => toggleHistoryPersistence(e.target.checked)}
                aria-label="Toggle saving Possession history locally"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs text-[#c9bddc]">Reset all local run charts and tracked fixes back to unmeasured `--`</span>
              <Button
                type="button"
                size="sm"
                variant="flat"
                isDisabled={history.length === 0 && trackedFixCount === 0}
                startContent={<Trash2 size={14} aria-hidden="true" />}
                onPress={clearHistory}
                className="border border-[#866078] bg-[#30233d] font-semibold text-[#f8d9e3] hover:bg-[#493348]"
              >
                Clear Saved Runs
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* 5. API Diagnostics & Safety Guardrails */}
        <Card className="ha-tone-gold text-white shadow-none md:col-span-2 relative">
          <CardHeader className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-5 sm:pt-5">
            <div className="flex items-center gap-2.5">
              <span className="ha-tone-icon grid h-8 w-8 place-items-center rounded-lg">
                <Activity size={18} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-lg font-bold">Backend Diagnostics &amp; Guardrails</h2>
            </div>
            <Chip
              size="sm"
              variant="flat"
              className={
                apiStatus === 'online'
                  ? 'border border-[#65ae92] bg-[#183b33] font-semibold text-[#b9f3d6]'
                  : 'border border-[#8f735d] bg-[#392e36] font-semibold text-[#ffe2ac]'
              }
            >
              API: {apiStatus}
            </Chip>
          </CardHeader>
          <div className="hidden sm:flex absolute top-2 right-2 h-16 w-16 items-center justify-center" style={{ pointerEvents: 'none' }}>
            <ReportsSettingsGhost type="diagnostics" />
          </div>
          <CardBody className="flex flex-col gap-3 px-4 pb-4 sm:px-5 sm:pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1 text-sm text-[#ded5ed]">
              <span className="flex items-center gap-1.5 text-white">
                <Shield size={15} className="ha-tone-eyebrow" aria-hidden="true" />
                Active Protections: Bundled sandbox agents · Built-in network guard · 1/min public URL scan rate limit
              </span>
              {pingResult && <span className="font-mono text-xs text-[#ffe2ac]">{pingResult}</span>}
            </div>
            <Button
              type="button"
              size="sm"
              isDisabled={pinging}
              startContent={<RefreshCw size={14} className={pinging ? 'animate-spin' : undefined} aria-hidden="true" />}
              onPress={() => void pingBackend()}
              className="ha-tone-btn shrink-0 font-semibold text-white"
            >
              {pinging ? 'Checking…' : 'Test API Connection'}
            </Button>
          </CardBody>
        </Card>
      </div>
    </Page>
  );
}
