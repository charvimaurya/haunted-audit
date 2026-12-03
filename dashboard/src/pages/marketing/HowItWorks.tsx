import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader, Chip } from '@heroui/react';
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
            <div className="pointer-events-none relative h-[250px] overflow-hidden rounded-xl border border-[#6a5a8c] bg-[#17132a] shadow-[0_0_28px_rgba(154,107,230,0.22)]">
              <img
                src="/art/ghost-witch.png"
                alt=""
                draggable={false}
                className="h-full w-full select-none object-cover object-[center_15%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#17132a] to-transparent" />
            </div>
            <div className="pointer-events-none relative min-h-[200px] flex-1 overflow-hidden rounded-xl border border-[#4b3f66] bg-[#17132a]">
              <div className="absolute inset-0">
                <SidebarArt />
              </div>
            </div>
          </div>
          <div className="grid min-w-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {STAGES.map(({ step, title, icon: Icon, summary, target, action, tone, art }) => (
              <Card
                key={step}
                className={`${tone} flex flex-col justify-between text-ink shadow-none transition-colors`}
              >
                <CardHeader className="flex flex-col items-start gap-1.5 px-3.5 pt-3 pb-0">
                  <Chip size="sm" variant="flat" className="ha-tone-eyebrow bg-[#201c30]/80 font-semibold whitespace-nowrap">
                    {step}
                  </Chip>
                  <div className="flex items-center gap-2">
                    <span className="ha-tone-icon grid h-7 w-7 shrink-0 place-items-center rounded-lg">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <h2 className="m-0 whitespace-nowrap text-base font-bold leading-snug text-ink">{title}</h2>
                  </div>
                </CardHeader>
                <CardBody className="flex flex-1 flex-col justify-between gap-2 px-3.5 pb-3">
                  <div className="flex items-end justify-between gap-3">
                    <p className="m-0 text-sm leading-snug text-[#e6dfef]">{summary}</p>
                    <StageArt kind={art} className="hidden h-12 w-10 shrink-0 sm:block" />
                  </div>
                  <div>
                    <Button
                      as={Link}
                      to={to(target)}
                      size="sm"
                      endContent={<ArrowRight size={15} aria-hidden="true" />}
                      className="ha-tone-btn w-full sm:w-auto font-semibold whitespace-nowrap"
                    >
                      {action}
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </Page>
    </div>
  );
}
