/**
 * High-craft dimensional domain illustrations for the Journeys cards:
 * each sandbox domain pairs a sculpted, backlit domain emblem with our friendly mini-ghost.
 * Local inline SVG, zero animation, zero external assets.
 */
import type { ScenarioId } from '../../runs/scenarios';

export type DomainArtKind = ScenarioId;

interface DomainPalette {
  ghostTop: string;
  ghostBot: string;
  accent: string;
  accentSoft: string;
  deep: string;
  shine: string;
}

const PALETTES: Record<DomainArtKind, DomainPalette> = {
  'haunted-bank': {
    ghostTop: '#ebfffe',
    ghostBot: '#65dbd1',
    accent: '#99f3ea',
    accentSoft: '#3bc4ba',
    deep: '#143236',
    shine: '#ffffff',
  },
  'phantom-checkout': {
    ghostTop: '#f9efff',
    ghostBot: '#c788f5',
    accent: '#e6baff',
    accentSoft: '#a15ee6',
    deep: '#291547',
    shine: '#ffffff',
  },
  'cursed-clinic': {
    ghostTop: '#fff0f3',
    ghostBot: '#f08298',
    accent: '#ffb5c4',
    accentSoft: '#d95772',
    deep: '#3d1522',
    shine: '#ffffff',
  },
  'ghost-hr': {
    ghostTop: '#fff7e8',
    ghostBot: '#edb24d',
    accent: '#ffd480',
    accentSoft: '#d48d2a',
    deep: '#382510',
    shine: '#fff7e0',
  },
  'crypt-cloud': {
    ghostTop: '#f0f7ff',
    ghostBot: '#7db8f5',
    accent: '#9bd0ff',
    accentSoft: '#5ca2f0',
    deep: '#192a4d',
    shine: '#ffffff',
  },
  'specter-gov': {
    ghostTop: '#f4f0ff',
    ghostBot: '#b695ff',
    accent: '#d7c2ff',
    accentSoft: '#8c66eb',
    deep: '#231747',
    shine: '#ffffff',
  },
  'haunted-uni': {
    ghostTop: '#edfff5',
    ghostBot: '#67d9a0',
    accent: '#9ef2c5',
    accentSoft: '#3ab57d',
    deep: '#133528',
    shine: '#ffffff',
  },
  'hex-pay': {
    ghostTop: '#fff5e6',
    ghostBot: '#f0a64d',
    accent: '#ffcf87',
    accentSoft: '#d67e22',
    deep: '#3b210d',
    shine: '#fff7e0',
  },
  'necro-stream': {
    ghostTop: '#f2efff',
    ghostBot: '#a78bfa',
    accent: '#cbb5ff',
    accentSoft: '#7c5ce6',
    deep: '#201645',
    shine: '#ffffff',
  },
};

const MINI_GHOST =
  'M12 2.4 C6.8 2.4 3.8 6 3.8 10.6 V21.2 C3.8 21.8 4.4 22.1 4.9 21.7 L7.2 19.8 L9.6 21.8 C10 22.1 10.6 22.1 11 21.7 L12 20.6 L13 21.7 C13.4 22.1 14 22.1 14.4 21.8 L16.8 19.8 L19.1 21.7 C19.6 22.1 20.2 21.8 20.2 21.2 V10.6 C20.2 6 17.2 2.4 12 2.4 Z';

function MiniGhost({ p, x, y, scale }: { p: DomainPalette; x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={MINI_GHOST} fill={`url(#dom-ghost-${p.accentSoft.slice(1)})`} />
      <path d="M7.2 7.4 Q8.6 5.2 11.4 4.8" fill="none" stroke={p.shine} strokeWidth="0.95" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="9.3" cy="10.2" rx="1.4" ry="1.7" fill={p.deep} />
      <ellipse cx="14.7" cy="10.2" rx="1.4" ry="1.7" fill={p.deep} />
      <circle cx="9.8" cy="9.6" r="0.5" fill={p.shine} />
      <circle cx="15.2" cy="9.6" r="0.5" fill={p.shine} />
    </g>
  );
}

