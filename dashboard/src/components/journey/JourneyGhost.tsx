/**
 * JourneyGhost: decorative SVG ghosts for each domain-specific journey card.
 * Soft lavender/white shapes with low opacity. No animations.
 */

type JourneyDomain = 'haunted-bank' | 'phantom-checkout' | 'cursed-clinic' | 'ghost-hr' | 'crypt-cloud' | 'specter-gov' | 'haunted-uni' | 'hex-pay' | 'necro-stream';

interface JourneyGhostProps {
  scenario: JourneyDomain;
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

function HauntedBankGhost() {
  return (
    <BaseGhost>
      {/* Bank building */}
      <rect x="28" y="50" width="30" height="22" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <line x1="43" y1="50" x2="43" y2="72" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      <line x1="28" y1="61" x2="58" y2="61" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      {/* Windows */}
      <circle cx="33" cy="56" r="2" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <circle cx="40" cy="56" r="2" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <circle cx="47" cy="56" r="2" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      <circle cx="54" cy="56" r="2" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      {/* Door */}
      <rect x="40" y="66" width="6" height="6" fill="var(--color-line-soft, #9aa3c7)" opacity="0.6" />
    </BaseGhost>
  );
}

function PhantomCheckoutGhost() {
  return (
    <BaseGhost>
      {/* Shopping cart */}
      <path d="M 32 55 L 35 50 L 65 50 L 60 68 L 40 68 Z" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <circle cx="40" cy="72" r="2.5" fill="var(--color-line-soft, #9aa3c7)" />
      <circle cx="58" cy="72" r="2.5" fill="var(--color-line-soft, #9aa3c7)" />
    </BaseGhost>
  );
}

function CursedClinicGhost() {
  return (
    <BaseGhost>
      {/* Healthcare cross */}
      <line x1="50" y1="48" x2="50" y2="68" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
      <line x1="40" y1="58" x2="60" y2="58" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
      <circle cx="50" cy="58" r="12" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
    </BaseGhost>
  );
}

function GhostHRGhost() {
  return (
    <BaseGhost>
      {/* Employee ID card */}
      <rect x="30" y="48" width="20" height="28" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" rx="2" />
      <circle cx="40" cy="56" r="4" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      <line x1="30" y1="65" x2="50" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="30" y1="70" x2="50" y2="70" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
    </BaseGhost>
  );
}

function CryptCloudGhost() {
  return (
    <BaseGhost>
      {/* Terminal window */}
      <rect x="28" y="48" width="30" height="22" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <line x1="28" y1="54" x2="58" y2="54" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      <line x1="30" y1="58" x2="56" y2="58" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="30" y1="62" x2="56" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="30" y1="66" x2="56" y2="66" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
    </BaseGhost>
  );
}

function SpecterGovGhost() {
  return (
    <BaseGhost>
      {/* Government building */}
      <polygon points="50,48 65,55 65,70 35,70 35,55" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <line x1="50" y1="55" x2="50" y2="70" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      {/* Columns */}
      <line x1="40" y1="62" x2="40" y2="70" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      <line x1="60" y1="62" x2="60" y2="70" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
    </BaseGhost>
  );
}

function HauntedUniGhost() {
  return (
    <BaseGhost>
      {/* Graduation cap */}
      <rect x="38" y="48" width="24" height="2" fill="var(--color-line-soft, #9aa3c7)" />
      <polygon points="50,50 42,56 58,56" fill="var(--color-line-soft, #9aa3c7)" opacity="0.7" />
      {/* Books stack */}
      <rect x="32" y="62" width="12" height="10" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
      <rect x="46" y="64" width="12" height="10" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
    </BaseGhost>
  );
}

function HexPayGhost() {
  return (
    <BaseGhost>
      {/* Payment card */}
      <rect x="30" y="52" width="28" height="18" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" rx="2" />
      <line x1="30" y1="62" x2="58" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      <circle cx="34" cy="68" r="1.5" fill="var(--color-line-soft, #9aa3c7)" />
      <circle cx="40" cy="68" r="1.5" fill="var(--color-line-soft, #9aa3c7)" />
      <circle cx="46" cy="68" r="1.5" fill="var(--color-line-soft, #9aa3c7)" />
    </BaseGhost>
  );
}

function NecroStreamGhost() {
  return (
    <BaseGhost>
      {/* Invoice/subscription */}
      <rect x="32" y="50" width="24" height="20" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
      <line x1="32" y1="57" x2="56" y2="57" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" />
      <line x1="32" y1="61" x2="56" y2="61" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      <line x1="32" y1="65" x2="56" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
    </BaseGhost>
  );
}

export function JourneyGhost({ scenario }: JourneyGhostProps) {
  switch (scenario) {
    case 'haunted-bank':
      return <HauntedBankGhost />;
    case 'phantom-checkout':
      return <PhantomCheckoutGhost />;
    case 'cursed-clinic':
      return <CursedClinicGhost />;
    case 'ghost-hr':
      return <GhostHRGhost />;
    case 'crypt-cloud':
      return <CryptCloudGhost />;
    case 'specter-gov':
      return <SpecterGovGhost />;
    case 'haunted-uni':
      return <HauntedUniGhost />;
    case 'hex-pay':
      return <HexPayGhost />;
    case 'necro-stream':
      return <NecroStreamGhost />;
    default:
      return null;
  }
}
