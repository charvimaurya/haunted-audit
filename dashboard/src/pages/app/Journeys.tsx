import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader /* , Chip */ } from '@heroui/react';
import { ArrowRight, Keyboard, Mic, X } from 'lucide-react';
import { Page } from '../../components/layout/Page';
import { JourneyGhost } from '../../components/journey/JourneyGhost';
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

const UPCOMING_SCENARIOS = [
  {
    domain: 'Insurance',
    name: 'Phantom Insurance',
    description: 'Submit an insurance claim',
  },
  {
    domain: 'Travel & Hospitality',
    name: 'Haunted Horizons',
    description: 'Complete a hotel reservation',
  },
  {
    domain: 'Telecommunications',
    name: 'GhostConnect',
    description: 'Change a mobile plan',
  },
  {
    domain: 'Logistics',
    name: 'Phantom Parcel',
    description: 'Schedule a parcel collection',
  },
  {
    domain: 'Recruitment',
    name: 'Specter Careers',
    description: 'Submit a job application',
  },
  {
    domain: 'Utilities',
    name: 'Haunted Energy',
    description: 'Pay a utility bill',
  },
] as const;

/** Journeys: 9 bundled Possession sandbox domains ready for keyboard-only and voice tests. */
export default function Journeys() {
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!roadmapOpen) return;
    const returnFocusTo = openBtnRef.current;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRoadmapOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      returnFocusTo?.focus();
    };
  }, [roadmapOpen]);

  return (
    <Page id="app-journeys">
      {/* <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-sm text-ink-muted">
          Choose a journey across interactive sandboxes to compare keyboard and voice-command runs before and after remediation.
        </p>
        <Chip size="sm" variant="flat" color="secondary" className="font-mono text-xs">
          Available sandboxes · {SCENARIOS.length}
        </Chip>
      </div> */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SCENARIOS.map((scenario, idx) => {
          const tone = TILE_TONES[idx % TILE_TONES.length];
          return (
          <Card
            key={scenario.id}
            className={`${tone} flex flex-col justify-between text-ink shadow-none transition-colors overflow-hidden`}
          >
            <div className="flex flex-1 flex-col h-full">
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

              <CardBody className="flex flex-1 flex-row items-stretch gap-3 px-5 pt-1 pb-5 min-h-0">
                <div className="flex flex-1 flex-col justify-between min-w-0">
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
                </div>
                <div className="hidden sm:flex h-24 w-24 shrink-0 items-center justify-center" style={{ pointerEvents: 'none' }}>
                  <JourneyGhost scenario={scenario.id} />
                </div>
              </CardBody>
            </div>
          </Card>
          );
        })}
      </div>

      {/* Beyond the current journeys footer (matches Haunted-Audit-Final-Polished_1.html#journeys) */}
      <section
        aria-labelledby="roadmap-footer-heading"
        className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#7c819e] bg-[linear-gradient(105deg,#22343e,#302741_72%,#292039)] shadow-[inset_3px_0_#9dcbd0] px-4 py-3.5 sm:px-5 sm:py-4"
      >
        <div className="grid gap-0.5">
          <small className="text-[11px] font-bold uppercase tracking-wider text-[#b3dedf]">
            ✧ BEYOND THE CURRENT JOURNEYS
          </small>
          <strong id="roadmap-footer-heading" className="text-base font-bold text-[#faf7ff]">
            More domains. More journeys. Fewer barriers.
          </strong>
          <span className="text-xs text-[#d7cde6]">
            Expanding accessibility protection across industries.
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="whitespace-nowrap rounded-full border border-[#a18ab9] bg-[#30283d] px-2.5 py-1 text-[11px] font-medium text-[#f0d9ff]">
            Coming soon
          </span>
          <button
            ref={openBtnRef}
            id="roadmap-open"
            type="button"
            onClick={() => setRoadmapOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#9bc7d1] bg-[#415665] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#4c6575] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c] cursor-pointer"
          >
            <span>Explore Upcoming Scenarios</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </section>

      {roadmapOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center sm:justify-end p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="roadmap-title"
            aria-describedby="roadmap-description"
          >
            <div
              className="fixed inset-0 bg-[#0b0816]/80 backdrop-blur-[2px]"
              onClick={() => setRoadmapOpen(false)}
              aria-hidden="true"
            />
            <div
              id="roadmap-dialog"
              className="relative z-[85] max-h-[calc(100vh-32px)] w-full max-w-[420px] sm:max-w-[500px] overflow-y-auto rounded-[18px] border border-[#8973ad] bg-[#1c192d] p-4 sm:p-6 text-[#f5efff] shadow-[0_24px_70px_rgba(7,5,13,0.75)]"
            >
              <div className="flex items-start justify-between gap-3.5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#a9d9db]">
                    ✧ THE EXPANDING HAUNTED UNIVERSE
                  </span>
                  <h2 id="roadmap-title" className="mt-1.5 mb-0 text-2xl font-bold text-white">
                    Upcoming scenarios
                  </h2>
                </div>
                <button
                  ref={closeBtnRef}
                  id="roadmap-close"
                  type="button"
                  aria-label="Close upcoming scenarios"
                  onClick={() => setRoadmapOpen(false)}
                  className="grid min-h-10 min-w-10 shrink-0 place-items-center rounded-[9px] border border-[#8973ad] bg-[#302741] text-white transition-colors hover:bg-[#41345a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c] cursor-pointer"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <p id="roadmap-description" className="mt-1.5 mb-4.5 text-sm text-[#d7cde6]">
                A preview of potential future domains. These scenarios are roadmap concepts, not available journeys.
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {UPCOMING_SCENARIOS.map((item) => (
                  <article
                    key={item.name}
                    className="rounded-xl border border-[#625a7b] bg-[linear-gradient(120deg,#27313e,#272236)] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b5d9e3]">
                        {item.domain}
                      </span>
                      <span className="whitespace-nowrap rounded-full border border-[#a18ab9] bg-[#30283d] px-2.5 py-0.5 text-[11px] font-medium text-[#f0d9ff]">
                        Coming soon
                      </span>
                    </div>
                    <h3 className="mt-3 mb-1 text-[17px] font-bold text-white">{item.name}</h3>
                    <p className="m-0 text-[13px] text-[#ddd3e8]">{item.description}</p>
                  </article>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3.5">
                <span className="text-xs text-[#cbbbdc]">Roadmap preview · Not yet implemented</span>
                <button
                  id="roadmap-back"
                  type="button"
                  onClick={() => setRoadmapOpen(false)}
                  className="w-full sm:w-auto rounded-lg border border-[#9bc7d1] bg-[#415665] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#4c6575] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c] cursor-pointer"
                >
                  Back to available journeys
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </Page>
  );
}
