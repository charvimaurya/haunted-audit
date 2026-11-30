import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader, Chip } from '@heroui/react';
import { ArrowRight, Keyboard, Mic } from 'lucide-react';
import { Page } from '../../components/layout/Page';
import { to } from '../../routes';
import { SCENARIOS } from '../../runs/scenarios';

const TILE_TONES = [
  'ha-tone-teal',
  'ha-tone-violet',
  'ha-tone-green',
  'ha-tone-gold',
  'ha-tone-blue',
  'ha-tone-rose',
  'ha-tone-violet',
  'ha-tone-gold',
  'ha-tone-green',
] as const;

/** Journeys: 9 bundled Possession sandbox domains ready for keyboard-only and voice tests. */
export default function Journeys() {
  return (
    <Page id="app-journeys">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-sm text-ink-muted">
          Choose a journey across interactive sandboxes to compare keyboard and voice-command runs before and after remediation.
        </p>
        <Chip size="sm" variant="flat" color="secondary" className="font-mono text-xs">
          Available sandboxes · {SCENARIOS.length}
        </Chip>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SCENARIOS.map((scenario, idx) => {
          const tone = TILE_TONES[idx % TILE_TONES.length];
          return (
          <Card
            key={scenario.id}
            className={`${tone} flex flex-col justify-between text-ink shadow-none transition-colors`}
          >
            <CardHeader className="flex flex-col items-start gap-2 px-5 pt-5 pb-2">
              <div className="flex w-full items-center justify-between gap-2">
                <span className="ha-tone-eyebrow text-xs font-bold uppercase tracking-wider">
                  {scenario.category}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#615478] bg-[#201c30]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#e0d5ef]">
                  <Keyboard size={12} aria-hidden="true" />
                  <Mic size={12} aria-hidden="true" />
                  <span>Key + Voice</span>
                </span>
              </div>
              <h2 id={`journey-${scenario.id}`} className="m-0 text-lg font-bold font-ui text-ink">
                {scenario.name}
              </h2>
            </CardHeader>

            <CardBody className="flex flex-1 flex-col justify-between gap-4 px-5 pt-1 pb-5">
              <div className="space-y-2">
                <p className="m-0 text-sm text-[#e6dfef]">{scenario.summary}</p>
                <p className="m-0 text-xs text-[#d7c8ef]">
                  Target action: <strong className="text-white">{scenario.submitLabel}</strong>
                </p>
              </div>
              <div>
                <Button
                  as={Link}
                  to={`${to('possession')}?scenario=${scenario.id}`}
                  size="sm"
                  endContent={<ArrowRight size={14} aria-hidden="true" />}
                  className="ha-tone-btn h-8 w-full px-3 text-xs font-semibold"
                >
                  Experience the Journey
                </Button>
              </div>
            </CardBody>
          </Card>
          );
        })}
      </div>
    </Page>
  );
}
