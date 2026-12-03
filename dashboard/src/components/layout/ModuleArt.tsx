/**
 * Decorative ghost illustrations for the Dashboard workspace modules: a role-specific ghost
 * with a matching accessory and object. Local inline SVG, no animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export type ModuleArtKind = 'scans' | 'journeys' | 'agents' | 'fixes' | 'reports' | 'settings';

const TONES: Record<ModuleArtKind, string> = {
  scans: '#7fb6e6',
  journeys: '#7fd6d0',
  agents: '#e6b85c',
  fixes: '#b38bdc',
  reports: '#6fd6a6',
  settings: '#b89cff',
};

const GHOST = 'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

function Accessory({ kind }: { kind: ModuleArtKind }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'scans':
      return (
        <g {...line}>
          <circle cx="7" cy="19" r="4" />
          <path d="M10 22 L13 25" strokeWidth={2.2} />
        </g>
      );
    case 'journeys':
      return (
        <g {...line}>
          <path d="M6 11 A7 7 0 0 1 18 11" strokeWidth={2} />
          <rect x="4.5" y="10.5" width="3" height="5" rx="1" fill="currentColor" />
          <rect x="16.5" y="10.5" width="3" height="5" rx="1" fill="currentColor" />
          <path d="M1 20 L11 16 L8 24 Z" />
        </g>
      );
    case 'agents':
      return (
        <g {...line}>
          <path d="M4 7 H20 M7 7 L8.5 2.5 H15.5 L17 7" strokeWidth={1.8} />
          <circle cx="8" cy="19" r="4" />
          <path d="M11 22 L14 25" strokeWidth={2.2} />
        </g>
      );
    case 'fixes':
      return (
        <g {...line}>
          <path d="M5 8 L12 -1 L19 8 Z" fill="currentColor" stroke="none" />
          <path d="M3 8 H21" strokeWidth={1.8} />
          <path d="M4 16 L1 19 L4 22 M10 16 L13 19 L10 22" />
        </g>
      );
    case 'reports':
      return (
        <g {...line}>
          <circle cx="9" cy="11" r="2.4" />
          <circle cx="15" cy="11" r="2.4" />
          <path d="M11.4 11 H12.6" />
          <rect x="2" y="16" width="3" height="7" fill="currentColor" stroke="none" />
          <rect x="7" y="13" width="3" height="10" fill="currentColor" stroke="none" />
          <rect x="12" y="18" width="3" height="5" fill="currentColor" stroke="none" />
        </g>
      );
    case 'settings':
      return (
        <g>
          <circle cx="8" cy="19" r="3.4" fill="none" stroke="currentColor" strokeWidth={3} strokeDasharray="1.6 1.6" />
          <circle cx="8" cy="19" r="2" fill="none" stroke="currentColor" strokeWidth={1.4} />
        </g>
      );
  }
}

export function ModuleArt({ kind, className = '' }: { kind: ModuleArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 26"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
      style={{ color: TONES[kind] }}
    >
      <g transform="translate(3 5) scale(0.75)" fill="currentColor" opacity="0.95">
        <path d={GHOST} />
        <circle cx="9.5" cy="10.5" r="1.4" fill="#120c1d" />
        <circle cx="14.5" cy="10.5" r="1.4" fill="#120c1d" />
      </g>
      <Accessory kind={kind} />
    </svg>
  );
}
