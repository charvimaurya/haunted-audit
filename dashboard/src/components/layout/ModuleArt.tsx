/**
 * High-craft dimensional SVG ghost artwork for the Dashboard workspace modules.
 * Each module gets its own layered gradients, atmospheric aura glow, expressive ghost,
 * and thematic accessory. Purely visual inline SVG: zero animation, zero external assets.
 */
export type ModuleArtKind = 'scans' | 'journeys' | 'agents' | 'fixes' | 'reports' | 'settings';

interface Palette {
  ghostTop: string;
  ghostBot: string;
  accent: string;
  accentSoft: string;
  deep: string;
  shine: string;
}

const PALETTES: Record<ModuleArtKind, Palette> = {
  scans: {
    ghostTop: '#f0f7ff',
    ghostBot: '#7db8f5',
    accent: '#9bd0ff',
    accentSoft: '#5ca2f0',
    deep: '#192a4d',
    shine: '#ffffff',
  },
  journeys: {
    ghostTop: '#ebfffe',
    ghostBot: '#65dbd1',
    accent: '#99f3ea',
    accentSoft: '#3bc4ba',
    deep: '#16383a',
    shine: '#ffffff',
  },
  agents: {
    ghostTop: '#fff7e8',
    ghostBot: '#edb24d',
    accent: '#ffd480',
    accentSoft: '#d48d2a',
    deep: '#382510',
    shine: '#fff7e0',
  },
  fixes: {
    ghostTop: '#f9efff',
    ghostBot: '#c484fa',
    accent: '#e3b8ff',
    accentSoft: '#9d5ce6',
    deep: '#2b1647',
    shine: '#ffffff',
  },
  reports: {
    ghostTop: '#edfff5',
    ghostBot: '#67d9a0',
    accent: '#9ef2c5',
    accentSoft: '#3ab57d',
    deep: '#133528',
    shine: '#ffffff',
  },
  settings: {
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

function Props({ kind, p }: { kind: ModuleArtKind; p: Palette }) {
  switch (kind) {
    case 'scans':
      return (
        <g>
          {/* subtle target scan arcs top-left */}
          <path
            d="M5 10 V7.5 C5 6.4 5.9 5.5 7 5.5 H9.5"
            fill="none"
            stroke={p.accent}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* glass magnifying lens + handle */}
          <circle cx="15" cy="31" r="7.5" fill={p.deep} fillOpacity="0.65" stroke={p.accent} strokeWidth="2.1" />
          <path d="M11.4 28.4 Q13 26.2 15.8 26" fill="none" stroke={p.shine} strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
          <path d="M20.6 36.6 L25.6 41.6" stroke={p.accentSoft} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M20.6 36.6 L25.6 41.6" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
          {/* focus sparkle inside lens */}
          <circle cx="15" cy="31" r="1.6" fill={p.accent} />
        </g>
      );

    case 'journeys':
      return (
        <g>
          {/* sleek curved headset + glowing mic */}
          <path d="M13 18.5 C13 9.2 37 9.2 37 18.5" fill="none" stroke={p.accent} strokeWidth="2.1" strokeLinecap="round" />
          <rect x="10.2" y="17.2" width="4.2" height="7.4" rx="2" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <rect x="35.6" y="17.2" width="4.2" height="7.4" rx="2" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          {/* miniature sound-wave / key pill */}
          <rect x="4" y="29" width="21" height="12.5" rx="3" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <path
            d="M7.5 35.3 H10 L11.5 31.8 L13.4 38.6 L15.4 32.6 L17 36.8 L18.4 35.3 H21.5"
            fill="none"
            stroke={p.accent}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'agents':
      return (
        <g>
          {/* classic fedora detective hat */}
          <path
            d="M17 13.5 L19.2 6.8 C19.6 5.6 21 5.2 22.8 5.8 L25 6.4 L27.2 5.8 C29 5.2 30.4 5.6 30.8 6.8 L33 13.5 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M17.8 11.4 H32.2" stroke={p.accentSoft} strokeWidth="1.6" />
          <ellipse cx="25" cy="13.8" rx="11.8" ry="2.2" fill={p.deep} stroke={p.accent} strokeWidth="1.2" />
          {/* warm magnifying lens */}
          <circle cx="14.5" cy="31" r="6.8" fill={p.deep} fillOpacity="0.65" stroke={p.accent} strokeWidth="2" />
          <path d="M11.3 28.4 Q12.8 26.5 15.2 26.3" fill="none" stroke={p.shine} strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
          <path d="M19.5 36 L24.5 41" stroke={p.accentSoft} strokeWidth="3.1" strokeLinecap="round" />
          <path d="M19.5 36 L24.5 41" stroke={p.accent} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );

    case 'fixes':
      return (
        <g>
          {/* curved wizard hat with ribbon & buckle */}
          <path
            d="M18.5 14 L25.8 3.2 C26.6 2.1 28 2.6 27.9 4.1 L28.4 7.6 L32 14 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M19.6 12 H31.2" stroke="#fbbf24" strokeWidth="1.5" />
          <ellipse cx="25.4" cy="14.2" rx="11.2" ry="2.1" fill={p.deep} stroke={p.accent} strokeWidth="1.2" />
          {/* glowing code-fix pill badge */}
          <rect x="4" y="28.5" width="21" height="12.5" rx="3" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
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

    case 'reports':
      return (
        <g>
          {/* sleek analyst frames centered over eyes */}
          <rect x="18.8" y="17.5" width="5.4" height="4.8" rx="1.4" fill={p.deep} fillOpacity="0.32" stroke={p.accent} strokeWidth="1.1" />
          <rect x="25.8" y="17.5" width="5.4" height="4.8" rx="1.4" fill={p.deep} fillOpacity="0.32" stroke={p.accent} strokeWidth="1.1" />
          <path d="M24.2 19.8 H25.8" stroke={p.accent} strokeWidth="1.1" />
          {/* ascending luminous bar chart badge */}
          <rect x="4" y="27.5" width="20.5" height="14" rx="3" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <rect x="7.5" y="34.5" width="3" height="4.5" rx="1" fill={p.accentSoft} />
          <rect x="12.5" y="31.5" width="3" height="7.5" rx="1" fill={p.accent} />
          <rect x="17.5" y="29.5" width="3" height="9.5" rx="1" fill={p.shine} opacity="0.92" />
        </g>
      );

    case 'settings':
      return (
        <g>
          {/* clean sculpted 8-tooth cogwheel */}
          <g transform="translate(14 33)">
            <circle cx="0" cy="0" r="8.2" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="-1.5"
                y="-10.2"
                width="3"
                height="2.8"
                rx="0.9"
                fill={p.accent}
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.8" fill={p.accentSoft} opacity="0.4" />
            <circle cx="0" cy="0" r="3" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          </g>
          {/* subtle star sparkle */}
          <path d="M39 11 L39.8 13.4 L42.2 14.2 L39.8 15 L39 17.4 L38.2 15 L35.8 14.2 L38.2 13.4 Z" fill={p.accent} opacity="0.9" />
        </g>
      );
  }
}

export function ModuleArt({ kind, className = '' }: { kind: ModuleArtKind; className?: string }) {
  const p = PALETTES[kind];
  const uid = `mod-art-${kind}`;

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
