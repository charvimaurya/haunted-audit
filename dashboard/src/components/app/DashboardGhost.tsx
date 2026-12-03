/**
 * DashboardGhost: decorative SVG ghosts for app workspace cards.
 * Soft lavender/white shapes with low opacity. No animations.
 * Non-interactive (aria-hidden, pointer-events: none).
 */

type DashboardRole = 'scans' | 'journeys' | 'agents' | 'fixes' | 'reports' | 'settings';

interface DashboardGhostProps {
  role: DashboardRole;
}

function ScansGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      {/* Ghost body: dome head + wavy bottom */}
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Magnifying glass */}
        <circle cx="62" cy="60" r="12" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        <line x1="72" y1="70" x2="80" y2="78" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
        {/* Laptop */}
        <rect x="18" y="52" width="22" height="16" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" rx="2" />
        <line x1="18" y1="62" x2="40" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
        {/* A symbol for accessibility */}
        <text x="29" y="58" fontSize="6" fontWeight="bold" textAnchor="middle" fill="var(--color-ink, #2d2641)">A</text>
      </g>
    </svg>
  );
}

function JourneysGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      {/* Ghost body */}
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Navigation waypoints */}
        <circle cx="32" cy="55" r="5" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <circle cx="50" cy="68" r="5" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <circle cx="68" cy="55" r="5" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        {/* Path connecting waypoints */}
        <path d="M 32 55 Q 42 65 50 68 Q 58 65 68 55" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

function AgentsGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      {/* Ghost body */}
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Detective hat */}
        <ellipse cx="50" cy="22" rx="18" ry="4" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <path d="M 35 22 Q 50 18 65 22" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        {/* Magnifying glass */}
        <circle cx="58" cy="65" r="13" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        <line x1="70" y1="77" x2="78" y2="85" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function FixesGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      {/* Ghost body */}
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Witch hat */}
        <polygon points="50,20 38,28 62,28" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
        <ellipse cx="50" cy="29" rx="14" ry="3" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
        {/* Code laptop */}
        <rect x="22" y="50" width="24" height="18" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" rx="2" />
        <line x1="22" y1="60" x2="46" y2="60" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
        <line x1="25" y1="62" x2="43" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="0.8" />
        <line x1="25" y1="65" x2="43" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

function ReportsGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      {/* Ghost body */}
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes with glasses */}
        <circle cx="38" cy="35" r="4" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <circle cx="62" cy="35" r="4" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <line x1="42" y1="35" x2="58" y2="35" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
        {/* Bar chart */}
        <rect x="30" y="62" width="4" height="10" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
        <rect x="38" y="58" width="4" height="14" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
        <rect x="46" y="64" width="4" height="8" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
        <rect x="54" y="56" width="4" height="16" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      </g>
    </svg>
  );
}

function SettingsGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      {/* Ghost body */}
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Gear */}
        <circle cx="50" cy="62" r="10" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <circle cx="50" cy="62" r="5" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        {/* Gear teeth */}
        <line x1="50" y1="48" x2="50" y2="44" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <line x1="50" y1="76" x2="50" y2="80" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <line x1="64" y1="62" x2="68" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <line x1="36" y1="62" x2="32" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      </g>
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
