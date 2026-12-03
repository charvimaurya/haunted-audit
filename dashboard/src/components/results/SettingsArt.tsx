/**
 * Decorative ghost artwork for the Settings cards: runner (ghost with terminal), audio (ghost with
 * sound waves), calm (ghost with moon), storage (ghost with database) and diagnostics (ghost with pulse).
 * Local inline SVG with soft gradients. No animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export type SettingsArtKind = 'runner' | 'audio' | 'calm' | 'storage' | 'diagnostics';

const GHOST =
  'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

const COLOR: Record<SettingsArtKind, string> = {
  runner: '#9bb8ff',
  audio: '#c9a3f2',
  calm: '#9ce0ba',
  storage: '#f2b0c8',
  diagnostics: '#ffc978',
};

function Accessory({ kind, color }: { kind: SettingsArtKind; color: string }) {
  const line = { fill: 'none', stroke: color, strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'runner':
      return (
        <g>
          <rect x="22" y="22" width="16" height="12" rx="2" fill="#1b1830" stroke={color} strokeWidth={1.2} />
          <path d="M25 26 L27.5 28 L25 30" {...line} strokeWidth={1.2} />
          <path d="M30 30 H34" {...line} strokeWidth={1.2} />
        </g>
      );
    case 'audio':
      return (
        <g {...line}>
          <path d="M24 26 Q26 30 24 34" />
          <path d="M28 23 Q32 30 28 37" />
          <path d="M32 20 Q38 30 32 40" />
        </g>
      );
    case 'calm':
      return (
        <path
          d="M33 22 A8 8 0 1 0 38 34 A6.5 6.5 0 0 1 33 22 Z"
          fill="#1b2a24"
          stroke={color}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
      );
    case 'storage':
      return (
        <g fill="#2b2050" stroke={color} strokeWidth={1.2}>
          <ellipse cx="30" cy="24" rx="7" ry="2.6" />
          <path d="M23 24 V30 C23 31.4 26.1 32.6 30 32.6 C33.9 32.6 37 31.4 37 30 V24" />
          <path d="M23 30 V35 C23 36.4 26.1 37.6 30 37.6 C33.9 37.6 37 36.4 37 35 V30" />
        </g>
      );
    case 'diagnostics':
      return (
        <g {...line}>
          <circle cx="30" cy="30" r="7" fill="#2b2050" />
          <path d="M24.5 30 H27 L28.5 26.5 L31 33.5 L32.5 30 H35.5" strokeWidth={1.3} />
        </g>
      );
  }
}

export function SettingsArt({ kind, className = '' }: { kind: SettingsArtKind; className?: string }) {
  const color = COLOR[kind];
  const id = `settings-art-${kind}`;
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
      <g transform="translate(2 2) scale(0.95)">
        <path d={GHOST} fill={`url(#${id}-ghost)`} />
        <ellipse cx="9.4" cy="11" rx="1.4" ry="1.7" fill="#15102a" />
        <ellipse cx="14.6" cy="11" rx="1.4" ry="1.7" fill="#15102a" />
      </g>
      <Accessory kind={kind} color={color} />
    </svg>
  );
}
