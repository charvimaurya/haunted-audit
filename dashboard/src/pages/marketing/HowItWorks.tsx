import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader, Chip } from '@heroui/react';
import { ArrowRight, Bot, Keyboard, Moon, Search, ShieldCheck, Wrench } from 'lucide-react';
import { Page } from '../../components/layout/Page';
import { RoleGhost } from '../../components/how-it-works/RoleGhost';
import { to, type PageId } from '../../routes';

const STAGES: {
  step: string;
  title: string;
  icon: typeof Search;
  summary: string;
  target: PageId;
  action: string;
  tone: string;
  role: 'discover' | 'investigate' | 'remediate' | 'verify' | 'protect' | 'monitor';
}[] = [
  {
    step: 'Stage 01 · Discover',
    title: 'Find & Experience',
    icon: Keyboard,
    summary: 'Discover hidden accessibility barriers through automated scans and immersive keyboard or voice journeys.',
    target: 'possession',
    action: 'Experience a Journey',
    tone: 'ha-tone-teal',
    role: 'discover',
  },
  {
    step: 'Stage 02 · Investigate',
    title: 'Uncover the Cause',
    icon: Bot,
    summary: 'Inspect agent actions, navigation trails, root causes and their technical, human and business impact.',
    target: 'app-agents',
    action: 'Explore Agent Evidence',
    tone: 'ha-tone-blue',
    role: 'investigate',
  },
  {
    step: 'Stage 03 · Remediate',
    title: 'Exorcise the Defect',
    icon: Wrench,
    summary: 'Review targeted code changes and approve remediation before any fix is applied.',
    target: 'app-fixes',
    action: 'Review Proposed Fix',
    tone: 'ha-tone-gold',
    role: 'remediate',
  },
  {
    step: 'Stage 04 · Verify',
    title: 'Prove the Fix',
    icon: ShieldCheck,
    summary: 'Replay keyboard and voice journeys to prove that the approved remediation works.',
    target: 'app-fixes',
    action: 'View Verification',
    tone: 'ha-tone-green',
    role: 'verify',
  },
  {
    step: 'Stage 05 · Protect',
    title: 'Prevent the Return',
    icon: Search,
    summary: 'Deliberately reintroduce defects on a test copy to demonstrate that regression tests catch returning barriers.',
    target: 'app-fixes',
    action: 'Test Regression Guard',
    tone: 'ha-tone-rose',
    role: 'protect',
  },
  {
    step: 'Stage 06 · Monitor',
    title: 'Keep the Night Watch',
    icon: Moon,
    summary: 'Revisit protected journeys, identify returning ghosts and report accessibility regressions.',
    target: 'app-reports',
    action: 'View Night Watch',
    tone: 'ha-tone-violet',
    role: 'monitor',
  },
];

export default function HowItWorks() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <Page id="how-it-works">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STAGES.map(({ step, title, icon: Icon, summary, target, action, tone, role }) => (
            <Card
              key={step}
              className={`${tone} flex flex-col justify-between text-ink shadow-none transition-colors overflow-hidden`}
            >
              <div className="flex flex-col h-full">
                {/* Header with icon and title */}
                <CardHeader className="flex items-center gap-2.5 px-5 pt-5 pb-3">
                  <span className="ha-tone-icon grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h2 className="m-0 text-lg font-bold leading-tight text-ink">{title}</h2>
                  </div>
                </CardHeader>

                {/* Badge and ghost slot */}
                <div className="flex items-start justify-between gap-3 px-5 pb-2">
                  <Chip size="sm" variant="flat" className="ha-tone-eyebrow shrink-0 bg-[#201c30]/80 font-semibold">
                    {step}
                  </Chip>
                  {/* Illustration - hidden below lg (1024px) */}
                  <div
                    className="hidden lg:flex h-20 w-20 shrink-0 items-center justify-center"
                    style={{ pointerEvents: 'none' }}
                  >
                    <RoleGhost role={role} />
                  </div>
                </div>

                {/* Body content */}
                <CardBody className="flex flex-1 flex-col justify-between gap-4 px-5 pb-5">
                  <p className="m-0 text-sm leading-relaxed text-[#e6dfef]">{summary}</p>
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
              </div>
            </Card>
          ))}
        </div>
      </Page>
    </div>
  );
}
