/**
 * Decorative Exorcist artwork: a witch-hat ghost holding a code laptop, beside the Proposed Fix
 * heading. Local inline SVG with soft gradients. No animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
const GHOST =
  'M12 2 C7 2 4 5.5 4 10 V21 l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 V10 C20 5.5 17 2 12 2 Z';

export function ExorcistArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="exorcist-ghost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6efff" />
          <stop offset="100%" stopColor="#b58be6" />
        </linearGradient>
        <radialGradient id="exorcist-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b58be6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#b58be6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="22" r="16" fill="url(#exorcist-glow)" />
      {/* witch hat */}
      <path d="M13 13 L22 1 L31 13 Z" fill="#2b2050" stroke="#b58be6" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M8 13.5 H36" stroke="#b58be6" strokeWidth="1.8" strokeLinecap="round" />
      {/* ghost */}
      <g transform="translate(10 10) scale(0.9)">
        <path d={GHOST} fill="url(#exorcist-ghost)" />
        <ellipse cx="9.4" cy="11" rx="1.4" ry="1.7" fill="#15102a" />
        <ellipse cx="14.6" cy="11" rx="1.4" ry="1.7" fill="#15102a" />
      </g>
      {/* code laptop */}
      <rect x="1.5" y="24" width="18" height="11" rx="1.5" fill="#252c4f" stroke="#b58be6" strokeWidth="1" />
      <path d="M0.5 36 H20.5" stroke="#b58be6" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <path d="M7 28 L4.5 29.5 L7 31 M14 28 L16.5 29.5 L14 31" fill="none" stroke="#c9a3f2" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
