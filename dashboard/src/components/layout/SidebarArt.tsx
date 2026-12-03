/**
 * Decorative haunted scene for the shared app sidebar: bare tree, haunted house
 * with muted amber windows and bats. Filled shapes, no animation, no external files.
 * Purely visual: aria-hidden, never focusable, ignores pointer events.
 */
export function SidebarArt() {
  return (
    <svg
      viewBox="0 0 240 200"
      preserveAspectRatio="xMidYMax slice"
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none block select-none"
    >
      <defs>
        <radialGradient id="sidebar-art-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0a34a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f0a34a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sidebar-art-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1f44" />
          <stop offset="100%" stopColor="#171127" />
        </linearGradient>
      </defs>

      {/* Warm glow behind the house */}
      <ellipse cx="112" cy="128" rx="78" ry="54" fill="url(#sidebar-art-glow)" />

      {/* Rolling ground */}
      <path
        d="M0 150 Q40 136 90 146 T180 144 T240 140 V200 H0 Z"
        fill="url(#sidebar-art-ground)"
      />

      {/* Bare tree on the left */}
      <g fill="#3b2d5a">
        <path d="M14 200 Q18 150 24 118 Q28 96 22 74 Q30 90 34 112 Q38 92 46 80 Q40 98 42 114 Q50 124 52 136 Q44 130 36 128 Q30 150 30 200 Z" />
        <path d="M24 118 Q14 104 4 100 L4 106 Q12 112 22 124 Z" />
        <path d="M22 74 Q14 62 6 58 L6 64 Q14 70 20 80 Z" />
        <path d="M46 80 Q56 66 64 62 L64 68 Q56 74 50 86 Z" />
      </g>

      {/* Haunted house */}
      <g>
        <rect x="70" y="112" width="92" height="46" fill="#2b2046" stroke="#4b3a6e" strokeWidth="1" />
        <path d="M62 114 L116 70 L170 114 Z" fill="#2b2046" stroke="#4b3a6e" strokeWidth="1" />
        <rect x="136" y="82" width="8" height="22" fill="#2b2046" />
        <rect x="100" y="132" width="16" height="26" fill="#120c1d" />
        <rect x="80" y="122" width="12" height="12" fill="#ffb55c" opacity="0.9" />
        <rect x="134" y="122" width="12" height="12" fill="#ffb55c" opacity="0.9" />
        <rect x="108" y="92" width="14" height="12" fill="#ffb55c" opacity="0.85" />
      </g>

      {/* Bats */}
      <g fill="#6d5a92">
        <path d="M150 34 Q156 26 162 32 Q168 26 174 34 Q168 31 162 37 Q156 31 150 34 Z" />
        <path d="M186 58 Q190 52 194 57 Q198 52 202 58 Q198 56 194 61 Q190 56 186 58 Z" />
        <path d="M128 52 Q130 48 133 51 Q136 48 138 52 Q135 51 133 54 Q131 51 128 52 Z" />
      </g>
    </svg>
  );
}
