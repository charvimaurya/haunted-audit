/**
 * RoleGhost: decorative stage-specific ghosts for How It Works page.
 * Soft lavender/white shapes with low opacity. No animations.
 */

type RoleType = 'discover' | 'investigate' | 'remediate' | 'verify' | 'protect' | 'monitor';

interface RoleGhostProps {
  role: RoleType;
}

function DiscoverGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Accessibility laptop */}
        <rect x="22" y="50" width="24" height="18" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" rx="2" />
        <line x1="22" y1="60" x2="46" y2="60" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <text x="34" y="58" fontSize="7" fontWeight="bold" textAnchor="middle" fill="var(--color-ink, #2d2641)">A</text>
      </g>
    </svg>
  );
}

function InvestigateGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Magnifying glass */}
        <circle cx="50" cy="62" r="14" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
        <line x1="62" y1="74" x2="72" y2="84" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function RemediateGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Code window */}
        <rect x="28" y="50" width="28" height="20" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        <line x1="28" y1="58" x2="56" y2="58" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <line x1="30" y1="62" x2="54" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
        <line x1="30" y1="66" x2="54" y2="66" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  );
}

function VerifyGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Checkmark */}
        <circle cx="50" cy="60" r="12" fill="none" stroke="var(--color-ghost-verified, #e6f3ff)" strokeWidth="2" />
        <path d="M 44 60 L 48 66 L 60 52" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function ProtectGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Shield */}
        <path d="M 50 50 L 40 56 L 40 70 Q 50 76 50 76 Q 50 76 60 70 L 60 56 Z" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        {/* Bug symbol on shield */}
        <circle cx="50" cy="62" r="2" fill="var(--color-line-soft, #9aa3c7)" />
        <line x1="50" y1="58" x2="50" y2="66" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      </g>
    </svg>
  );
}

function MonitorGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-verified, #e6f3ff)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Binoculars */}
        <circle cx="40" cy="62" r="7" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        <circle cx="60" cy="62" r="7" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        <line x1="47" y1="62" x2="53" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      </g>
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
