/**
 * RoleGhost: decorative SVG ghosts for each stage of the accessibility audit workflow.
 * No animations, neon effects. Muted colours from theme tokens.
 * Placed on card right side, non-interactive (aria-hidden, pointer-events: none).
 */

type RoleType = 'discover' | 'investigate' | 'remediate' | 'verify' | 'protect' | 'monitor';

interface RoleGhostProps {
  role: RoleType;
}

function DiscoverGhost() {
  return (
    <svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="discover-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 40 20 Q 30 20 30 35 L 30 85 Q 30 95 40 95 L 80 95 Q 90 95 90 85 L 90 35 Q 90 20 80 20 Z"
        fill="url(#discover-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="50" cy="45" r="4" fill="var(--color-base)" />
      <circle cx="70" cy="45" r="4" fill="var(--color-base)" />
      {/* Laptop in ghost's hand */}
      <rect x="35" y="75" width="30" height="18" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" rx="2" />
      {/* Screen */}
      <rect x="38" y="78" width="24" height="12" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      {/* Accessibility symbol (A) on screen */}
      <text x="50" y="87" fontSize="6" fontWeight="bold" textAnchor="middle" fill="var(--color-ink-muted)">
        A
      </text>
      {/* Keyboard edge */}
      <line x1="37" y1="93" x2="63" y2="93" stroke="var(--color-line-soft)" strokeWidth="1" />
    </svg>
  );
}

function InvestigateGhost() {
  return (
    <svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="investigate-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 40 20 Q 30 20 30 35 L 30 85 Q 30 95 40 95 L 80 95 Q 90 95 90 85 L 90 35 Q 90 20 80 20 Z"
        fill="url(#investigate-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="50" cy="45" r="4" fill="var(--color-base)" />
      <circle cx="70" cy="45" r="4" fill="var(--color-base)" />
      {/* Magnifying glass */}
      <circle cx="70" cy="75" r="15" fill="none" stroke="var(--color-line)" strokeWidth="2" />
      {/* Handle */}
      <line x1="82" y1="87" x2="92" y2="97" stroke="var(--color-line)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function RemediateGhost() {
  return (
    <svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="remediate-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 40 20 Q 30 20 30 35 L 30 85 Q 30 95 40 95 L 80 95 Q 90 95 90 85 L 90 35 Q 90 20 80 20 Z"
        fill="url(#remediate-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="50" cy="45" r="4" fill="var(--color-base)" />
      <circle cx="70" cy="45" r="4" fill="var(--color-base)" />
      {/* Code window */}
      <rect x="50" y="65" width="35" height="25" fill="var(--color-base)" stroke="var(--color-line)" strokeWidth="1" rx="2" />
      {/* Title bar */}
      <rect x="50" y="65" width="35" height="5" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="0.5" rx="2" />
      {/* Code lines */}
      <line x1="54" y1="75" x2="78" y2="75" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.6" />
      <line x1="54" y1="81" x2="72" y2="81" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.5" />
      <line x1="54" y1="87" x2="75" y2="87" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

function VerifyGhost() {
  return (
    <svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="verify-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 40 20 Q 30 20 30 35 L 30 85 Q 30 95 40 95 L 80 95 Q 90 95 90 85 L 90 35 Q 90 20 80 20 Z"
        fill="url(#verify-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="50" cy="45" r="4" fill="var(--color-base)" />
      <circle cx="70" cy="45" r="4" fill="var(--color-base)" />
      {/* Checkmark */}
      <circle cx="70" cy="75" r="13" fill="none" stroke="var(--color-ghost-verified)" strokeWidth="2" opacity="0.7" />
      <path
        d="M 64 75 L 68 79 L 76 71"
        fill="none"
        stroke="var(--color-ghost-verified)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}

function ProtectGhost() {
  return (
    <svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="protect-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 40 20 Q 30 20 30 35 L 30 85 Q 30 95 40 95 L 80 95 Q 90 95 90 85 L 90 35 Q 90 20 80 20 Z"
        fill="url(#protect-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="50" cy="45" r="4" fill="var(--color-base)" />
      <circle cx="70" cy="45" r="4" fill="var(--color-base)" />
      {/* Shield */}
      <path
        d="M 65 65 L 65 65 L 75 65 L 75 77 Q 75 85 70 88 Q 65 85 65 77 Z"
        fill="none"
        stroke="var(--color-line)"
        strokeWidth="1.5"
      />
      {/* Bug inside shield (small X cross) */}
      <line x1="68" y1="72" x2="72" y2="78" stroke="var(--color-ghost-blocked)" strokeWidth="1.5" opacity="0.7" />
      <line x1="72" y1="72" x2="68" y2="78" stroke="var(--color-ghost-blocked)" strokeWidth="1.5" opacity="0.7" />
    </svg>
  );
}

function MonitorGhost() {
  return (
    <svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="monitor-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 40 20 Q 30 20 30 35 L 30 85 Q 30 95 40 95 L 80 95 Q 90 95 90 85 L 90 35 Q 90 20 80 20 Z"
        fill="url(#monitor-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="50" cy="45" r="4" fill="var(--color-base)" />
      <circle cx="70" cy="45" r="4" fill="var(--color-base)" />
      {/* Binoculars - left barrel */}
      <circle cx="58" cy="72" r="6" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Binoculars - right barrel */}
      <circle cx="78" cy="72" r="6" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Bridge */}
      <line x1="64" y1="72" x2="72" y2="72" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Lenses (inner) */}
      <circle cx="58" cy="72" r="3" fill="var(--color-panel)" opacity="0.6" />
      <circle cx="78" cy="72" r="3" fill="var(--color-panel)" opacity="0.6" />
    </svg>
  );
}

export function RoleGhost({ role }: RoleGhostProps) {
  switch (role) {
    case 'discover':
      return <DiscoverGhost />;
    case 'investigate':
      return <InvestigateGhost />;
    case 'remediate':
      return <RemediateGhost />;
    case 'verify':
      return <VerifyGhost />;
    case 'protect':
      return <ProtectGhost />;
    case 'monitor':
      return <MonitorGhost />;
    default:
      return null;
  }
}
