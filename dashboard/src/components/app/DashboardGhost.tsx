/**
 * DashboardGhost: decorative SVG ghosts for app workspace cards.
 * Muted colours from theme tokens. No animations or neon effects.
 * Non-interactive (aria-hidden, pointer-events: none).
 */

type DashboardRole = 'scans' | 'journeys' | 'agents' | 'fixes' | 'reports' | 'settings';

interface DashboardGhostProps {
  role: DashboardRole;
}

function ScansGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="scans-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 15 Q 23 15 23 28 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 28 Q 77 15 68 15 Z"
        fill="url(#scans-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="40" cy="38" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="38" r="3" fill="var(--color-base)" />
      {/* Magnifying glass in right hand */}
      <circle cx="62" cy="60" r="10" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Handle */}
      <line x1="70" y1="68" x2="78" y2="76" stroke="var(--color-line)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Laptop in left hand */}
      <rect x="20" y="55" width="20" height="13" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="0.8" rx="1" />
      {/* Screen */}
      <rect x="22" y="57" width="16" height="8" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.4" />
      {/* Accessibility symbol on screen */}
      <text x="30" y="63" fontSize="4" fontWeight="bold" textAnchor="middle" fill="var(--color-ink-muted)">
        A
      </text>
    </svg>
  );
}

function JourneysGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="journeys-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 15 Q 23 15 23 28 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 28 Q 77 15 68 15 Z"
        fill="url(#journeys-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="40" cy="38" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="38" r="3" fill="var(--color-base)" />
      {/* Navigation waypoints path */}
      <circle cx="35" cy="55" r="4" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      <circle cx="50" cy="62" r="4" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      <circle cx="65" cy="55" r="4" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Path connecting waypoints */}
      <path
        d="M 35 55 Q 42 60 50 62 Q 58 60 65 55"
        fill="none"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
        strokeDasharray="2,2"
      />
      {/* Direction arrow */}
      <polygon points="68,52 72,55 68,58" fill="var(--color-line)" opacity="0.7" />
    </svg>
  );
}

function AgentsGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="agents-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 15 Q 23 15 23 28 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 28 Q 77 15 68 15 Z"
        fill="url(#agents-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Detective hat (fedora) on top */}
      <ellipse cx="50" cy="12" rx="22" ry="4" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" />
      {/* Hat band */}
      <line x1="30" y1="12" x2="70" y2="12" stroke="var(--color-line-soft)" strokeWidth="0.8" />
      {/* Hat brim */}
      <path d="M 25 12 Q 50 10 75 12" fill="none" stroke="var(--color-line)" strokeWidth="1" />
      {/* Ghost eyes with detective look */}
      <circle cx="40" cy="38" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="38" r="3" fill="var(--color-base)" />
      {/* Magnifying glass for investigation */}
      <circle cx="55" cy="62" r="8" fill="none" stroke="var(--color-line)" strokeWidth="1.3" />
      <line x1="62" y1="69" x2="68" y2="75" stroke="var(--color-line)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function FixesGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="fixes-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 15 Q 23 15 23 28 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 28 Q 77 15 68 15 Z"
        fill="url(#fixes-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Witch hat peak */}
      <polygon points="50,8 40,15 60,15" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" />
      {/* Witch hat brim */}
      <ellipse cx="50" cy="15" rx="20" ry="3" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="40" cy="38" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="38" r="3" fill="var(--color-base)" />
      {/* Code laptop */}
      <rect x="22" y="55" width="20" height="13" fill="var(--color-base)" stroke="var(--color-line)" strokeWidth="0.8" rx="1" />
      {/* Screen with code lines */}
      <line x1="26" y1="61" x2="38" y2="61" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.6" />
      <line x1="26" y1="65" x2="35" y2="65" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.5" />
      {/* Keyboard edge */}
      <line x1="24" y1="68" x2="40" y2="68" stroke="var(--color-line-soft)" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

function ReportsGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="reports-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 15 Q 23 15 23 28 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 28 Q 77 15 68 15 Z"
        fill="url(#reports-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes with glasses frames */}
      <circle cx="38" cy="36" r="5" fill="none" stroke="var(--color-line)" strokeWidth="1.2" />
      <circle cx="58" cy="36" r="5" fill="none" stroke="var(--color-line)" strokeWidth="1.2" />
      {/* Bridge between glasses */}
      <line x1="43" y1="36" x2="53" y2="36" stroke="var(--color-line)" strokeWidth="1" />
      {/* Pupils */}
      <circle cx="38" cy="37" r="2" fill="var(--color-base)" />
      <circle cx="58" cy="37" r="2" fill="var(--color-base)" />
      {/* Chart: bar graph in hand */}
      <rect x="22" y="55" width="3" height="12" fill="var(--color-line)" opacity="0.7" />
      <rect x="28" y="50" width="3" height="17" fill="var(--color-line)" opacity="0.7" />
      <rect x="34" y="48" width="3" height="19" fill="var(--color-line)" opacity="0.7" />
      {/* Baseline */}
      <line x1="20" y1="67" x2="40" y2="67" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function SettingsGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="settings-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 15 Q 23 15 23 28 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 28 Q 77 15 68 15 Z"
        fill="url(#settings-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="40" cy="38" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="38" r="3" fill="var(--color-base)" />
      {/* Gear */}
      <circle cx="50" cy="62" r="12" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Gear teeth */}
      <line x1="50" y1="47" x2="50" y2="43" stroke="var(--color-line)" strokeWidth="1.3" />
      <line x1="50" y1="77" x2="50" y2="81" stroke="var(--color-line)" strokeWidth="1.3" />
      <line x1="65" y1="62" x2="69" y2="62" stroke="var(--color-line)" strokeWidth="1.3" />
      <line x1="35" y1="62" x2="31" y2="62" stroke="var(--color-line)" strokeWidth="1.3" />
      {/* Center dot */}
      <circle cx="50" cy="62" r="3" fill="var(--color-line)" opacity="0.6" />
    </svg>
  );
}

export function DashboardGhost({ role }: DashboardGhostProps) {
  switch (role) {
    case 'scans':
      return <ScansGhost />;
    case 'journeys':
      return <JourneysGhost />;
    case 'agents':
      return <AgentsGhost />;
    case 'fixes':
      return <FixesGhost />;
    case 'reports':
      return <ReportsGhost />;
    case 'settings':
      return <SettingsGhost />;
    default:
      return null;
  }
}
