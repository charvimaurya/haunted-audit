/**
 * RoleGhost: decorative stage-specific ghosts for How It Works page.
 * Ghost body colour matches each stage's card theme. Soft, muted look.
 */

type StageType = 'discover' | 'investigate' | 'remediate' | 'verify' | 'protect' | 'monitor';

interface RoleGhostProps {
  stage: StageType;
  className?: string;
}

const getGhostColor = (stage: StageType): string => {
  switch (stage) {
    case 'discover': return '#d1faf4';      // teal
    case 'investigate': return '#bfdbfe';   // blue
    case 'remediate': return '#fef3c7';     // amber/gold
    case 'verify': return '#dcfce7';        // green
    case 'protect': return '#fbcfe8';       // rose
    case 'monitor': return '#e9d5ff';       // violet/purple
    default: return '#e6f3ff';
  }
};

function BaseRoleGhost({ stage, children, className }: { stage: StageType; children: React.ReactNode; className?: string }) {
  const bodyColor = getGhostColor(stage);
  return (
    <svg viewBox="0 0 100 110" width="100%" height="100%" className={className} aria-hidden="true" role="presentation">
      <g opacity="0.9">
        {/* Ghost body: round head, wavy hem, no legs */}
        <path
          d="M50 6 C26 6 12 24 12 46 V94 Q20 104 29 94 Q38 84 46 94 Q50 99 54 94 Q62 84 71 94 Q80 104 88 94 V46 C88 24 74 6 50 6 Z"
          fill={bodyColor}
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="38" cy="40" r="5" fill="var(--color-ink, #2d2641)" />
        <circle cx="62" cy="40" r="5" fill="var(--color-ink, #2d2641)" />
        {children}
      </g>
    </svg>
  );
}

function DiscoverGhost({ className }: { className?: string }) {
  return (
    <BaseRoleGhost stage="discover" className={className}>
      {/* Accessibility laptop - lower right */}
      <rect x="52" y="62" width="30" height="22" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" rx="2" />
      <line x1="52" y1="74" x2="82" y2="74" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <text x="67" y="71" fontSize="8" fontWeight="bold" textAnchor="middle" fill="var(--color-ink, #2d2641)">A</text>
    </BaseRoleGhost>
  );
}

function InvestigateGhost({ className }: { className?: string }) {
  return (
    <BaseRoleGhost stage="investigate" className={className}>
      {/* Magnifying glass - lower right */}
      <circle cx="70" cy="75" r="17" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="3" />
      <line x1="85" y1="90" x2="95" y2="100" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="3" strokeLinecap="round" />
    </BaseRoleGhost>
  );
}

function RemediateGhost({ className }: { className?: string }) {
  return (
    <BaseRoleGhost stage="remediate" className={className}>
      {/* Code window - lower right */}
      <rect x="52" y="62" width="36" height="28" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
      <line x1="52" y1="74" x2="88" y2="74" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <line x1="55" y1="80" x2="85" y2="80" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" opacity="0.7" />
      <line x1="55" y1="86" x2="85" y2="86" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" opacity="0.7" />
    </BaseRoleGhost>
  );
}

function VerifyGhost({ className }: { className?: string }) {
  return (
    <BaseRoleGhost stage="verify" className={className}>
      {/* Checkmark circle - lower right */}
      <circle cx="68" cy="72" r="16" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <path d="M 60 72 L 66 80 L 78 64" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </BaseRoleGhost>
  );
}

function ProtectGhost({ className }: { className?: string }) {
  return (
    <BaseRoleGhost stage="protect" className={className}>
      {/* Shield - lower right */}
      <path d="M 68 60 L 55 68 L 55 85 Q 68 92 68 92 Q 68 92 81 85 L 81 68 Z" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
      {/* Bug symbol on shield */}
      <circle cx="68" cy="77" r="2.5" fill="var(--color-line-soft, #9aa3c7)" />
      <line x1="68" y1="72" x2="68" y2="82" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
    </BaseRoleGhost>
  );
}

function MonitorGhost({ className }: { className?: string }) {
  return (
    <BaseRoleGhost stage="monitor" className={className}>
      {/* Binoculars - lower right */}
      <circle cx="55" cy="72" r="10" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
      <circle cx="80" cy="72" r="10" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
      <line x1="65" y1="72" x2="70" y2="72" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
    </BaseRoleGhost>
  );
}

export default function RoleGhost({ stage, className }: RoleGhostProps) {
  switch (stage) {
    case 'discover':
      return <DiscoverGhost className={className} />;
    case 'investigate':
      return <InvestigateGhost className={className} />;
    case 'remediate':
      return <RemediateGhost className={className} />;
    case 'verify':
      return <VerifyGhost className={className} />;
    case 'protect':
      return <ProtectGhost className={className} />;
    case 'monitor':
      return <MonitorGhost className={className} />;
    default:
      return null;
  }
}
