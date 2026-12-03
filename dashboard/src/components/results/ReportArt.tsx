/**
 * High-craft dimensional SVG ghost artwork for the Reports cards:
 * completion (ghost with luminous check badge), barriers (ghost with telemetry bars),
 * remediation (ghost with protective shield), and verifier (ghost with optical magnifier).
 * Purely visual inline SVG: zero animation, zero external assets, aria-hidden.
 */
export type ReportArtKind = 'completion' | 'barriers' | 'remediation' | 'verifier';

interface ReportPalette {
  ghostTop: string;
  ghostBot: string;
  accent: string;
  accentSoft: string;
  deep: string;
  shine: string;
}

const PALETTES: Record<ReportArtKind, ReportPalette> = {
  completion: {
    ghostTop: '#edfff5',
    ghostBot: '#67d9a0',
    accent: '#9ef2c5',
    accentSoft: '#3ab57d',
    deep: '#133528',
    shine: '#ffffff',
  },
  barriers: {
    ghostTop: '#f0f7ff',
    ghostBot: '#7db8f5',
    accent: '#9bd0ff',
    accentSoft: '#5ca2f0',
    deep: '#192a4d',
    shine: '#ffffff',
  },
  remediation: {
    ghostTop: '#f5efff',
    ghostBot: '#b695ff',
    accent: '#d7c2ff',
    accentSoft: '#8c66eb',
    deep: '#231747',
    shine: '#ffffff',
  },
  verifier: {
    ghostTop: '#f6efff',
    ghostBot: '#c69cff',
    accent: '#e2ccff',
    accentSoft: '#9d71f5',
    deep: '#24174a',
    shine: '#ffffff',
  },
};

const GHOST_BODY =
  'M12 2.4 C6.8 2.4 3.8 6 3.8 10.6 V21.2 C3.8 21.8 4.4 22.1 4.9 21.7 L7.2 19.8 L9.6 21.8 C10 22.1 10.6 22.1 11 21.7 L12 20.6 L13 21.7 C13.4 22.1 14 22.1 14.4 21.8 L16.8 19.8 L19.1 21.7 C19.6 22.1 20.2 21.8 20.2 21.2 V10.6 C20.2 6 17.2 2.4 12 2.4 Z';

function Accessory({ kind, p }: { kind: ReportArtKind; p: ReportPalette }) {
  switch (kind) {
    case 'completion':
      return (
        <g>
          {/* glowing verified badge */}
          <circle cx="13.5" cy="33.5" r="8.2" fill={p.deep} stroke={p.accent} strokeWidth="1.4" />
          <circle cx="13.5" cy="33.5" r="5.6" fill={p.accentSoft} fillOpacity="0.22" />
          <path
            d="M10.1 33.6 L12.5 36 L17.1 31.1"
            fill="none"
            stroke={p.shine}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'barriers':
      return (
        <g>
          {/* sculpted telemetry chart pill */}
          <rect x="3.5" y="25.5" width="19.5" height="16" rx="3.2" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <rect x="6.5" y="32.5" width="3.4" height="6.2" rx="1" fill={p.accentSoft} stroke={p.accent} strokeWidth="0.9" />
          <rect x="11.5" y="28.5" width="3.4" height="10.2" rx="1" fill={p.accent} />
          <rect x="16.5" y="34.2" width="3.4" height="4.5" rx="1" fill={p.shine} fillOpacity="0.85" />
        </g>
      );
    case 'remediation':
      return (
        <g>
          {/* sculpted protective shield */}
          <path
            d="M13 24.5 L20.8 27.6 V33.6 C20.8 38.2 17.4 41.2 13 42.5 C8.6 41.2 5.2 38.2 5.2 33.6 V27.6 Z"
            fill={p.deep}
            stroke={p.accent}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M13 27.3 L18.2 29.4 V33.4 C18.2 36.6 15.9 38.8 13 39.8 C10.1 38.8 7.8 36.6 7.8 33.4 V29.4 Z"
            fill={p.accentSoft}
            fillOpacity="0.28"
          />
          <path
            d="M10.4 33.7 L12.3 35.6 L15.8 32"
            fill="none"
            stroke={p.shine}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'verifier':
      return (
        <g>
          {/* luminous optical magnifier */}
          <circle cx="12.2" cy="32.2" r="7" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          <circle cx="12.2" cy="32.2" r="4.5" fill={p.accentSoft} fillOpacity="0.28" />
          <path d="M9.6 30.2 Q11.5 28.6 14 29.5" fill="none" stroke={p.shine} strokeWidth="1.15" strokeLinecap="round" />
          <path d="M17.3 37.3 L22.2 42.2" fill="none" stroke={p.accent} strokeWidth="2.3" strokeLinecap="round" />
        </g>
      );
  }
}

export function ReportArt({ kind, className = '' }: { kind: ReportArtKind; className?: string }) {
  const p = PALETTES[kind];
  const uid = `report-art-${kind}`;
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
