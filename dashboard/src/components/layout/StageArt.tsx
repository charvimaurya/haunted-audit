/**
 * High-craft dimensional SVG ghost artwork for the How it works stage cards.
 * Each stage pairs an expressive gradient ghost, atmospheric aura glow, and a
 * sculpted thematic accessory. Purely visual inline SVG: zero animation, zero external assets.
 */
export type StageArtKind = 'discover' | 'investigate' | 'remediate' | 'verify' | 'protect' | 'monitor';

interface StagePalette {
  ghostTop: string;
  ghostBot: string;
  accent: string;
  accentSoft: string;
  deep: string;
  shine: string;
}

const PALETTES: Record<StageArtKind, StagePalette> = {
  discover: {
    ghostTop: '#ebfffe',
    ghostBot: '#65dbd1',
    accent: '#99f3ea',
    accentSoft: '#3bc4ba',
    deep: '#143236',
    shine: '#ffffff',
  },
  investigate: {
    ghostTop: '#f0f7ff',
    ghostBot: '#7db8f5',
    accent: '#9bd0ff',
    accentSoft: '#5ca2f0',
    deep: '#192a4d',
    shine: '#ffffff',
  },
  remediate: {
    ghostTop: '#fff7e8',
    ghostBot: '#edb24d',
    accent: '#ffd480',
    accentSoft: '#d48d2a',
    deep: '#382510',
    shine: '#fff7e0',
  },
  verify: {
    ghostTop: '#edfff5',
    ghostBot: '#67d9a0',
    accent: '#9ef2c5',
    accentSoft: '#3ab57d',
    deep: '#133528',
    shine: '#ffffff',
  },
  protect: {
    ghostTop: '#fff0f5',
    ghostBot: '#f082b0',
    accent: '#ffb5d4',
    accentSoft: '#d9578c',
    deep: '#3d1527',
    shine: '#ffffff',
  },
  monitor: {
    ghostTop: '#f4f0ff',
    ghostBot: '#b695ff',
    accent: '#d7c2ff',
    accentSoft: '#8c66eb',
    deep: '#231747',
    shine: '#ffffff',
  },
};

const GHOST_BODY =
  'M12 2.4 C6.8 2.4 3.8 6 3.8 10.6 V21.2 C3.8 21.8 4.4 22.1 4.9 21.7 L7.2 19.8 L9.6 21.8 C10 22.1 10.6 22.1 11 21.7 L12 20.6 L13 21.7 C13.4 22.1 14 22.1 14.4 21.8 L16.8 19.8 L19.1 21.7 C19.6 22.1 20.2 21.8 20.2 21.2 V10.6 C20.2 6 17.2 2.4 12 2.4 Z';

