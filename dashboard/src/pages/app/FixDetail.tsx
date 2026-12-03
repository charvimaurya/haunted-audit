import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Chip } from '@heroui/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Lock,
  ScanSearch,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { BeforeAfterSplit } from '../../components/fixes/BeforeAfterSplit';
import { ProposedFixPanel, RegressionPanel, VerificationPanel } from '../../components/fixes/FixPanels';
import { GhostMascot } from '../../components/ghost/GhostMascot';
import { Page } from '../../components/layout/Page';
import { ResultState } from '../../components/results/ResultState';
import { useFix } from '../../fixes/fixContext';
import { halloweenAudio } from '../../immersion/halloweenAudio';
import { FIX_STEPS, FIX_STEP_LABEL, to, type FixStep } from '../../routes';
import { scenarioDisplayName } from '../../runs/possessionHistory';
import type { JourneyResult } from '../../types';
import { useRun } from '../../runs/runContext';

const REGRESSION_STEP_INDEX = FIX_STEPS.indexOf('regression');

export default function FixDetail() {
  const { runId } = useParams<{ runId: string }>();

  const { result, apiStatus, isRunning, history } = useRun();
  const flow = useFix();
  const selectRun = flow?.selectRun;

  useEffect(() => {
    if (runId && selectRun) selectRun(runId);
  }, [runId, selectRun]);

  const savedEntry = history.find((item) => item.run_id === runId) ?? null;
  const activeResult: JourneyResult | null =
    flow && flow.selectedResult?.run_id === runId
      ? (flow.selectedResult ?? null)
      : result?.run_id === runId
        ? result
        : null;

  const scenarioName = scenarioDisplayName(activeResult?.scenario ?? savedEntry?.scenario);
  const verdict = activeResult?.verdict ?? savedEntry?.verdict ?? null;
  const blocked = !isRunning && verdict === 'BLOCKED';
  const passed = !isRunning && verdict === 'PASSED';
  const blockedTag = activeResult?.blocked_element?.tag?.toLowerCase();
  const effectiveVariant = activeResult?.variant ?? savedEntry?.variant;
  const effectiveReason = activeResult?.reason_code ?? savedEntry?.reason_code;
  const noAccessibilityBarrier =
    blocked &&
    (blockedTag === 'button' || (effectiveVariant === 'fixed' && effectiveReason === 'NO_ACTIVATION'));

  // Strictly chained milestones: Find -> Fix -> Verify -> Regression
  const findComplete = !isRunning && Boolean(activeResult || savedEntry);
  const fixComplete = findComplete && Boolean(flow?.fix);
  const journeyVerified = fixComplete && flow?.fix?.verify?.verdict === 'PASSED';

  const targetStepIndex = journeyVerified
    ? REGRESSION_STEP_INDEX
    : fixComplete
      ? 2
      : findComplete
        ? 1
        : 0;

  // Monotonic step index per runId: advances automatically, never goes backward
  const [stepIndex, setStepIndex] = useState<number>(targetStepIndex);
  const lastRunIdRef = useRef<string | undefined>(runId);

  useEffect(() => {
    if (lastRunIdRef.current !== runId) {
      lastRunIdRef.current = runId;
      setStepIndex(targetStepIndex);
      return;
    }

    setStepIndex((prev) => Math.max(prev, targetStepIndex));
  }, [runId, targetStepIndex]);

  const prevVerifyStatusRef = useRef<string | undefined>(flow?.fix?.verify?.status);
  const prevRegStatusRef = useRef<string | undefined>(flow?.fix?.regression?.status);
  const fixActionActiveRef = useRef<boolean>(false);

  useEffect(() => {
    const isFixActive =
      Boolean(flow?.busy) ||
      flow?.fix?.verify?.status === 'running' ||
      flow?.fix?.regression?.status === 'running';
    if (isFixActive) {
      fixActionActiveRef.current = true;
    }
  }, [flow?.busy, flow?.fix?.verify?.status, flow?.fix?.regression?.status]);

  useEffect(() => {
    const v = flow?.fix?.verify;
    const prev = prevVerifyStatusRef.current;
    prevVerifyStatusRef.current = v?.status;
    if (fixActionActiveRef.current && v?.status === 'complete' && prev !== 'complete' && v.verdict === 'PASSED') {
      halloweenAudio.playBarrierFixed();
      fixActionActiveRef.current = false;
    }
  }, [flow?.fix?.verify]);

  useEffect(() => {
    const r = flow?.fix?.regression;
    const prev = prevRegStatusRef.current;
    prevRegStatusRef.current = r?.status;
    if (fixActionActiveRef.current && r?.status === 'complete' && prev !== 'complete' && r.verdict === 'BLOCKED') {
      halloweenAudio.playBarrierFound();
      fixActionActiveRef.current = false;
    }
  }, [flow?.fix?.regression]);

  const activeTab: FixStep = FIX_STEPS[stepIndex] ?? 'find';

  // Auto-scroll and auto-focus the newly active step
  const stepRefs = useRef<Partial<Record<FixStep, HTMLElement | null>>>({});
  const prevStepRef = useRef<FixStep>(activeTab);

  useEffect(() => {
    if (prevStepRef.current === activeTab) return;
    prevStepRef.current = activeTab;

    const container = stepRefs.current[activeTab];
    if (!container) return;

    const frame = requestAnimationFrame(() => {
      container.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const primaryControl = container.querySelector<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      (primaryControl ?? container).focus({ preventScroll: true });
    });

    return () => cancelAnimationFrame(frame);
  }, [activeTab]);

  const statusPill = journeyVerified
    ? {
        label: 'Verified',
        dot: 'bg-[#22c55e] shadow-[0_0_8px_#22c55e]',
        cls: 'bg-[#0f2a1b] text-[#6ee7a0] border-[#22c55e55]',
      }
    : noAccessibilityBarrier
      ? {
          label: 'Validation Check',
          dot: 'bg-[#fbbf24] shadow-[0_0_8px_#fbbf24]',
          cls: 'bg-[#2a220b] text-[#fde68a] border-[#fbbf2455]',
        }
      : blocked
        ? {
            label: 'Live Test',
            dot: 'bg-[#ff5a5a] shadow-[0_0_8px_#ff5a5a]',
            cls: 'bg-[#3a1222] text-[#ff8a8a] border-[#ff6b6b55]',
          }
        : {
            label: verdict ?? 'Ready',
            dot: 'bg-[#9aa3c7]',
            cls: 'bg-[#1d2140] text-[#cfd3ee] border-[#2c2a52]',
          };

  // Makes every wrapped card stretch evenly, prevent horizontal overflow, and match the active ring
  const getStepCardClass = (index: number) => {
    const isActive = index === stepIndex;
    const isLocked = index > stepIndex;
    return [
      'flex min-w-0 w-full flex-col overflow-hidden scroll-mt-6 rounded-[18px] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon',
      '[&>*]:h-full [&>*]:w-full [&>*]:min-w-0',
      isActive ? 'ring-1 ring-[#a78bfa]/75 shadow-[0_0_24px_rgba(139,92,246,0.25)]' : '',
      isLocked ? 'pointer-events-none select-none opacity-50' : '',
    ]
      .filter(Boolean)
      .join(' ');
  };

  return (
    <Page id="app-fixes">
      <span className="sr-only" aria-live="polite">
        Current step: {FIX_STEP_LABEL[activeTab]}
      </span>

      {/* Compact responsive context header */}
      <div className="mb-4 flex w-full min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border border-[#51466d] bg-[#191b32] p-3.5 sm:mb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4 sm:py-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
          <Link
            to={to('app-fixes')}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#615478] bg-[#24243b] px-3 text-xs font-semibold text-white transition-colors hover:border-[#bda6d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All Runs</span>
          </Link>
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-[#d2d5ee] sm:gap-2 sm:text-sm">
            <span className="shrink-0 font-mono text-xs text-ink-muted">
              Run {runId ? runId.slice(0, 8) : '—'}
            </span>
            <span className="text-[#7d74a8]" aria-hidden="true">
              ›
            </span>
            <span className="max-w-[180px] truncate font-bold text-white sm:max-w-xs">
              {scenarioName}
            </span>
            <span className="text-[#7d74a8]" aria-hidden="true">
              ›
            </span>
            <span className="font-bold text-[#c9b5ff]">Fixes</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 sm:justify-end sm:gap-2.5">
          {(activeResult?.variant ?? savedEntry?.variant) && (
            <span className="truncate text-xs text-[#9aa3c7]">
              {activeResult?.variant ?? savedEntry?.variant} ·{' '}
              {activeResult?.agent_kind ?? savedEntry?.agent_kind ?? 'keyboard'} (
              {activeResult?.agent_mode ?? savedEntry?.agent_mode})
            </span>
          )}
          <span
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${statusPill.cls}`}
          >
            <span className={`h-2 w-2 rounded-full ${statusPill.dot}`} aria-hidden="true" />
            <span>{statusPill.label}</span>
          </span>
        </div>
      </div>

      {/* Locked 4-Step Linear Pipeline Strip */}
      <nav aria-label="Fix pipeline stages" className="mb-4 sm:mb-5">
        <ol className="v9-fix-strip !grid grid-cols-2 gap-2 sm:!flex sm:flex-wrap sm:items-center sm:gap-2">
          {FIX_STEPS.map((step, index) => {
            const isCompleted = index < stepIndex;
            const isActive = index === stepIndex;
            const isLocked = index > stepIndex;

            return (
              <Fragment key={step}>
                <li className="min-w-0">
                  <div
                    id={`pipeline-step-${step}`}
                    aria-current={isActive ? 'step' : undefined}
                    aria-disabled={isLocked || isCompleted ? 'true' : undefined}
                    className={[
                      'v9-fix-stepbtn flex w-full cursor-default select-none items-center justify-center gap-2 sm:w-auto sm:justify-start',
                      isActive ? 'border-[#a78bfa] text-white shadow-[0_0_16px_rgba(139,92,246,0.35)]' : '',
                      isCompleted ? 'border-[#22c55e55] bg-[#0f2a1b]/70 text-[#6ee7a0]' : '',
                      isLocked ? 'opacity-50' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <span className="v9-fix-stepnum shrink-0" aria-hidden="true">
                      {isCompleted ? (
                        <Check size={12} />
                      ) : isLocked ? (
                        <Lock size={11} />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <span className="truncate">{FIX_STEP_LABEL[step]}</span>
                  </div>
                </li>
                {index < FIX_STEPS.length - 1 && (
                  <li className="v9-fix-arrow hidden sm:block" aria-hidden="true" />
                )}
              </Fragment>
            );
          })}
        </ol>
      </nav>

      {/* Step 1: Barrier Diagnosis Card */}
      {(activeTab === 'find' || blocked || passed) && (
        <section
          ref={(el) => {
            stepRefs.current.find = el;
          }}
          tabIndex={-1}
          aria-label="Barrier Diagnosis"
          className={`mb-4 w-full min-w-0 scroll-mt-6 overflow-hidden rounded-[16px] border bg-[linear-gradient(145deg,#24243b,#191b32_85%)] p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c] sm:mb-5 ${
            activeTab === 'find'
              ? 'border-[#bda6d6] shadow-[0_0_18px_rgba(169,144,208,0.28)]'
              : 'border-[#51466d]'
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3 sm:items-center">
              <div className="shrink-0">
                <GhostMascot
                  state={blocked ? 'blocked' : passed ? 'verified' : 'ready'}
                  size={42}
                  animate={false}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="m-0 flex flex-wrap items-center gap-2 text-sm font-bold text-white">
                  <Search size={15} className="shrink-0 text-[#c084fc]" aria-hidden="true" />
                  <span className="break-words">
                    Find ·{' '}
                    {noAccessibilityBarrier ? (
                      <span className="text-[#fde68a]">
                        Validation reject on accessible &lt;{blockedTag ?? 'button'}&gt; ({effectiveReason ?? 'NO_ACTIVATION'})
                      </span>
                    ) : blocked ? (
                      <span className="text-[#ff8a8a]">
                        Blocked: {activeResult?.reason_code ?? savedEntry?.reason_code ?? 'no reason code'}
                      </span>
                    ) : passed ? (
                      <span className="text-[#6ee7a0]">Passed cleanly on {scenarioName}</span>
                    ) : (
                      'Keyboard Checker Diagnosis'
                    )}
                  </span>
                </p>
                {blocked && (activeResult?.blocked_element || savedEntry?.blocked_selector) && (
                  <p className="m-0 mt-1.5 break-words text-xs leading-relaxed text-[#cfd3ee]">
                    Selector:{' '}
                    <code className="break-all rounded bg-white/5 px-1.5 py-0.5 font-mono text-white">
                      {activeResult?.blocked_element?.selector ?? savedEntry?.blocked_selector}
                    </code>
                    {activeResult?.blocked_element?.tag ? ` · <${activeResult.blocked_element.tag}>` : ''}
                    {activeResult?.blocked_element?.text ? ` · "${activeResult.blocked_element.text}"` : ''}
                  </p>
                )}
                {noAccessibilityBarrier && (
                  <p className="m-0 mt-1.5 break-words text-xs leading-relaxed text-[#fde68a]">
                    All steps reached the accessible native button ({effectiveVariant} page). Confirmation did not appear because form validation rejected the submitted values (e.g., Haunted Bank requires Amount &le; EUR 1000.00), so no accessibility code patch is needed.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              {verdict && (
                <Chip
                  size="sm"
                  variant="flat"
                  color={noAccessibilityBarrier ? 'warning' : verdict === 'BLOCKED' ? 'danger' : 'success'}
                >
                  {noAccessibilityBarrier ? 'VALIDATION' : verdict}
                </Chip>
              )}
              <Button
                as={Link}
                to={to('app-scans')}
                size="sm"
                variant="flat"
                startContent={<ScanSearch size={14} aria-hidden="true" />}
                className="w-full bg-[#1e2340] text-[#dfe3ff] sm:w-auto"
              >
                Run Axe Scan
              </Button>
            </div>
          </div>

          {!activeResult && !savedEntry && (
            <div className="mt-3">
              <ResultState
                result={activeResult}
                apiStatus={apiStatus}
                isRunning={isRunning}
                hint="Start one in Possession Mode."
              />
            </div>
          )}

          {activeTab === 'find' && activeResult?.verdict === 'BLOCKED' && !activeResult.blocked_element && (
            <p className="m-0 mt-2 flex items-center gap-2 text-xs text-[#ff8a8a]">
              <XCircle size={14} className="shrink-0" aria-hidden="true" />
              <span>Run did not reach target control.</span>
            </p>
          )}
        </section>
      )}

      {/* Responsive Pipeline Cards Grid: 1 col (<1024px) -> 2 cols (1024px+) -> 3 cols (1280px+) */}
      <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.15fr)] xl:gap-[22px]">
        {flow && (
          <>
            <div
              ref={(el) => {
                stepRefs.current.fix = el;
              }}
              tabIndex={-1}
              aria-disabled={stepIndex < 1 ? 'true' : undefined}
              className={getStepCardClass(1)}
            >
              <ProposedFixPanel
                result={activeResult}
                apiStatus={apiStatus}
                isRunning={isRunning}
                flow={flow}
                focused={activeTab === 'fix'}
              />
            </div>

            <div
              ref={(el) => {
                stepRefs.current.verify = el;
              }}
              tabIndex={-1}
              aria-disabled={stepIndex < 2 ? 'true' : undefined}
              className={getStepCardClass(2)}
            >
              <VerificationPanel flow={flow} focused={activeTab === 'verify'} />
            </div>

            <div
              ref={(el) => {
                stepRefs.current.regression = el;
              }}
              tabIndex={-1}
              aria-disabled={stepIndex < REGRESSION_STEP_INDEX ? 'true' : undefined}
              className={`${getStepCardClass(REGRESSION_STEP_INDEX)} lg:col-span-2 xl:col-span-1`}
            >
              <RegressionPanel flow={flow} focused={activeTab === 'regression'} />
            </div>
          </>
        )}
      </div>

      {/* Honest Before / After proof once a fix exists */}
      {flow?.fix && (
        <div className="mt-4 w-full min-w-0 overflow-hidden sm:mt-5 flex flex-col gap-4">
          <BeforeAfterSplit fix={flow.fix} />

          {flow.fix.diff && (
            <section
              aria-label="Permanent prevention downloads"
              className="rounded-xl border border-[#5f4d82] bg-[#19162d] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-sm font-bold text-[#faf7ff]">
                  <ShieldCheck size={16} className="text-[#9ce0ba]" aria-hidden="true" />
                  <span>Prevent this barrier from returning in your codebase</span>
                </div>
                <p className="m-0 mt-1 text-xs leading-relaxed text-[#d0c8e0]">
                  Download the approved unified patch to apply with <code className="font-mono text-[#eee5ff]">git apply</code>, and add the generated Playwright keyboard + accessible-name spec to CI.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Button
                  type="button"
                  size="sm"
                  variant="flat"
                  startContent={<Download size={14} aria-hidden="true" />}
                  onPress={() => {
                    const blob = new Blob([flow.fix!.diff!], { type: 'text/plain;charset=utf-8' });
                    const u = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = u;
                    a.download = `haunted-audit-${flow.fix!.fix_id.slice(0, 8)}.patch`;
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(u), 1000);
                  }}
                  className="border border-[#76618f] bg-[#241c3c] font-semibold text-[#f3edff] hover:bg-[#332754]"
                >
                  Download .patch
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="flat"
                  startContent={<Download size={14} aria-hidden="true" />}
                  onPress={() => {
                    const submitName =
                      activeResult?.blocked_element?.text?.trim() || 'Send Payment';
                    const safeName = JSON.stringify(submitName);
                    const spec = [
                      'import { expect, test } from "@playwright/test";',
                      '',
                      `const url = process.env.JOURNEY_URL ?? "http://127.0.0.1:5173";`,
                      '',
                      `test("${scenarioName}: keyboard Tab and accessible role reach " + ${safeName}, async ({ page }) => {`,
                      '  await page.goto(url);',
                      '  await page.getByLabel(/Recipient/i).fill("Test Recipient");',
                      '  await page.getByLabel(/Amount/i).fill("50.00");',
                      '  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());',
                      '',
                      '  let reached = false;',
                      '  for (let i = 0; i < 30 && !reached; i++) {',
                      '    await page.keyboard.press("Tab");',
                      '    reached = await page.evaluate((targetName) => {',
                      '      const el = document.activeElement as HTMLElement | null;',
                      '      if (!el || el === document.body) return false;',
                      '      const label = (el.getAttribute("aria-label") || el.textContent || "").trim();',
                      '      return label === targetName;',
                      `    }, ${safeName});`,
                      '  }',
                      `  expect(reached, ${safeName} + " is not keyboard focusable").toBe(true);`,
                      `  await expect(page.getByRole("button", { name: ${safeName} })).toBeVisible();`,
                      '  await page.keyboard.press("Enter");',
                      '  await expect(page.getByRole("status")).toBeVisible({ timeout: 5_000 });',
                      '});',
                      '',
                    ].join('\n');
                    const blob = new Blob([spec], { type: 'text/plain;charset=utf-8' });
                    const u = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = u;
                    a.download = `journey-guard-${flow.fix!.fix_id.slice(0, 8)}.spec.ts`;
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(u), 1000);
                  }}
                  className="border border-[#5aa382] bg-[#1e3d33] font-semibold text-[#d7faea] hover:bg-[#274f42]"
                >
                  Download CI Guard (.spec.ts)
                </Button>
              </div>
            </section>
          )}
        </div>
      )}

      {/* Responsive footer actions */}
      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button
          as={Link}
          to={to('app-fixes')}
          size="sm"
          variant="flat"
          startContent={<ArrowLeft size={14} aria-hidden="true" />}
          className="w-full border border-[#2c2a52] bg-[#141230] text-[#dfe3ff] sm:w-auto"
        >
          Back to Runs Table
        </Button>
        <Button
          as={Link}
          to={to('app-reports')}
          size="sm"
          color="secondary"
          endContent={
            journeyVerified ? (
              <CheckCircle2 size={14} aria-hidden="true" />
            ) : (
              <ArrowRight size={14} aria-hidden="true" />
            )
          }
          className="w-full bg-violet-600 font-semibold text-white sm:w-auto"
        >
          View Reports
        </Button>
      </div>
    </Page>
  );
}