function DomainEmblem({ kind, p }: { kind: DomainArtKind; p: DomainPalette }) {
  switch (kind) {
    case 'haunted-bank':
      return (
        <g>
          {/* sculpted neoclassical bank */}
          <path d="M7 20 L21 11 L35 20 Z" fill={p.deep} stroke={p.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="21" cy="16.4" r="1.4" fill={p.accent} />
          <rect x="9.5" y="21.5" width="3.2" height="12" rx="0.8" fill={p.accentSoft} opacity="0.85" />
          <rect x="15.8" y="21.5" width="3.2" height="12" rx="0.8" fill={p.accent} opacity="0.9" />
          <rect x="23" y="21.5" width="3.2" height="12" rx="0.8" fill={p.accent} opacity="0.9" />
          <rect x="29.3" y="21.5" width="3.2" height="12" rx="0.8" fill={p.accentSoft} opacity="0.85" />
          <rect x="6" y="34" width="30" height="3.6" rx="1.4" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <MiniGhost p={p} x={27.5} y={4.5} scale={0.72} />
        </g>
      );

    case 'phantom-checkout':
      return (
        <g>
          {/* glowing shopping cart with filled basket */}
          <path d="M5.5 14 H10 L13.5 30 H32 L35.5 18 H12" fill={p.deep} fillOpacity="0.82" stroke={p.accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 22.5 H31.5 M16.5 26 H30" stroke={p.accentSoft} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <circle cx="15.5" cy="35" r="2.7" fill={p.deep} stroke={p.accent} strokeWidth="1.6" />
          <circle cx="30" cy="35" r="2.7" fill={p.deep} stroke={p.accent} strokeWidth="1.6" />
          <circle cx="15.5" cy="35" r="0.9" fill={p.shine} />
          <circle cx="30" cy="35" r="0.9" fill={p.shine} />
          <MiniGhost p={p} x={17} y={5.5} scale={0.76} />
        </g>
      );

    case 'cursed-clinic':
      return (
        <g>
          {/* rounded shield tile + luminous medical cross */}
          <rect x="6.5" y="11" width="27" height="27" rx="6.5" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          <path
            d="M17.2 16.5 H22.8 V21.7 H28 V27.3 H22.8 V32.5 H17.2 V27.3 H12 V21.7 H17.2 Z"
            fill={p.accentSoft}
            stroke={p.shine}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <MiniGhost p={p} x={27} y={4} scale={0.72} />
        </g>
      );

    case 'ghost-hr':
      return (
        <g>
          {/* ID credential badge + profile emblem */}
          <rect x="6" y="13" width="31" height="23" rx="4.2" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          <rect x="9.5" y="17.5" width="9.5" height="12" rx="2.4" fill={p.accentSoft} fillOpacity="0.3" stroke={p.accent} strokeWidth="1.1" />
          <circle cx="14.2" cy="21.6" r="2.1" fill={p.accent} />
          <path d="M11.2 27.5 C11.6 25.2 16.8 25.2 17.2 27.5" fill={p.accent} opacity="0.85" />
          <path d="M22.2 19.8 H32.5 M22.2 24.4 H30.5 M22.2 29 H27.5" stroke={p.accent} strokeWidth="1.7" strokeLinecap="round" />
          <MiniGhost p={p} x={27.5} y={4} scale={0.72} />
        </g>
      );

    case 'crypt-cloud':
      return (
        <g>
          {/* glowing terminal console window */}
          <rect x="6" y="12.5" width="31" height="23.5" rx="4.2" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          <path d="M6.5 18.2 H36.5" stroke={p.accentSoft} strokeWidth="1.1" opacity="0.6" />
          <circle cx="10.2" cy="15.3" r="1" fill="#fb7185" />
          <circle cx="13.6" cy="15.3" r="1" fill="#fbbf24" />
          <circle cx="17" cy="15.3" r="1" fill="#34d399" />
          <path d="M11.5 23.5 L16 26.8 L11.5 30.1" fill="none" stroke={p.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 30.1 H27.5" stroke={p.shine} strokeWidth="2" strokeLinecap="round" />
          <MiniGhost p={p} x={27.5} y={4} scale={0.72} />
        </g>
      );

    case 'specter-gov':
      return (
        <g>
          {/* civic dome & fluted pillars */}
          <path d="M13 18 C13 12 29 12 29 18 Z" fill={p.accentSoft} fillOpacity="0.45" stroke={p.accent} strokeWidth="1.4" />
          <path d="M21 9.5 V12.5" stroke={p.shine} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="8.5" y="18.2" width="25" height="2.8" rx="1" fill={p.accent} opacity="0.9" />
          <rect x="10.5" y="21.8" width="3" height="11.5" rx="0.8" fill={p.accentSoft} />
          <rect x="16.5" y="21.8" width="3" height="11.5" rx="0.8" fill={p.accent} />
          <rect x="22.5" y="21.8" width="3" height="11.5" rx="0.8" fill={p.accent} />
          <rect x="28.5" y="21.8" width="3" height="11.5" rx="0.8" fill={p.accentSoft} />
          <rect x="6.5" y="33.8" width="29" height="3.5" rx="1.4" fill={p.deep} stroke={p.accent} strokeWidth="1.3" />
          <MiniGhost p={p} x={27.5} y={4} scale={0.72} />
        </g>
      );

    case 'haunted-uni':
      return (
        <g>
          {/* graduation mortarboard + scrolled diploma */}
          <path d="M21 11.5 L35.5 18 L21 24.5 L6.5 18 Z" fill={p.deep} stroke={p.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12.5 21.2 V28 C12.5 31 29.5 31 29.5 28 V21.2" fill={p.accentSoft} fillOpacity="0.28" stroke={p.accent} strokeWidth="1.4" />
          <path d="M33.5 19.2 V28" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="33.5" cy="29" r="1.4" fill="#fbbf24" />
          <MiniGhost p={p} x={27.5} y={4.5} scale={0.72} />
        </g>
      );

    case 'hex-pay':
      return (
        <g>
          {/* sleek glowing payment card with gold EMV chip */}
          <rect x="6" y="14" width="31" height="21" rx="4" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          <rect x="6.5" y="18.2" width="30" height="3.8" fill={p.accentSoft} opacity="0.45" />
          <rect x="10" y="24.5" width="7" height="5.2" rx="1.2" fill="#fbbf24" stroke={p.shine} strokeWidth="0.7" />
          <path d="M23.5 26.2 A4 4 0 0 1 23.5 30 M26.5 24.6 A7 7 0 0 1 26.5 31.6" fill="none" stroke={p.accent} strokeWidth="1.4" strokeLinecap="round" />
          <MiniGhost p={p} x={27.5} y={4.5} scale={0.72} />
        </g>
      );

    case 'necro-stream':
      return (
        <g>
          {/* glowing legal/streaming frame */}
          <rect x="7.5" y="11" width="26.5" height="26.5" rx="5" fill={p.deep} stroke={p.accent} strokeWidth="1.5" />
          <polygon points="17.5,19 27.5,24.3 17.5,29.6" fill={p.accentSoft} stroke={p.shine} strokeWidth="1.1" strokeLinejoin="round" />
          <MiniGhost p={p} x={27.5} y={4} scale={0.72} />
        </g>
      );
  }
}

export function DomainArt({ kind, className = '' }: { kind: DomainArtKind; className?: string }) {
  const p = PALETTES[kind];
  const uid = `dom-art-${kind}`;
  return (
    <svg
      viewBox="0 0 46 44"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`dom-ghost-${p.accentSoft.slice(1)}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={p.ghostTop} />
          <stop offset="100%" stopColor={p.ghostBot} />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.32" />
          <stop offset="70%" stopColor={p.accentSoft} stopOpacity="0.08" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="22" cy="23" r="19" fill={`url(#${uid}-aura)`} />
      <DomainEmblem kind={kind} p={p} />
    </svg>
  );
}

/**
 * Clean luminous domain badge for Journeys sandbox cards.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export function DomainScene({ kind, className = '' }: { kind: DomainArtKind; className?: string }) {
  return (
    <div className={`pointer-events-none flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <DomainArt kind={kind} className="h-full w-full" />
    </div>
  );
}
