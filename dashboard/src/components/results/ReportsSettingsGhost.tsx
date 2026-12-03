/**
 * ReportsSettingsGhost: Decorative SVGs for Reports and Settings pages.
 * Muted colours from theme tokens. No animations or neon effects.
 * Non-interactive (aria-hidden, pointer-events: none).
 */

type GhostType =
  | 'completion' | 'remediation' | 'breakdown' | 'outcomes' | 'investigator'
  | 'runner' | 'audio' | 'calm' | 'storage' | 'diagnostics';

interface ReportsSettingsGhostProps {
  type: GhostType;
}

const ghostSVGs = {
  completion: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="completion-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#completion-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <path d="M 30 48 L 35 54 L 45 42" fill="none" stroke="var(--color-ghost-verified)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  remediation: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="remediation-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#remediation-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <path d="M 32 44 L 32 60 M 48 44 L 48 60 M 32 52 L 48 52" fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),

  breakdown: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="breakdown-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#breakdown-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <rect x="28" y="45" width="3" height="12" fill="var(--color-line-soft)" opacity="0.7" />
      <rect x="34" y="40" width="3" height="17" fill="var(--color-line-soft)" opacity="0.7" />
      <rect x="40" y="48" width="3" height="9" fill="var(--color-line-soft)" opacity="0.7" />
      <rect x="46" y="42" width="3" height="15" fill="var(--color-line-soft)" opacity="0.7" />
    </svg>
  ),

  outcomes: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="outcomes-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#outcomes-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <path d="M 28 48 L 52 48 M 28 54 L 52 54 M 28 60 L 52 60" stroke="var(--color-line-soft)" strokeWidth="1" />
    </svg>
  ),

  investigator: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="investigator-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#investigator-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="45" cy="54" r="10" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      <line x1="54" y1="62" x2="62" y2="70" stroke="var(--color-line)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),

  runner: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="runner-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#runner-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <rect x="30" y="48" width="20" height="12" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" rx="1" />
      <line x1="30" y1="58" x2="50" y2="58" stroke="var(--color-line-soft)" strokeWidth="0.8" opacity="0.6" />
    </svg>
  ),

  audio: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="audio-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#audio-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="40" cy="54" r="6" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      <path d="M 32 54 Q 35 50 40 50" fill="none" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
      <path d="M 48 54 Q 45 50 40 50" fill="none" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
    </svg>
  ),

  calm: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="calm-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#calm-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <path d="M 32 54 Q 40 60 48 54" fill="none" stroke="var(--color-line-soft)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  ),

  storage: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="storage-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#storage-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <rect x="32" y="48" width="16" height="14" fill="none" stroke="var(--color-line)" strokeWidth="1.5" rx="1" />
      <line x1="40" y1="48" x2="40" y2="62" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.5" />
    </svg>
  ),

  diagnostics: (
    <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="diagnostics-g" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 25 15 Q 18 15 18 25 L 18 60 Q 18 70 25 70 L 55 70 Q 62 70 62 60 L 62 25 Q 62 15 55 15 Z" fill="url(#diagnostics-g)" stroke="var(--color-line-soft)" strokeWidth="1" />
      <circle cx="32" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="48" cy="32" r="2.5" fill="var(--color-base)" />
      <circle cx="40" cy="50" r="1.5" fill="var(--color-line-soft)" />
      <circle cx="32" cy="58" r="1.5" fill="var(--color-line-soft)" />
      <circle cx="48" cy="58" r="1.5" fill="var(--color-line-soft)" />
      <line x1="40" y1="50" x2="32" y2="58" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.5" />
      <line x1="40" y1="50" x2="48" y2="58" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.5" />
    </svg>
  ),
};

export function ReportsSettingsGhost({ type }: ReportsSettingsGhostProps) {
  return ghostSVGs[type] || null;
}
