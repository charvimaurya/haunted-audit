/**
 * ReportsSettingsGhost: Decorative SVGs for Reports and Settings pages.
 * Soft lavender/white shapes with low opacity. No animations.
 */

type GhostType =
  | 'completion' | 'remediation' | 'breakdown' | 'outcomes' | 'investigator'
  | 'runner' | 'audio' | 'calm' | 'storage' | 'diagnostics';

interface ReportsSettingsGhostProps {
  type: GhostType;
}

const BaseGhost = ({ children }: { children: React.ReactNode }) => (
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
      {children}
    </g>
  </svg>
);

const ghostSVGs = {
  completion: (
    <BaseGhost>
      {/* Checkmark */}
      <circle cx="50" cy="62" r="12" fill="none" stroke="var(--color-ghost-verified, #e6f3ff)" strokeWidth="1.5" />
      <path d="M 44 62 L 48 68 L 60 54" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </BaseGhost>
  ),

  remediation: (
    <BaseGhost>
      {/* Shield */}
      <path d="M 50 50 L 40 56 L 40 70 Q 50 76 50 76 Q 50 76 60 70 L 60 56 Z" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      {/* Bug */}
      <circle cx="50" cy="62" r="2" fill="var(--color-line-soft, #9aa3c7)" />
      <line x1="50" y1="58" x2="50" y2="66" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
    </BaseGhost>
  ),

  breakdown: (
    <BaseGhost>
      {/* Bar chart */}
      <rect x="30" y="62" width="4" height="10" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <rect x="38" y="58" width="4" height="14" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <rect x="46" y="64" width="4" height="8" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <rect x="54" y="56" width="4" height="16" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
    </BaseGhost>
  ),

  outcomes: (
    <BaseGhost>
      {/* Clipboard with lines */}
      <rect x="32" y="50" width="20" height="24" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <rect x="34" y="48" width="16" height="3" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <line x1="34" y1="58" x2="52" y2="58" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="34" y1="62" x2="52" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="34" y1="66" x2="52" y2="66" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
    </BaseGhost>
  ),

  investigator: (
    <BaseGhost>
      {/* Magnifying glass */}
      <circle cx="50" cy="62" r="13" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <line x1="62" y1="74" x2="72" y2="84" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
    </BaseGhost>
  ),

  runner: (
    <BaseGhost>
      {/* Code laptop */}
      <rect x="22" y="50" width="28" height="20" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" rx="2" />
      <line x1="22" y1="60" x2="50" y2="60" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      <line x1="24" y1="62" x2="48" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="24" y1="65" x2="48" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
    </BaseGhost>
  ),

  audio: (
    <BaseGhost>
      {/* Headphones */}
      <circle cx="38" cy="58" r="6" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <circle cx="62" cy="58" r="6" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <path d="M 44 54 Q 50 50 56 54" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
    </BaseGhost>
  ),

  calm: (
    <BaseGhost>
      {/* Peaceful smile */}
      <path d="M 42 65 Q 50 68 58 65" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="58" x2="60" y2="58" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.5" />
    </BaseGhost>
  ),

  storage: (
    <BaseGhost>
      {/* Locked folder */}
      <path d="M 32 55 L 48 50 L 68 50 L 68 70 L 32 70 Z" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      {/* Lock */}
      <rect x="45" y="60" width="10" height="8" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" rx="1" />
      <path d="M 48 60 Q 48 56 50 56 Q 52 56 52 60" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
    </BaseGhost>
  ),

  diagnostics: (
    <BaseGhost>
      {/* Network/diagnostic nodes */}
      <circle cx="50" cy="52" r="2" fill="var(--color-line-soft, #9aa3c7)" />
      <circle cx="40" cy="65" r="2" fill="var(--color-line-soft, #9aa3c7)" />
      <circle cx="60" cy="65" r="2" fill="var(--color-line-soft, #9aa3c7)" />
      <line x1="50" y1="52" x2="40" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.6" />
      <line x1="50" y1="52" x2="60" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.6" />
    </BaseGhost>
  ),
};

export function ReportsSettingsGhost({ type }: ReportsSettingsGhostProps) {
  return ghostSVGs[type] || null;
}
