import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader, Chip } from '@heroui/react';
import { ArrowRight, ChevronDown, Download, FileDown, Globe, ScanSearch, ShieldAlert } from 'lucide-react';
import { GhostMascot } from '../../components/ghost/GhostMascot';
import { Page } from '../../components/layout/Page';
import { halloweenAudio } from '../../immersion/halloweenAudio';
import { API_BASE } from '../../runs/api';
import { to } from '../../routes';

type AuditType = 'all' | 'labels' | 'contrast' | 'keyboard';

interface ScanFinding {
  rule: string;
  impact: string | null;
  help: string;
  element: string | null;
}

interface ScanResponse {
  target: string;
  count: number;
  total_wcag_count?: number;
  hidden_findings?: ScanFinding[];
  hidden_count?: number;
  audit_type?: AuditType;
  findings: ScanFinding[];
}

const AUDIT_LABELS: Record<AuditType, string> = {
  all: 'Automated WCAG 2.2 AA Scan',
  labels: 'Screen Reader & Labels (Forms / Buttons / Images)',
  contrast: 'Color Contrast & Readability',
  keyboard: 'Keyboard & Focus Structure',
};

function escHtml(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function downloadJsonReport(res: ScanResponse) {
  const blob = new Blob([JSON.stringify({ ...res, generated_at: new Date().toISOString() }, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `haunted-audit-scan-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function openPrintablePdfReport(res: ScanResponse) {
  const win = window.open('', '_blank');
  if (!win) return;
  const hiddenFindings = res.hidden_findings ?? [];
  const totalCount = res.count + hiddenFindings.length;
  const rows = res.findings
    .map(
      (f, idx) =>
        `<tr><td>${idx + 1}</td><td>axe-core</td><td><code>${escHtml(f.rule)}</code></td><td>${escHtml(f.impact ?? 'n/a')}</td><td><code>${escHtml(f.element ?? '--')}</code></td><td>${escHtml(f.help)}</td></tr>`,
    )
    .join('');
  const hiddenRows = hiddenFindings
    .map(
      (f, idx) =>
        `<tr><td>${res.findings.length + idx + 1}</td><td>hidden probe</td><td><code>${escHtml(f.rule)}</code></td><td>${escHtml(f.impact ?? 'n/a')}</td><td><code>${escHtml(f.element ?? '--')}</code></td><td>${escHtml(f.help)}</td></tr>`,
    )
    .join('');
  const statusText = totalCount === 0 ? 'PASSED (0 barriers found)' : `${totalCount} Accessibility Barriers Found (${res.count} axe-core, ${hiddenFindings.length} hidden)`;
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Haunted Audit QA Report</title>
  <style>body{font-family:system-ui,sans-serif;max-width:960px;margin:28px auto;padding:0 16px;color:#111}
  h1{margin:0 0 6px} .meta{color:#444;margin-bottom:18px;font-size:14px}
  .badge{display:inline-block;padding:6px 12px;border-radius:999px;font-weight:700;color:#fff;background:${totalCount === 0 ? '#166534' : '#b91c1c'}}
  table{width:100%;border-collapse:collapse;margin-top:16px;font-size:13px}
  th,td{border:1px solid #ddd;padding:8px;text-align:left;vertical-align:top} th{background:#f4f4f6}
  @media print{.noprint{display:none}}</style></head><body>
  <button class="noprint" onclick="window.print()" style="float:right;padding:8px 14px;cursor:pointer">Save / Print PDF</button>
  <h1>Haunted Audit — Accessibility QA Report</h1>
  <div class="meta">Target: <strong>${escHtml(res.target)}</strong> · Scope: ${escHtml(AUDIT_LABELS[res.audit_type ?? 'all'])} · Generated: ${escHtml(new Date().toLocaleString())}</div>
  <div class="badge">${escHtml(statusText)}</div>
  ${totalCount === 0 ? '<p>No axe-core or hidden keyboard/focus violations matched in this scan.</p>' : `<table><thead><tr><th>#</th><th>Source</th><th>Rule</th><th>Impact</th><th>Element</th><th>Remediation Guidance</th></tr></thead><tbody>${rows}${hiddenRows}</tbody></table>`}
  <script>setTimeout(function(){window.print();},250);</script></body></html>`);
  win.document.close();
}

export default function Scans() {
  const [urlInput, setUrlInput] = useState('');
  const [auditType, setAuditType] = useState<AuditType>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScanResponse | null>(null);

  const hauntedBankUrl = /^https?:\/\//i.test(API_BASE)
    ? `${API_BASE}/sandbox/haunted-bank?variant=broken`
    : typeof window !== 'undefined'
      ? `${window.location.origin}${API_BASE}/sandbox/haunted-bank?variant=broken`
      : 'http://127.0.0.1:8000/sandbox/haunted-bank?variant=broken';

  async function runScan(payload: { variant?: 'broken' | 'fixed'; url?: string }) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, audit_type: auditType }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setError(typeof body?.detail === 'string' ? body.detail : `Scan refused (HTTP ${res.status}).`);
        return;
      }
      const scanData = body as ScanResponse;
      setScanResult(scanData);
      const hidden = scanData.hidden_count ?? scanData.hidden_findings?.length ?? 0;
      if (scanData.count + hidden > 0) {
        halloweenAudio.playBarrierFound();
      } else {
        halloweenAudio.playBarrierFixed();
      }
    } catch {
      setError('Could not reach the audit scanner service.');
    } finally {
      setLoading(false);
    }
  }

  const hiddenFindings = scanResult?.hidden_findings ?? [];
  const hiddenCount = scanResult ? (scanResult.hidden_count ?? hiddenFindings.length) : 3;
  const axeCount = scanResult ? scanResult.count : 3;
  const totalFound = scanResult !== null ? axeCount + hiddenCount : 6;
  const isDefaultBankBaseline = scanResult === null;
  const passed = scanResult !== null && totalFound === 0;

  return (
    <Page id="app-scans">
      <Card className="ha-tone-blue text-ink shadow-none">
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 px-4 pt-2.5 pb-1 sm:px-6 sm:pt-3">
          <div className="flex items-center gap-2.5">
            <ScanSearch size={22} className="ha-tone-eyebrow" aria-hidden="true" />
            <h2 className="m-0 text-lg font-bold">Ghost Hunter Scanner · axe-core + Hidden Barrier Probes</h2>
          </div>
          <Chip size="sm" variant="flat" className="border border-[#625080] bg-[#211a34] text-xs text-[#dcd0f0]">Read-only</Chip>
        </CardHeader>
        <CardBody className="flex flex-col gap-2 px-4 pb-2 sm:px-6 sm:pb-2">
          <p className="m-0 text-sm text-[#e6dfef]">
            Scan any website or click Scan Haunted Bank to compare static axe-core findings with hidden keyboard, focus, and status barriers.
          </p>

          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = urlInput.trim();
              if (!trimmed) {
                setError('Enter a URL to scan (for example, https://www.w3.org/WAI/demos/bad/before/home.html).');
                return;
              }
              if (trimmed === hauntedBankUrl) {
                void runScan({ variant: 'broken' });
              } else {
                void runScan({ url: trimmed });
              }
            }}
          >
            <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div>
                <label htmlFor="scan-url-input" className="mb-0.5 block text-sm font-semibold text-[#e0d7ef]">
                  URL
                </label>
                <input
                  id="scan-url-input"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://www.w3.org/WAI/demos/bad/before/home.html"
                  className="min-h-10 w-full rounded-lg border border-[#74638e] bg-[#141123] px-3 text-base text-white placeholder:text-[#c9bddc]"
                />
              </div>
              <div>
                <label htmlFor="scan-audit-type" className="mb-0.5 block text-sm font-semibold text-[#e0d7ef]">
                  Accessibility check
                </label>
                <select
                  id="scan-audit-type"
                  value={auditType}
                  onChange={(e) => setAuditType(e.target.value as AuditType)}
                  className="min-h-10 w-full rounded-lg border border-[#74638e] bg-[#141123] px-3 text-base text-white"
                >
                  <option value="all">{AUDIT_LABELS.all}</option>
                  <option value="labels">{AUDIT_LABELS.labels}</option>
                  <option value="contrast">{AUDIT_LABELS.contrast}</option>
                  <option value="keyboard">{AUDIT_LABELS.keyboard}</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="submit"
                size="sm"
                isDisabled={loading}
                startContent={<Globe size={15} aria-hidden="true" />}
                className="ha-tone-btn min-h-10 px-4 font-semibold text-white"
              >
                {loading ? 'Scanning…' : 'Scan URL'}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="flat"
                isDisabled={loading}
                onPress={() => {
                  setUrlInput(hauntedBankUrl);
                  void runScan({ variant: 'broken' });
                }}
                className="min-h-10 border border-[#8e7ca7] bg-[#211c32] px-4 font-semibold text-white hover:bg-[#31294a]"
              >
                Scan Haunted Bank
              </Button>
            </div>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-semibold text-ink">Try a verified URL:</span>
            {[
              { label: 'W3C BAD Demo (Inaccessible)', url: 'https://www.w3.org/WAI/demos/bad/before/home.html' },
              { label: 'W3C BAD Demo (Accessible)', url: 'https://www.w3.org/WAI/demos/bad/after/home.html' },
              { label: 'HTTPBin HTML', url: 'https://httpbin.org/html' },
            ].map((sample) => (
              <button
                key={sample.url}
                type="button"
                disabled={loading}
                onClick={() => {
                  setUrlInput(sample.url);
                  void runScan({ url: sample.url });
                }}
                className="rounded-full border border-[#78658e] bg-[#251d38] px-3 py-0.5 text-xs font-semibold text-[#e3d6fc] hover:bg-[#403052] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c] disabled:opacity-50"
              >
                {sample.label}
              </button>
            ))}
          </div>

          {error && (
            <p role="alert" className="m-0 rounded-xl bg-ghost-blocked/15 px-4 py-3 text-sm text-ghost-blocked">
              {error}
            </p>
          )}

          {/* Live Scanned Website Summary Cards (defaults to Haunted Bank 6/3/3 until a website is scanned) */}
          <div className="ha-tone-gold p-2.5 sm:p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="ha-tone-eyebrow text-xs font-bold uppercase tracking-wider">
                {isDefaultBankBaseline
                  ? 'Controlled experiment · recorded (Haunted Bank)'
                  : scanResult.target.includes('haunted_bank')
                    ? 'Haunted Bank scan · live'
                    : 'Scanned website telemetry · live'}
              </span>
              <Chip size="sm" variant="flat" className="border border-[#625080] bg-[#211a34] font-semibold text-xs text-[#dcd0f0]">
                {isDefaultBankBaseline
                  ? 'Three ghosts still hiding'
                  : hiddenCount === 0
                    ? '0 hidden ghosts found'
                    : `${hiddenCount} hidden barrier${hiddenCount === 1 ? '' : 's'} missed by axe-core`}
              </Chip>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-1.5">
              <div className="rounded-xl border border-[#51466d] bg-[#191b32]/90 p-2 text-center">
                <div className="text-xl sm:text-2xl font-black text-white">{totalFound}</div>
                <div className="text-xs font-semibold text-ink-muted mt-0.5">
                  {isDefaultBankBaseline ? 'Known barriers' : 'Total barriers found'}
                </div>
              </div>
              <div className="rounded-xl border border-[#8f735d] bg-[#392e36]/85 p-2 text-center">
                <div className="text-xl sm:text-2xl font-black text-[#f2cf91]">{axeCount}</div>
                <div className="text-xs font-semibold text-[#ffe2ac] mt-0.5">Detected by axe-core</div>
              </div>
              <div className="rounded-xl border border-[#bf687c]/70 bg-[#3b202e]/85 p-2 text-center">
                <div className="text-xl sm:text-2xl font-black text-[#ff9c9c]">{hiddenCount}</div>
                <div className="text-xs font-semibold text-[#ffd2d7] mt-0.5">Hidden from scanner</div>
              </div>
            </div>
            <p className="m-0 text-sm leading-snug text-[#e6dfef]">
              {isDefaultBankBaseline
                ? 'The critical payment control was not among the reported findings. This is not a general scanner accuracy measure.'
                : `Measured directly from ${scanResult.target}. Static rules catch DOM violations, while keyboard/focus/status probes reveal barriers axe-core skips.`}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#d0c8e0]">
                {isDefaultBankBaseline
                  ? 'Haunted Bank broken variant · axe-core vs journey verification'
                  : `Live scan results · ${AUDIT_LABELS[scanResult.audit_type ?? 'all']}`}
              </span>
              <Button
                as={Link}
                to={to('possession')}
                size="sm"
                endContent={<ArrowRight size={15} aria-hidden="true" />}
                className="ha-tone-btn font-semibold text-white"
              >
                Experience the hidden barrier
              </Button>
            </div>
          </div>

          {scanResult && (
            <div
              className={`rounded-xl border p-4 ${
                passed ? 'border-ghost-verified/50 bg-ghost-verified/10' : 'border-ghost-blocked/50 bg-base-surface/60'
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <GhostMascot state={passed ? 'verified' : 'blocked'} size={44} animate={false} />
                  <div>
                    <p className="m-0 text-sm font-semibold text-white">
                      Scanned: <span className="font-mono text-violet-300">{scanResult.target}</span> ({totalFound} total: {axeCount} axe-core, {hiddenCount} hidden)
                    </p>
                    <p className="m-0 text-xs text-ink-muted">
                      {passed
                        ? 'Green Ghost: clean for selected axe-core and hidden keyboard/focus checks.'
                        : `Red Ghost: ${axeCount} axe-core violation(s) and ${hiddenCount} hidden barrier(s) detected on this website.`}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="flat"
                    startContent={<FileDown size={14} aria-hidden="true" />}
                    onPress={() => openPrintablePdfReport(scanResult)}
                    className="bg-violet-600 text-xs font-semibold text-white"
                  >
                    Download PDF Report
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="flat"
                    startContent={<Download size={14} aria-hidden="true" />}
                    onPress={() => downloadJsonReport(scanResult)}
                    className="bg-base-surface text-xs font-semibold text-white"
                  >
                    Export JSON
                  </Button>
                </div>
              </div>

              <details className="group">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-1 py-1 text-xs font-semibold text-[#e3d6fc] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]">
                  <ChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden="true" />
                  <span className="group-open:hidden">Show finding details ({axeCount} axe-core, {hiddenCount} hidden)</span>
                  <span className="hidden group-open:inline">Hide finding details</span>
                </summary>
                <div className="mt-2">
              {scanResult.findings.length === 0 ? (
                <p className="m-0 text-sm text-ghost-verified">
                  No axe-core WCAG 2.x violations reported for this check type.
                </p>
              ) : (
                <ul className="m-0 grid list-none gap-1.5 p-0 md:grid-cols-2" role="list">
                  {scanResult.findings.map((f, i) => (
                    <li key={`${f.rule}-${i}`} className="rounded-lg bg-base/80 px-2.5 py-1.5 text-sm">
                      <span className="font-mono font-bold text-ghost-blocked">{f.rule}</span>
                      {f.impact && <span className="ml-2 text-xs text-ink-muted">({f.impact})</span>}
                      {f.element && <code className="ml-1 sm:ml-2 break-all font-mono text-xs text-violet-300">{f.element}</code>}
                      <p className="m-0 mt-1 text-ink-muted">{f.help}</p>
                    </li>
                  ))}
                </ul>
              )}

              {hiddenFindings.length > 0 && (
                <div className="mt-2 border-t border-[#4b3a66] pt-2">
                  <p className="m-0 mb-2 text-xs font-bold uppercase tracking-wider text-[#ff9c9c]">
                    Hidden from axe-core ({hiddenFindings.length} detected by live keyboard / focus / status probes)
                  </p>
                  <ul className="m-0 grid list-none gap-1.5 p-0 md:grid-cols-3" role="list">
                    {hiddenFindings.map((f, i) => (
                      <li key={`hidden-${f.rule}-${i}`} className="rounded-lg border border-[#bf687c]/40 bg-[#2a1724]/90 px-2.5 py-1.5 text-sm">
                        <span className="font-mono font-bold text-[#ff9c9c]">{f.rule}</span>
                        {f.impact && <span className="ml-2 text-xs text-[#ffd2d7]">({f.impact})</span>}
                        {f.element && <code className="ml-1 sm:ml-2 break-all font-mono text-xs text-[#ffe2ac]">{f.element}</code>}
                        <p className="m-0 mt-1 text-[#f3e9f6]">{f.help}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
                </div>
              </details>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-xl border border-[#584176] bg-[#211a34] px-3 py-2 text-sm text-[#d8c9f0]">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#d8b8ff]" aria-hidden="true" />
            <span>
              Built-in network protection blocks loopback, private networks, and cloud metadata addresses before loading any external URL.
            </span>
          </div>
        </CardBody>
      </Card>
    </Page>
  );
}
