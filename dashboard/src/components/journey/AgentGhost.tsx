/**
 * AgentGhost: decorative SVG ghosts for each agent investigation card.
 * Soft lavender/white shapes with low opacity. No animations.
 */

type AgentType = 'keyboard' | 'voice' | 'hunter';

interface AgentGhostProps {
  agent: AgentType;
}

function KeyboardAgentGhost() {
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
        {/* Keyboard/Laptop */}
        <rect x="22" y="50" width="28" height="20" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" rx="2" />
        <line x1="22" y1="60" x2="50" y2="60" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <line x1="24" y1="62" x2="48" y2="62" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
        <line x1="24" y1="65" x2="48" y2="65" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  );
}

function VoiceAgentGhost() {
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
        {/* Headset ear cups */}
        <circle cx="38" cy="55" r="6" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        <circle cx="62" cy="55" r="6" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" />
        {/* Headband */}
        <path d="M 44 50 Q 50 46 56 50" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
        {/* Microphone boom */}
        <line x1="38" y1="61" x2="38" y2="72" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="38" cy="74" r="1.5" fill="var(--color-line-soft, #9aa3c7)" />
      </g>
    </svg>
  );
}

function GhostHunterGhost() {
  return (
    <svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true" role="presentation">
      <g opacity="0.6">
        <path
          d="M 50 15 C 65 15 75 25 75 40 L 75 65 C 75 70 73 75 68 78 L 68 85 Q 70 90 65 92 Q 60 90 60 85 L 60 78 Q 50 82 40 78 L 40 85 Q 40 90 35 92 Q 30 90 32 85 L 32 78 C 27 75 25 70 25 65 L 25 40 C 25 25 35 15 50 15 Z"
          fill="var(--color-ghost-ready, #d4a574)"
          stroke="var(--color-line-soft, #9aa3c7)"
          strokeWidth="1.5"
        />
        {/* Detective hat */}
        <ellipse cx="50" cy="22" rx="16" ry="3.5" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <path d="M 36 22 Q 50 18 64 22" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="1.5" />
        <circle cx="42" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        <circle cx="58" cy="35" r="2.5" fill="var(--color-ink, #2d2641)" />
        {/* Magnifying glass */}
        <circle cx="58" cy="65" r="13" fill="none" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" />
        {/* Handle */}
        <line x1="70" y1="77" x2="78" y2="85" stroke="var(--color-line-soft, #9aa3c7)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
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
