/**
 * JourneyGhost: decorative SVG ghosts for each domain-specific journey card.
 * Muted colours from theme tokens. No animations or neon effects.
 * Non-interactive (aria-hidden, pointer-events: none).
 */

type JourneyDomain = 'haunted-bank' | 'phantom-checkout' | 'cursed-clinic' | 'ghost-hr' | 'crypt-cloud' | 'specter-gov' | 'haunted-uni' | 'hex-pay' | 'necro-stream';

interface JourneyGhostProps {
  scenario: JourneyDomain;
}

function HauntedBankGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="bank-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#bank-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Bank building */}
      <rect x="30" y="52" width="40" height="22" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" rx="2" />
      {/* Windows grid */}
      <rect x="34" y="58" width="6" height="6" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      <rect x="44" y="58" width="6" height="6" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      <rect x="54" y="58" width="6" height="6" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      <rect x="34" y="68" width="6" height="6" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      <rect x="44" y="68" width="6" height="6" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      <rect x="54" y="68" width="6" height="6" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      {/* Door */}
      <rect x="43" y="72" width="4" height="6" fill="var(--color-line)" opacity="0.6" />
    </svg>
  );
}

function PhantomCheckoutGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="checkout-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#checkout-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Shopping cart */}
      <path d="M 32 55 L 68 55 L 60 70 L 40 70 Z" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Handle */}
      <path d="M 40 55 Q 50 48 60 55" fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Items in cart */}
      <circle cx="45" cy="62" r="2" fill="var(--color-line-soft)" opacity="0.7" />
      <circle cx="55" cy="62" r="2" fill="var(--color-line-soft)" opacity="0.7" />
    </svg>
  );
}

function CursedClinicGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="clinic-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#clinic-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Healthcare cross */}
      <line x1="50" y1="55" x2="50" y2="75" stroke="var(--color-line)" strokeWidth="2.5" />
      <line x1="40" y1="65" x2="60" y2="65" stroke="var(--color-line)" strokeWidth="2.5" />
    </svg>
  );
}

function GhostHRGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="hr-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#hr-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Employee ID card */}
      <rect x="35" y="55" width="30" height="18" fill="var(--color-base)" stroke="var(--color-line)" strokeWidth="1" rx="1" />
      {/* ID details */}
      <circle cx="42" cy="62" r="2.5" fill="var(--color-line-soft)" opacity="0.7" />
      <line x1="47" y1="61" x2="62" y2="61" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
      <line x1="47" y1="67" x2="62" y2="67" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function CryptCloudGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="cloud-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#cloud-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Terminal */}
      <rect x="30" y="55" width="40" height="20" fill="var(--color-base)" stroke="var(--color-line)" strokeWidth="1" rx="1" />
      {/* Terminal lines */}
      <line x1="34" y1="62" x2="66" y2="62" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.6" />
      <line x1="34" y1="68" x2="58" y2="68" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function SpecterGovGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="gov-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#gov-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Civic building/Capitol */}
      <rect x="30" y="58" width="40" height="18" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" />
      {/* Roof/Dome */}
      <polygon points="50,55 35,58 65,58" fill="var(--color-line-soft)" opacity="0.5" stroke="var(--color-line)" strokeWidth="1" />
      {/* Door */}
      <rect x="47" y="68" width="6" height="8" fill="var(--color-base)" stroke="var(--color-line)" strokeWidth="0.5" />
    </svg>
  );
}

function HauntedUniGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="uni-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#uni-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Graduation cap */}
      <polygon points="50,52 38,58 62,58" fill="var(--color-line)" opacity="0.7" stroke="var(--color-line)" strokeWidth="1" />
      {/* Cap board */}
      <line x1="36" y1="58" x2="64" y2="58" stroke="var(--color-line)" strokeWidth="2" />
      {/* Books stack */}
      <rect x="40" y="65" width="20" height="12" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" rx="1" />
      <line x1="40" y1="69" x2="60" y2="69" stroke="var(--color-line-soft)" strokeWidth="0.5" opacity="0.5" />
    </svg>
  );
}

function HexPayGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="pay-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#pay-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Payment card */}
      <rect x="30" y="58" width="40" height="18" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" rx="2" />
      {/* Card chip */}
      <circle cx="38" cy="66" r="3" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      {/* Card stripe */}
      <line x1="30" y1="72" x2="70" y2="72" stroke="var(--color-line-soft)" strokeWidth="2" opacity="0.6" />
    </svg>
  );
}

function NecroStreamGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="stream-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path d="M 30 20 Q 20 20 20 32 L 20 70 Q 20 80 30 80 L 70 80 Q 80 80 80 70 L 80 32 Q 80 20 70 20 Z" fill="url(#stream-ghost)" stroke="var(--color-line-soft)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="38" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="62" cy="40" r="3" fill="var(--color-base)" />
      {/* Subscription invoice */}
      <rect x="32" y="55" width="36" height="20" fill="var(--color-base)" stroke="var(--color-line)" strokeWidth="1" rx="1" />
      {/* Invoice lines */}
      <line x1="36" y1="62" x2="64" y2="62" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.6" />
      <line x1="36" y1="68" x2="56" y2="68" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.5" />
      {/* Total amount */}
      <line x1="36" y1="74" x2="64" y2="74" stroke="var(--color-line-soft)" strokeWidth="1.5" opacity="0.7" />
    </svg>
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
