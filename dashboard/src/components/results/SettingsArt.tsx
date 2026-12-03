/**
 * High-craft dimensional SVG ghost artwork for the Settings cards:
 * runner (ghost with terminal), audio (ghost with resonant sound waves),
 * calm (ghost with serene crescent moon), storage (ghost with vault cylinders),
 * and diagnostics (ghost with telemetry heartbeat monitor).
 * Purely visual inline SVG: zero animation, zero external assets, aria-hidden.
 */
export type SettingsArtKind = 'runner' | 'audio' | 'calm' | 'storage' | 'diagnostics';

interface SettingsPalette {
  ghostTop: string;
  ghostBot: string;
  accent: string;
  accentSoft: string;
  deep: string;
  shine: string;
}

const PALETTES: Record<SettingsArtKind, SettingsPalette> = {
  runner: {
    ghostTop: '#f0f7ff',
    ghostBot: '#7db8f5',
    accent: '#9bd0ff',
    accentSoft: '#5ca2f0',
    deep: '#192a4d',
    shine: '#ffffff',
  },
  audio: {
    ghostTop: '#f5efff',
    ghostBot: '#b695ff',
    accent: '#d7c2ff',
    accentSoft: '#8c66eb',
    deep: '#231747',
    shine: '#ffffff',
  },
  calm: {
    ghostTop: '#edfff5',
    ghostBot: '#67d9a0',
    accent: '#9ef2c5',
    accentSoft: '#3ab57d',
    deep: '#133528',
    shine: '#ffffff',
  },
  storage: {
    ghostTop: '#fff0f5',
    ghostBot: '#f082b0',
    accent: '#ffb5d4',
    accentSoft: '#d9578c',
    deep: '#3d1527',
    shine: '#ffffff',
  },
  diagnostics: {
    ghostTop: '#fff7e8',
    ghostBot: '#edb24d',
    accent: '#ffd480',
    accentSoft: '#d48d2a',
    deep: '#382510',
    shine: '#fff7e0',
  },
};

const GHOST_BODY =
  'M12 2.4 C6.8 2.4 3.8 6 3.8 10.6 V21.2 C3.8 21.8 4.4 22.1 4.9 21.7 L7.2 19.8 L9.6 21.8 C10 22.1 10.6 22.1 11 21.7 L12 20.6 L13 21.7 C13.4 22.1 14 22.1 14.4 21.8 L16.8 19.8 L19.1 21.7 C19.6 22.1 20.2 21.8 20.2 21.2 V10.6 C20.2 6 17.2 2.4 12 2.4 Z';

function Accessory({ kind, p }: { kind: SettingsArtKind; p: SettingsPalette }) {
  switch (kind) {
    case 'runner':
      return (
        <g>
          {/* glowing code terminal badge */}
          <rect x="4" y="27.5" width="21" height="13.5" rx="3" fill={p.deep} stroke={p.accent} strokeWidth="1.35" />
          <path d="M8.5 32.2 L11.5 34.4 L8.5 36.6" fill="none" stroke={p.shine} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.8 36.6 H19.5" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
    case 'audio':
      return (
        <g>
          {/* phantom speaker + acoustic waves */}
          <path
            d="M4.5 31.5 H8 L12.5 27.8 V40.2 L8 36.5 H4.5 C3.7 36.5 3 35.8 3 35 V33 C3 32.2 3.7 31.5 4.5 31.5 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M15.8 30.8 Q18.5 34 15.8 37.2" fill="none" stroke={p.shine} strokeWidth="1.45" strokeLinecap="round" />
          <path d="M19 28.2 Q23 34 19 39.8" fill="none" stroke={p.accent} strokeWidth="1.45" strokeLinecap="round" />
        </g>
      );
    case 'calm':
      return (
        <g>
          {/* serene crescent moon + soft sparkle stars */}
          <circle cx="12.5" cy="34" r="8.2" fill={p.accentSoft} fillOpacity="0.18" />
          <path
            d="M15.6 26.8 A7.2 7.2 0 1 0 19.6 38.6 A5.7 5.7 0 0 1 15.6 26.8 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="28" r="1.15" fill={p.shine} />
          <circle cx="5.5" cy="27.2" r="0.85" fill={p.accent} />
        </g>
      );
    case 'storage':
      return (
        <g>
          {/* layered vault cylinder */}
          <path
            d="M5 29 V38.5 C5 40.3 8.8 41.5 13.5 41.5 C18.2 41.5 22 40.3 22 38.5 V29 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.3"
          />
          <ellipse cx="13.5" cy="29" rx="8.5" ry="2.8" fill={p.accentSoft} fillOpacity="0.35" stroke={p.accent} strokeWidth="1.3" />
          <path d="M5 33.8 C5 35.4 8.8 36.6 13.5 36.6 C18.2 36.6 22 35.4 22 33.8" fill="none" stroke={p.accent} strokeWidth="1.2" />
          <circle cx="18.2" cy="37.8" r="1.1" fill={p.shine} />
        </g>
      );
    case 'diagnostics':
      return (
        <g>
          {/* telemetry monitor badge with crisp ECG pulse */}
          <rect x="4" y="27.5" width="21" height="13.5" rx="3.4" fill={p.deep} stroke={p.accent} strokeWidth="1.35" />
          <path
            d="M6.5 34.4 H9.8 L11.7 30.2 L14.4 38.2 L16.3 33.4 L17.6 34.4 H22"
            fill="none"
            stroke={p.shine}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
  }
}

export function SettingsArt({ kind, className = '' }: { kind: SettingsArtKind; className?: string }) {
  const p = PALETTES[kind];
  const uid = `settings-art-${kind}`;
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
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.34" />
          <stop offset="70%" stopColor={p.accentSoft} stopOpacity="0.1" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* atmospheric glow aura */}
      <circle cx="25" cy="23" r="19" fill={`url(#${uid}-aura)`} />

      {/* luminous layered ghost character */}
      <g transform="translate(11 6.5) scale(1.22)">
        <path d={GHOST_BODY} fill={`url(#${uid}-body)`} />
        <path
          d="M7 7.5 Q8.4 5 11.4 4.7"
          fill="none"
          stroke={p.shine}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.55"
        />
        <ellipse cx="9.3" cy="10.2" rx="1.35" ry="1.65" fill={p.deep} />
        <ellipse cx="14.7" cy="10.2" rx="1.35" ry="1.65" fill={p.deep} />
        <circle cx="9.8" cy="9.6" r="0.48" fill={p.shine} />
        <circle cx="15.2" cy="9.6" r="0.48" fill={p.shine} />
        <path
          d="M10.4 13.3 Q12 14.5 13.6 13.3"
          fill="none"
          stroke={p.deep}
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.82"
        />
      </g>

      <Accessory kind={kind} p={p} />
    </svg>
  );
}
