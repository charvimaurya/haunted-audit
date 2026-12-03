import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardFooter, CardHeader, Chip } from '@heroui/react';
import {
  ArrowRight,
  ChartColumn,
  Ghost,
  LayoutGrid,
  ScanSearch,
  Send,
  Settings,
  Shield,
  ShieldCheck,
  TriangleAlert,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Page } from '../../components/layout/Page';
import { DashboardGhost } from '../../components/app/DashboardGhost';
import { APP_NAV, PAGES, to } from '../../routes';

const TOOL_META: Record<string, { icon: LucideIcon; tag: string; ghostRole?: 'scans' | 'journeys' | 'agents' | 'fixes' | 'reports' | 'settings' }> = {
  Scans: { icon: ScanSearch, tag: 'Scanner', ghostRole: 'scans' },
  Journeys: { icon: Send, tag: 'Runner', ghostRole: 'journeys' },
  Agents: { icon: Users, tag: 'AI Agent', ghostRole: 'agents' },
  Findings: { icon: TriangleAlert, tag: 'Triage' },
  Fixes: { icon: Wrench, tag: 'Exorcist', ghostRole: 'fixes' },
  Verification: { icon: ShieldCheck, tag: 'Proof' },
  Regression: { icon: Shield, tag: 'Guardrail' },
  Reports: { icon: ChartColumn, tag: 'Metrics', ghostRole: 'reports' },
  Settings: { icon: Settings, tag: 'Preferences', ghostRole: 'settings' },
};

export default function AppHome() {
  const tools = APP_NAV.filter((item) => item.to !== to('app-home'));

  return (
    <Page id="app-home">
      {/* HeroUI Dashboard Command Banner */}
      <Card className="ha-tone-violet mb-6 text-white shadow-none">
        <CardBody className="flex flex-col gap-4 p-4 sm:p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="ha-tone-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl">
              <Ghost size={24} aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="m-0 text-lg sm:text-xl font-bold text-white">Start with Possession Mode</h2>
                <Chip size="sm" variant="flat" className="border border-[#625080] bg-[#211a34] text-xs font-semibold text-[#dcd0f0]">
                  Haunted Bank Fixture
                </Chip>
              </div>
              <p className="m-0 mt-1 text-sm text-[#e6dfef]">
                Run a keyboard-only or voice-command journey and inspect real barriers. Unmeasured metrics always remain --.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              as={Link}
              to={to('possession')}
              size="sm"
              endContent={<ArrowRight size={15} aria-hidden="true" />}
              className="ha-tone-btn px-4 font-semibold text-white"
            >
              Launch Possession Mode
            </Button>
            <Button
              as={Link}
              to={to('app-reports')}
              size="sm"
              variant="flat"
              className="border border-[#8e7ca7] bg-[#211c32] px-3 font-semibold text-white hover:bg-[#31294a]"
            >
              Reports
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* HeroUI Bento Workspace Grid */}
      <section aria-labelledby="app-tools-heading">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 id="app-tools-heading" className="m-0 text-lg sm:text-xl font-bold font-ui text-white">
            Workspace Modules
          </h2>
          <span className="text-xs text-ink-muted">{tools.length} modules</span>
        </div>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3" role="list">
          {tools.map((item, idx) => {
            const def = PAGES.find((p) => p.path === item.to);
            const meta = TOOL_META[item.label] ?? { icon: LayoutGrid, tag: 'Module' };
            const Icon = meta.icon;
            const modTones = ['ha-tone-blue', 'ha-tone-teal', 'ha-tone-gold', 'ha-tone-rose', 'ha-tone-green', 'ha-tone-violet'];
            return (
              <li key={item.to}>
                <Card
                  as={Link}
                  to={item.to}
                  isPressable
                  className={`${modTones[idx % modTones.length]} h-full w-full text-left text-white shadow-none transition-transform hover:-translate-y-0.5 overflow-hidden`}
                >
                  <div className="flex flex-1 flex-col h-full">
                    <CardHeader className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="ha-tone-icon grid h-8 w-8 shrink-0 place-items-center rounded-lg">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="text-base font-bold text-white">{item.label}</span>
                      </div>
                      <Chip size="sm" variant="flat" className="ha-tone-eyebrow h-5 bg-[#201c30]/75 text-[11px] font-semibold">
                        {meta.tag}
                      </Chip>
                    </CardHeader>
                    <CardBody className="flex flex-1 flex-row items-stretch px-4 py-1.5 gap-3 min-h-0">
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        {def && <span className="text-sm leading-relaxed text-[#e6dfef]">{def.shows}</span>}
                      </div>
                      {meta.ghostRole && (
                        <div className="hidden sm:flex h-24 w-24 shrink-0 items-center justify-center" style={{ pointerEvents: 'none' }}>
                          <DashboardGhost role={meta.ghostRole} />
                        </div>
                      )}
                    </CardBody>
                    <CardFooter className="ha-tone-eyebrow flex items-center justify-between px-4 py-3 text-xs font-semibold">
                      <span>Open {item.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </CardFooter>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>
    </Page>
  );
}
