/**
 * AgentGhost: decorative SVG ghosts for each agent investigation card.
 * Muted colours from theme tokens. No animations or neon effects.
 * Non-interactive (aria-hidden, pointer-events: none).
 */

type AgentType = 'keyboard' | 'voice' | 'hunter';

interface AgentGhostProps {
  agent: AgentType;
}

function KeyboardAgentGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="kb-agent-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 18 Q 23 18 23 30 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 30 Q 77 18 68 18 Z"
        fill="url(#kb-agent-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="40" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="40" r="3" fill="var(--color-base)" />
      {/* Keyboard/Laptop in hands */}
      <rect x="28" y="58" width="44" height="16" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" rx="2" />
      {/* Screen area */}
      <rect x="31" y="61" width="38" height="10" fill="var(--color-base)" stroke="var(--color-line-soft)" strokeWidth="0.5" />
      {/* Keyboard keys indicator */}
      <line x1="31" y1="72" x2="69" y2="72" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function VoiceAgentGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="voice-agent-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ink)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body */}
      <path
        d="M 32 18 Q 23 18 23 30 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 30 Q 77 18 68 18 Z"
        fill="url(#voice-agent-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Ghost eyes */}
      <circle cx="40" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="40" r="3" fill="var(--color-base)" />
      {/* Headset left ear cup */}
      <circle cx="35" cy="50" r="6" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Headset right ear cup */}
      <circle cx="65" cy="50" r="6" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      {/* Headset band */}
      <path d="M 41 48 Q 50 42 59 48" fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Microphone boom */}
      <line x1="35" y1="56" x2="35" y2="68" stroke="var(--color-line)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Sound waves around headset */}
      <path d="M 25 50 Q 30 45 35 50" fill="none" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
      <path d="M 65 50 Q 70 45 75 50" fill="none" stroke="var(--color-line-soft)" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function GhostHunterGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="hunter-ghost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-ghost-ready)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-ghost-ready)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Ghost body - amber/detective tone */}
      <path
        d="M 32 18 Q 23 18 23 30 L 23 70 Q 23 80 32 80 L 68 80 Q 77 80 77 70 L 77 30 Q 77 18 68 18 Z"
        fill="url(#hunter-ghost)"
        stroke="var(--color-line-soft)"
        strokeWidth="1"
      />
      {/* Detective hat */}
      <ellipse cx="50" cy="15" rx="22" ry="4" fill="var(--color-panel)" stroke="var(--color-line)" strokeWidth="1" />
      <path d="M 25 15 Q 50 12 75 15" fill="none" stroke="var(--color-line)" strokeWidth="1" />
      {/* Ghost eyes */}
      <circle cx="40" cy="40" r="3" fill="var(--color-base)" />
      <circle cx="60" cy="40" r="3" fill="var(--color-base)" />
      {/* Magnifying glass */}
      <circle cx="58" cy="62" r="12" fill="none" stroke="var(--color-ghost-ready)" strokeWidth="1.5" opacity="0.8" />
      {/* Handle */}
      <line x1="68" y1="72" x2="76" y2="80" stroke="var(--color-ghost-ready)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      {/* Lens detail */}
      <circle cx="58" cy="62" r="3" fill="var(--color-panel)" opacity="0.5" />
    </svg>
  );
}

export function AgentGhost({ agent }: AgentGhostProps) {
  switch (agent) {
    case 'keyboard':
      return <KeyboardAgentGhost />;
    case 'voice':
      return <VoiceAgentGhost />;
    case 'hunter':
      return <GhostHunterGhost />;
    default:
      return null;
  }
}
