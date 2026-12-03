/**
 * Decorative ghost artwork for the three agent cards: keyboard (laptop), voice (headset and
 * sound waves) and Ghost Hunter (detective with magnifier). Local inline SVG with soft
 * gradients and a gentle glow. No animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export type AgentArtKind = 'keyboard' | 'voice' | 'hunter';

const GHOST =
  'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

const PALETTE: Record<AgentArtKind, { ghostLight: string; ghostDeep: string; accent: string; screen: string }> = {
  keyboard: { ghostLight: '#f1f4ff', ghostDeep: '#9bb8ff', accent: '#9bb8ff', screen: '#252c4f' },
  voice: { ghostLight: '#f6efff', ghostDeep: '#b58be6', accent: '#c9a3f2', screen: '#2d2350' },
  hunter: { ghostLight: '#fff6e8', ghostDeep: '#e0a050', accent: '#ffc978', screen: '#3a2c1c' },
};

function Props({ kind, accent, screen }: { kind: AgentArtKind; accent: string; screen: string }) {
  switch (kind) {
    case 'keyboard':
      return (
        <g>
          {/* laptop base */}
          <path d="M1 33 H29 L27.5 35.5 H2.5 Z" fill={accent} opacity="0.55" />
          {/* screen */}
          <rect x="3" y="20" width="23" height="14" rx="1.8" fill={screen} stroke={accent} strokeWidth="1.1" />
          {/* accessibility glyph */}
          <circle cx="14.5" cy="25" r="2.6" fill="none" stroke={accent} strokeWidth="1" />
          <circle cx="14.5" cy="23.6" r="0.6" fill={accent} />
          <path d="M12.6 25.4 H16.4 M14.5 25.8 V28.2 M13.2 28.2 L14.5 26.8 L15.8 28.2" fill="none" stroke={accent} strokeWidth="0.8" strokeLinecap="round" />
        </g>
      );
    case 'voice':
      return (
        <g>
          {/* headset band */}
          <path d="M7 15 Q7 2.5 22 2.5 Q37 2.5 37 15" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          {/* ear cups */}
          <rect x="4.8" y="13.5" width="3.8" height="6.5" rx="1.6" fill={accent} />
          <rect x="35.4" y="13.5" width="3.8" height="6.5" rx="1.6" fill={accent} />
          {/* laptop */}
          <rect x="3" y="20" width="23" height="14" rx="1.8" fill={screen} stroke={accent} strokeWidth="1.1" />
          {/* sound waves */}
          <path
            d="M6 27 H8.5 L10 22.5 L12 31 L14 24 L15.5 28.5 L17 27 H23"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      );
    case 'hunter':
      return (
        <g>
          {/* detective hat on the ghost */}
          <path d="M14 8.5 Q15 3 22 3 Q29 3 30 8.5 Z" fill={screen} stroke={accent} strokeWidth="0.9" />
          <path d="M9 9 Q22 6.2 35 9 Q22 11.2 9 9 Z" fill={accent} opacity="0.9" />
          {/* magnifier */}
          <circle cx="11" cy="27" r="6.2" fill={screen} fillOpacity="0.55" stroke={accent} strokeWidth="1.9" />
          <path d="M15.6 31.6 L21 37" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M8 24.6 Q9.5 23 11.5 22.8" fill="none" stroke="#fff3dc" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
        </g>
      );
  }
}

export function AgentArt({ kind, className = '' }: { kind: AgentArtKind; className?: string }) {
  const p = PALETTE[kind];
  const id = `agent-art-${kind}`;
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-ghost`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.ghostLight} />
          <stop offset="100%" stopColor={p.ghostDeep} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* soft glow behind the ghost */}
      <circle cx="26" cy="20" r="16" fill={`url(#${id}-glow)`} />
      {/* ghost body with a shadow side */}
      <g transform="translate(10 3) scale(1.1)">
        <path d={GHOST} fill={`url(#${id}-ghost)`} />
        <path d="M14 10 Q15 7 18 6.5" fill="none" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" opacity="0.45" />
        <ellipse cx="9.4" cy="11" rx="1.5" ry="1.8" fill="#15102a" />
        <ellipse cx="14.6" cy="11" rx="1.5" ry="1.8" fill="#15102a" />
        <circle cx="9.9" cy="10.4" r="0.45" fill="#ffffff" />
        <circle cx="15.1" cy="10.4" r="0.45" fill="#ffffff" />
      </g>
      <Props kind={kind} accent={p.accent} screen={p.screen} />
    </svg>
  );
}
