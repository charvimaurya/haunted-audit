/**
 * Decorative ghost-with-object illustrations for the How it works stage cards.
 * Local inline SVG, no animation, no external files. Purely visual:
 * aria-hidden, never focusable, ignores pointer events.
 */
export type StageArtKind = 'discover' | 'investigate' | 'remediate' | 'verify' | 'protect' | 'monitor';

const TONES: Record<StageArtKind, string> = {
  discover: '#7fd6e6',
  investigate: '#b59cff',
  remediate: '#ffc978',
  verify: '#7fe8b0',
  protect: '#f08cc7',
  monitor: '#b89cff',
};

const GHOST = 'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

function Object({ kind }: { kind: StageArtKind }) {
  const stroke = 'currentColor';
  const common = { fill: 'none', stroke, strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'discover':
      return (
        <g {...common}>
          <rect x="2" y="13" width="15" height="9" rx="1" />
          <path d="M0 22.5 H19" />
          <circle cx="9.5" cy="17" r="1.6" />
        </g>
      );
    case 'investigate':
      return (
        <g {...common}>
          <circle cx="9" cy="14" r="6" />
          <path d="M13.5 18.5 L19.5 23" strokeWidth={2.4} />
          <path d="M6.5 14 L8.5 12 L6.5 10 M11.5 10 L9.5 12 L11.5 14" />
        </g>
      );
    case 'remediate':
      return (
        <g {...common}>
          <rect x="1.5" y="10" width="19" height="13" rx="1.5" />
          <path d="M1.5 13.5 H20.5" />
          <path d="M8 16.5 L6 18.5 L8 20.5 M14 16.5 L16 18.5 L14 20.5" />
        </g>
      );
    case 'verify':
      return (
        <g {...common}>
          <rect x="1.5" y="10" width="19" height="13" rx="1.5" />
          <path d="M1.5 13.5 H20.5" />
          <path d="M7 18 L9.5 20.5 L15 15" />
        </g>
      );
    case 'protect':
      return (
        <g {...common}>
          <path d="M10 10.5 L17 13 V18 C17 22 14 24 10 25 C6 24 3 22 3 18 V13 Z" />
          <circle cx="10" cy="18" r="2.4" />
          <path d="M10 15.6 V14.4 M7.6 17 H6 M12.4 17 H14" />
        </g>
      );
    case 'monitor':
      return (
        <g {...common}>
          <circle cx="6" cy="18" r="4" />
          <circle cx="16" cy="18" r="4" />
          <path d="M10 17 H12" />
        </g>
      );
  }
}

export function StageArt({ kind, className = '' }: { kind: StageArtKind; className?: string }) {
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
      <Object kind={kind} />
    </svg>
  );
}