function Props({ kind, p }: { kind: StageArtKind; p: StagePalette }) {
  switch (kind) {
    case 'discover':
      return (
        <g>
          {/* glowing laptop + keyboard focus target */}
          <rect x="4" y="27.5" width="21" height="12.5" rx="2.6" fill={p.deep} stroke={p.accent} strokeWidth="1.4" />
          <path d="M2.2 41 H26.8" stroke={p.accent} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="14.5" cy="33.7" r="3" fill={p.accentSoft} fillOpacity="0.35" stroke={p.accent} strokeWidth="1.2" />
          <circle cx="14.5" cy="33.7" r="1.1" fill={p.shine} />
          {/* subtle focus corner bracket */}
          <path d="M37.5 11.5 H40 V14" fill="none" stroke={p.accent} strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
        </g>
      );

    case 'investigate':
      return (
        <g>
          {/* backlit magnifying lens + handle over evidence */}
          <circle cx="14.5" cy="31" r="7.4" fill={p.deep} fillOpacity="0.72" stroke={p.accent} strokeWidth="2" />
          <path d="M11 28.4 Q12.6 26.3 15.3 26.1" fill="none" stroke={p.shine} strokeWidth="1.15" strokeLinecap="round" opacity="0.85" />
          <path d="M20 36.5 L25.2 41.7" stroke={p.accentSoft} strokeWidth="3.1" strokeLinecap="round" />
          <path d="M20 36.5 L25.2 41.7" stroke={p.accent} strokeWidth="1.4" strokeLinecap="round" />
          {/* root-cause cross marker inside lens */}
          <path d="M12.3 28.8 L16.7 33.2 M16.7 28.8 L12.3 33.2" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );

    case 'remediate':
      return (
        <g>
          {/* exorcist witch hat */}
          <path
            d="M18.5 13.8 L25.6 3.2 C26.4 2.1 27.8 2.6 27.7 4.1 L28.2 7.5 L31.8 13.8 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M19.5 11.8 H31" stroke="#fbbf24" strokeWidth="1.5" />
          <ellipse cx="25.2" cy="14" rx="11" ry="2" fill={p.deep} stroke={p.accent} strokeWidth="1.2" />
          {/* glowing code patch badge */}
          <rect x="4" y="28.5" width="21" height="12.5" rx="3" fill={p.deep} stroke={p.accent} strokeWidth="1.35" />
          <path
            d="M10.8 32 L8 34.8 L10.8 37.6 M18.2 32 L21 34.8 L18.2 37.6 M15.6 31.4 L13.4 38.2"
            fill="none"
            stroke={p.accent}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'verify':
      return (
        <g>
          {/* verification window card with glowing checkmark */}
          <rect x="4" y="27.5" width="21" height="14" rx="3" fill={p.deep} stroke={p.accent} strokeWidth="1.4" />
          <path d="M4.5 31.3 H24.5" stroke={p.accentSoft} strokeWidth="1.1" opacity="0.65" />
          <path
            d="M10.2 36.2 L13.1 39 L18.8 33.4"
            fill="none"
            stroke={p.shine}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.2 36.2 L13.1 39 L18.8 33.4"
            fill="none"
            stroke={p.accent}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'protect':
      return (
        <g>
          {/* sculpted regression guard shield */}
          <path
            d="M14.5 25.5 L23 28.6 V34.8 C23 39.2 19.3 42.1 14.5 43.4 C9.7 42.1 6 39.2 6 34.8 V28.6 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="34.5" r="3.1" fill={p.accentSoft} fillOpacity="0.45" stroke={p.shine} strokeWidth="1.1" />
          <circle cx="14.5" cy="34.5" r="1.2" fill={p.shine} />
        </g>
      );

    case 'monitor':
      return (
        <g>
          {/* night-watch crescent moon + starry sparkle */}
          <path
            d="M37 8.5 A5.5 5.5 0 1 0 42 15.5 A4.4 4.4 0 0 1 37 8.5 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* luminous binoculars badge */}
          <rect x="4" y="28.5" width="21" height="12.5" rx="4" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <circle cx="10.2" cy="34.8" r="3.4" fill={p.accentSoft} fillOpacity="0.32" stroke={p.accent} strokeWidth="1.35" />
          <circle cx="18.8" cy="34.8" r="3.4" fill={p.accentSoft} fillOpacity="0.32" stroke={p.accent} strokeWidth="1.35" />
          <circle cx="9.4" cy="33.9" r="0.85" fill={p.shine} />
          <circle cx="18" cy="33.9" r="0.85" fill={p.shine} />
        </g>
      );
  }
}

export function StageArt({ kind, className = '' }: { kind: StageArtKind; className?: string }) {
  const p = PALETTES[kind];
  const uid = `stage-art-${kind}`;

  return (
    <svg
      viewBox="0 0 46 46"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={p.ghostTop} />
          <stop offset="100%" stopColor={p.ghostBot} />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.32" />
          <stop offset="70%" stopColor={p.accentSoft} stopOpacity="0.09" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* atmospheric glow aura */}
      <circle cx="25" cy="24" r="19" fill={`url(#${uid}-aura)`} />

      {/* luminous layered ghost character */}
      <g transform="translate(10.5 7.5) scale(1.22)">
        <path d={GHOST_BODY} fill={`url(#${uid}-body)`} />
        {/* subtle brow shine arc */}
        <path
          d="M7 7.5 Q8.4 5 11.4 4.7"
          fill="none"
          stroke={p.shine}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* expressive eyes with specular glint */}
        <ellipse cx="9.3" cy="10.2" rx="1.35" ry="1.65" fill={p.deep} />
        <ellipse cx="14.7" cy="10.2" rx="1.35" ry="1.65" fill={p.deep} />
        <circle cx="9.8" cy="9.6" r="0.48" fill={p.shine} />
        <circle cx="15.2" cy="9.6" r="0.48" fill={p.shine} />
        {/* friendly little smile */}
        <path
          d="M10.4 13.3 Q12 14.5 13.6 13.3"
          fill="none"
          stroke={p.deep}
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.82"
        />
      </g>

      <Props kind={kind} p={p} />
    </svg>
  );
}
