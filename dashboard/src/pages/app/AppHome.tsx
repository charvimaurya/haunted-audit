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
import { ModuleArt, type ModuleArtKind } from '../../components/layout/ModuleArt';
import { APP_NAV, PAGES, to } from '../../routes';

const TOOL_META: Record<string, { icon: LucideIcon; tag: string; art?: ModuleArtKind }> = {
  Scans: { icon: ScanSearch, tag: 'Scanner', art: 'scans' },
  Journeys: { icon: Send, tag: 'Runner', art: 'journeys' },
  Agents: { icon: Users, tag: 'AI Agent', art: 'agents' },
  Findings: { icon: TriangleAlert, tag: 'Triage' },
  Fixes: { icon: Wrench, tag: 'Exorcist', art: 'fixes' },
  Verification: { icon: ShieldCheck, tag: 'Proof' },
  Regression: { icon: Shield, tag: 'Guardrail' },
  Reports: { icon: ChartColumn, tag: 'Metrics', art: 'reports' },
  Settings: { icon: Settings, tag: 'Preferences', art: 'settings' },
};

export default function AppHome() {
  const tools = APP_NAV.filter((item) => item.to !== to('app-home'));

  return (
    <Page id="app-home">
      {/* HeroUI Dashboard Command Banner */}
      <Card className="ha-tone-violet mb-4 text-white shadow-none">
        <CardBody className="flex flex-col gap-2.5 p-3 sm:px-3.5 sm:py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="ha-tone-icon grid h-9 w-9 shrink-0 place-items-center rounded-xl">
              <Ghost size={18} aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="m-0 text-base sm:text-lg font-bold text-white">Start with Possession Mode</h2>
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
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 id="app-tools-heading" className="m-0 text-lg sm:text-xl font-bold font-ui text-white">
            Workspace Modules
          </h2>
          <span className="text-xs text-ink-muted">{tools.length} modules</span>
        </div>
        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3" role="list">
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
                  className={`${modTones[idx % modTones.length]} h-full w-full text-left text-white shadow-none transition-transform hover:-translate-y-0.5`}
                >
                  <CardHeader className="flex items-center justify-between gap-2 px-3.5 pt-2.5 pb-0.5">
                    <div className="flex items-center gap-2.5">
                      <span className="ha-tone-icon grid h-7 w-7 shrink-0 place-items-center rounded-lg">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="text-base font-bold text-white">{item.label}</span>
                    </div>
                    <Chip size="sm" variant="flat" className="ha-tone-eyebrow h-5 bg-[#201c30]/75 text-[11px] font-semibold">
                      {meta.tag}
                    </Chip>
                  </CardHeader>
                  <CardBody className="flex flex-row items-end justify-between gap-3 px-3.5 py-0.5">
                    {def && <span className="text-sm leading-snug text-[#e6dfef]">{def.shows}</span>}
                    {meta.art && <ModuleArt kind={meta.art} className="hidden h-[68px] w-[68px] shrink-0 sm:block" />}
                  </CardBody>
                  <CardFooter className="ha-tone-eyebrow flex items-center justify-between px-3.5 py-1.5 text-xs font-semibold">
                    <span>Open {item.label}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>
    </Page>
  );
}
