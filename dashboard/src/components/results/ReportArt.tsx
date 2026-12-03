/**
 * Decorative ghost artwork for the Reports cards: completion (ghost with check), barriers
 * (ghost with bars), remediation (ghost with shield) and verifier (ghost with magnifier).
 * Local inline SVG with soft gradients. No animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export type ReportArtKind = 'completion' | 'barriers' | 'remediation' | 'verifier';

const GHOST =
  'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

const COLOR: Record<ReportArtKind, string> = {
  completion: '#9ce0ba',
  barriers: '#a0c2e9',
  remediation: '#d2b5f2',
  verifier: '#d8b8ff',
};

function Accessory({ kind, color }: { kind: ReportArtKind; color: string }) {
  const line = { fill: 'none', stroke: color, strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'completion':
      return (
        <g {...line}>
          <circle cx="30" cy="30" r="6" fill="#1b2a24" />
          <path d="M27 30 L29.3 32.3 L33.5 27.8" strokeWidth={1.6} />
        </g>
      );
    case 'barriers':
      return (
        <g>
          <rect x="2" y="24" width="4" height="10" rx="1" fill={color} opacity="0.85" />
          <rect x="8" y="19" width="4" height="15" rx="1" fill={color} opacity="0.85" />
          <rect x="14" y="27" width="4" height="7" rx="1" fill={color} opacity="0.85" />
        </g>
      );
    case 'remediation':
      return (
        <g {...line}>
          <path d="M9 17 L15 14.5 L21 17 V23 C21 27 18 29.5 15 30.5 C12 29.5 9 27 9 23 Z" fill="#2b2050" />
        </g>
      );
    case 'verifier':
      return (
        <g {...line}>
          <circle cx="11" cy="27" r="5.5" fill="#2b2050" fillOpacity="0.6" />
          <path d="M15 31 L20 36" strokeWidth={2.4} />
        </g>
      );
  }
}

export function ReportArt({ kind, className = '' }: { kind: ReportArtKind; className?: string }) {
  const color = COLOR[kind];
  const id = `report-art-${kind}`;
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-ghost`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6efff" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      <g transform="translate(10 2) scale(0.95)">
        <path d={GHOST} fill={`url(#${id}-ghost)`} />
        <ellipse cx="9.4" cy="11" rx="1.4" ry="1.7" fill="#15102a" />
        <ellipse cx="14.6" cy="11" rx="1.4" ry="1.7" fill="#15102a" />
      </g>
      <Accessory kind={kind} color={color} />
    </svg>
  );
}
