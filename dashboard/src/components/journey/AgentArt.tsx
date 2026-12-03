/**
 * Decorative ghost artwork for the three agent cards: keyboard (laptop), voice (headset and
 * sound waves) and Ghost Hunter (detective with magnifier). Local inline SVG, no animation.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export type AgentArtKind = 'keyboard' | 'voice' | 'hunter';

const GHOST = 'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

function Accessory({ kind }: { kind: AgentArtKind }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'keyboard':
      return (
        <g {...line}>
          <rect x="1.5" y="17" width="13" height="7" rx="1" />
          <path d="M4 19.5 H5 M7 19.5 H8 M10 19.5 H11" strokeWidth={1.8} />
        </g>
      );
    case 'voice':
      return (
        <g {...line}>
          <path d="M5 13 A7 7 0 0 1 19 13" strokeWidth={1.8} />
          <rect x="3.5" y="12.5" width="3" height="5" rx="1" fill="currentColor" />
          <rect x="17.5" y="12.5" width="3" height="5" rx="1" fill="currentColor" />
          <path d="M21.5 20 Q23.5 22 21.5 24" strokeWidth={1.2} />
          <path d="M1.5 20 Q-0.5 22 1.5 24" strokeWidth={1.2} />
        </g>
      );
    case 'hunter':
      return (
        <g {...line}>
          <path d="M4 7 H20 M7 7 L8.5 2.5 H15.5 L17 7" strokeWidth={1.8} />
          <circle cx="8.5" cy="19" r="4" />
          <path d="M11.5 22 L14.5 25" strokeWidth={2.2} />
        </g>
      );
  }
}

export function AgentArt({ kind, className = '' }: { kind: AgentArtKind; className?: string }) {
  const color = kind === 'keyboard' ? '#9bb8ff' : kind === 'voice' ? '#c9a3f2' : '#ffc978';
  return (
    <svg
      viewBox="0 0 24 26"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
      style={{ color }}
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
