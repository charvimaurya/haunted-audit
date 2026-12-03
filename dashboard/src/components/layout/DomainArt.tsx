/**
 * Decorative domain illustrations for the Journeys cards: a small ghost beside an object that
 * represents each sandbox domain. Local inline SVG, no animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
import type { ScenarioId } from '../../runs/scenarios';

export type DomainArtKind = ScenarioId;

const TONES: Record<DomainArtKind, string> = {
  'haunted-bank': '#7fd6d0',
  'phantom-checkout': '#d6a1f0',
  'cursed-clinic': '#f08c9c',
  'ghost-hr': '#e6b85c',
  'crypt-cloud': '#8fb4ef',
  'specter-gov': '#c9a3f2',
  'haunted-uni': '#8fd6a6',
  'hex-pay': '#f0b35c',
  'necro-stream': '#b89cff',
};

const GHOST = 'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

function Domain({ kind }: { kind: DomainArtKind }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'haunted-bank':
      return (
        <g {...line}>
          <path d="M2 10 L12 3 L22 10 Z" />
          <path d="M5 11 V21 M9 11 V21 M15 11 V21 M19 11 V21" />
          <path d="M2 22.5 H22" strokeWidth={2} />
        </g>
      );
    case 'phantom-checkout':
      return (
        <g {...line}>
          <path d="M1.5 4 H4.5 L8 16 H19 L21.5 8 H6" />
          <circle cx="9.5" cy="20" r="1.6" />
          <circle cx="17" cy="20" r="1.6" />
        </g>
      );
    case 'cursed-clinic':
      return (
        <g {...line}>
          <path d="M9 2 H15 V9 H22 V15 H15 V22 H9 V15 H2 V9 H9 Z" />
        </g>
      );
    case 'ghost-hr':
      return (
        <g {...line}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <circle cx="8" cy="13" r="2.4" />
          <path d="M13 11 H19 M13 15 H17" />
        </g>
      );
    case 'crypt-cloud':
      return (
        <g {...line}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M6 11 L9 13.5 L6 16" />
          <path d="M11 16 H17" />
        </g>
      );
    case 'specter-gov':
      return (
        <g {...line}>
          <path d="M2 9 L12 3 L22 9 Z" />
          <path d="M5 11 V20 M9.5 11 V20 M14.5 11 V20 M19 11 V20" />
          <path d="M2 22 H22" strokeWidth={2} />
        </g>
      );
    case 'haunted-uni':
      return (
        <g {...line}>
          <path d="M12 3 L22 8.5 L12 14 L2 8.5 Z" />
          <path d="M18.5 10.5 V16" />
          <path d="M5 17.5 H19 V22 H5 Z" />
        </g>
      );
    case 'hex-pay':
      return (
        <g {...line}>
          <rect x="2" y="6" width="20" height="13" rx="2" />
          <path d="M2 10 H22" />
          <rect x="5" y="13" width="5" height="3" rx="0.5" />
        </g>
      );
    case 'necro-stream':
      return (
        <g {...line}>
          <rect x="5" y="3" width="14" height="19" rx="1.5" />
          <path d="M8 8 H16 M8 12 H16 M8 16 H13" />
        </g>
      );
  }
}

export function DomainArt({ kind, className = '' }: { kind: DomainArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 26"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
      style={{ color: TONES[kind] }}
    >
      <g transform="translate(9 0) scale(0.46)" fill="currentColor" opacity="0.95">
        <path d={GHOST} />
        <circle cx="9.5" cy="10.5" r="1.4" fill="#120c1d" />
        <circle cx="14.5" cy="10.5" r="1.4" fill="#120c1d" />
      </g>
      <Domain kind={kind} />
    </svg>
  );
}
