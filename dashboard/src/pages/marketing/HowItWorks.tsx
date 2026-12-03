import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader } from '@heroui/react';
import { ArrowRight, Bot, Keyboard, Moon, Search, ShieldCheck, Wrench } from 'lucide-react';
import { Page } from '../../components/layout/Page';
import { SidebarArt } from '../../components/layout/SidebarArt';
import { StageArt, type StageArtKind } from '../../components/layout/StageArt';
import { to, type PageId } from '../../routes';

const STAGES: {
  step: string;
  title: string;
  icon: typeof Search;
  summary: string;
  target: PageId;
  action: string;
  tone: string;
  art: StageArtKind;
}[] = [
  {
    step: 'Stage 01 · Discover',
    title: 'Find & Experience',
    icon: Keyboard,
    summary: 'Discover hidden accessibility barriers through automated scans and immersive keyboard or voice journeys.',
    target: 'app-journeys',
    action: 'Experience a Journey',
    tone: 'ha-tone-teal',
    art: 'discover',
  },
  {
    step: 'Stage 02 · Investigate',
    title: 'Uncover the Cause',
    icon: Bot,
    summary: 'Inspect agent actions, navigation trails, root causes and their technical, human and business impact.',
    target: 'app-agents',
    action: 'Explore Agent Evidence',
    tone: 'ha-tone-blue',
    art: 'investigate',
  },
  {
    step: 'Stage 03 · Remediate',
    title: 'Exorcise the Defect',
    icon: Wrench,
    summary: 'Review targeted code changes and approve remediation before any fix is applied.',
    target: 'app-fixes',
    action: 'Review Proposed Fix',
    tone: 'ha-tone-gold',
    art: 'remediate',
  },
  {
    step: 'Stage 04 · Verify',
    title: 'Prove the Fix',
    icon: ShieldCheck,
    summary: 'Replay keyboard and voice journeys to prove that the approved remediation works.',
    target: 'app-fixes',
    action: 'View Verification',
    tone: 'ha-tone-green',
    art: 'verify',
  },
  {
    step: 'Stage 05 · Protect',
    title: 'Prevent the Return',
    icon: Search,
    summary: 'Deliberately reintroduce defects on a test copy to demonstrate that regression tests catch returning barriers.',
    target: 'app-fixes',
    action: 'Test Regression Guard',
    tone: 'ha-tone-rose',
    art: 'protect',
  },
  {
    step: 'Stage 06 · Monitor',
    title: 'Keep the Night Watch',
    icon: Moon,
    summary: 'Revisit protected journeys, identify returning ghosts and report accessibility regressions.',
    target: 'app-reports',
    action: 'View Night Watch',
    tone: 'ha-tone-violet',
    art: 'monitor',
  },
];

export default function HowItWorks() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <Page id="how-it-works">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
          <div className="hidden w-[280px] shrink-0 flex-col gap-3 lg:flex" aria-hidden="true">
            <div className="pointer-events-none relative h-[250px] overflow-hidden rounded-xl border border-[#3a3256] bg-[#15122a]">
              <img
                src="/art/ghost-witch.png"
                alt=""
                draggable={false}
                className="h-full w-full select-none object-cover object-[center_15%]"
              />
            </div>
            <div className="pointer-events-none relative min-h-[200px] flex-1 overflow-hidden rounded-xl border border-[#3a3256] bg-[#15122a]">
              <div className="absolute inset-0">
                <SidebarArt />
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <ol className="m-0 hidden list-none grid-cols-6 gap-1.5 p-0 md:grid" aria-hidden="true">
              {STAGES.map((s) => (
                <li key={s.step} className="h-1 rounded-full bg-gradient-to-r from-[#8b6fd1] to-[#c9a3f2] opacity-80" />
              ))}
            </ol>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {STAGES.map(({ step, title, icon: Icon, summary, target, action, art }) => (
                <Card
                  key={step}
                  className="flex flex-col justify-between rounded-xl border border-[#3a3256] bg-[#1b1831] text-ink shadow-none"
                >
                  <CardHeader className="flex flex-col items-start gap-1.5 px-3.5 pt-3 pb-0">
                    <span className="whitespace-nowrap rounded-full border border-[#4a3f6b] bg-[#241f3a] px-2.5 py-0.5 text-xs font-semibold text-[#d9ccf5]">
                      {step}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[#4a3f6b] bg-[#241f3a] text-[#d9ccf5]">
                        <Icon size={15} aria-hidden="true" />
                      </span>
                      <h2 className="m-0 whitespace-nowrap text-base font-bold leading-snug text-ink">{title}</h2>
                    </div>
                  </CardHeader>
                  <CardBody className="flex flex-1 flex-col justify-between gap-2 px-3.5 pb-3">
                    <div className="flex items-end justify-between gap-3">
                      <p className="m-0 text-sm leading-snug text-[#e6dfef]">{summary}</p>
                      <StageArt kind={art} className="hidden h-14 w-14 shrink-0 sm:block" />
                    </div>
                    <div>
                      <Button
                        as={Link}
                        to={to(target)}
                        size="sm"
                        endContent={<ArrowRight size={15} aria-hidden="true" />}
                        className="w-full whitespace-nowrap border border-[#6a5a8c] bg-[#2a2347] font-semibold text-white hover:bg-[#362c5a] sm:w-auto"
                      >
                        {action}
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Page>
    </div>
  );
}
