import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader, Chip } from '@heroui/react';
import { ArrowRight, Bot, Keyboard, Moon, Search, ShieldCheck, Wrench } from 'lucide-react';
import { Page } from '../../components/layout/Page';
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
    target: 'possession',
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
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STAGES.map(({ step, title, icon: Icon, summary, target, action, tone, art }) => (
            <Card
              key={step}
              className={`${tone} flex flex-col justify-between text-ink shadow-none transition-colors`}
            >
              <CardHeader className="flex items-start justify-between gap-2 px-4 pt-3.5 pb-1">
                <div className="flex items-center gap-2">
                  <span className="ha-tone-icon grid h-8 w-8 shrink-0 place-items-center rounded-lg">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <h2 className="m-0 text-base font-bold leading-snug text-ink">{title}</h2>
                </div>
                <Chip size="sm" variant="flat" className="ha-tone-eyebrow shrink-0 bg-[#201c30]/80 font-semibold">
                  {step}
                </Chip>
              </CardHeader>
              <CardBody className="flex flex-1 flex-col justify-between gap-3 px-4 pb-3.5">
                <div className="flex items-end justify-between gap-3">
                  <p className="m-0 text-sm leading-relaxed text-[#e6dfef]">{summary}</p>
                  <StageArt kind={art} className="hidden h-16 w-14 shrink-0 sm:block" />
                </div>
                <div>
                  <Button
                    as={Link}
                    to={to(target)}
                    size="sm"
                    endContent={<ArrowRight size={15} aria-hidden="true" />}
                    className="ha-tone-btn w-full sm:w-auto font-semibold"
                  >
                    {action}
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Page>
    </div>
  );
}
