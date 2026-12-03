/**
 * Decorative haunted castle scene for the shared app sidebar: dark silhouettes against a
 * violet glow, a twisted bare tree, glowing amber windows and a bat. Static SVG, no animation,
 * no external files. Purely visual: aria-hidden, never focusable, ignores pointer events.
 * Keep artwork inside x 22..218: the sidebar crops the viewBox sides (xMidYMax slice).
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
        <radialGradient id="sidebar-art-glow" cx="50%" cy="78%" r="60%">
          <stop offset="0%" stopColor="#8a4fd0" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#5b2d8f" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#5b2d8f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sidebar-art-door" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc56b" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffc56b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Violet glow rising from the ground */}
      <rect x="0" y="0" width="240" height="200" fill="url(#sidebar-art-glow)" />

      {/* Hill */}
      <path d="M0 176 Q50 164 110 172 T240 168 V200 H0 Z" fill="#120a20" />

      {/* Bare twisted tree on the left */}
      <g fill="none" stroke="#120a20" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 186 Q34 150 40 124 Q46 100 40 76" strokeWidth="9" />
        <path d="M40 124 Q28 112 22 96" strokeWidth="5" />
        <path d="M40 100 Q52 84 50 60 Q48 48 56 34" strokeWidth="5" />
        <path d="M40 76 Q30 64 34 44" strokeWidth="4" />
        <path d="M50 60 Q64 52 72 36" strokeWidth="3" />
        <path d="M34 44 Q26 38 28 24" strokeWidth="2.5" />
        <path d="M22 96 Q18 88 24 80" strokeWidth="2" />
        <path d="M56 34 Q60 26 58 16" strokeWidth="2" />
        <path d="M72 36 Q80 30 84 22" strokeWidth="2" />
      </g>

      {/* Castle silhouette, centred on x 120 */}
      <g fill="#120a20">
        {/* Main hall */}
        <rect x="88" y="128" width="64" height="52" />
        {/* Left tower and spire */}
        <rect x="78" y="84" width="20" height="96" />
        <path d="M76 84 L88 40 L100 84 Z" />
        <circle cx="88" cy="38" r="2" />
        {/* Right tower and spire */}
        <rect x="142" y="88" width="20" height="92" />
        <path d="M140 88 L152 46 L164 88 Z" />
        <circle cx="152" cy="44" r="2" />
        {/* Central tower and spire */}
        <rect x="110" y="98" width="20" height="82" />
        <path d="M108 98 L120 50 L132 98 Z" />
        <circle cx="120" cy="48" r="2.5" />
      </g>

      {/* Window and door glows */}
      <g fill="#ffb24a">
        <circle cx="88" cy="106" r="9" opacity="0.22" />
        <circle cx="152" cy="110" r="9" opacity="0.22" />
        <circle cx="120" cy="124" r="9" opacity="0.22" />
        <circle cx="120" cy="150" r="20" fill="url(#sidebar-art-door)" />
      </g>
      {/* Windows */}
      <g fill="#ffb24a">
        <rect x="85" y="100" width="6" height="9" rx="3" />
        <rect x="85" y="120" width="6" height="9" rx="3" />
        <rect x="149" y="104" width="6" height="9" rx="3" />
        <rect x="149" y="124" width="6" height="9" rx="3" />
        <rect x="117" y="112" width="6" height="9" rx="3" />
        <rect x="96" y="144" width="7" height="10" rx="3.5" />
        <rect x="137" y="144" width="7" height="10" rx="3.5" />
      </g>
      {/* Arched door */}
      <path d="M113 180 V164 Q120 156 127 164 V180 Z" fill="#ffb24a" />

      {/* Shrubs along the base */}
      <g fill="#120a20">
        <ellipse cx="66" cy="180" rx="14" ry="9" />
        <ellipse cx="84" cy="182" rx="12" ry="8" />
        <ellipse cx="160" cy="181" rx="13" ry="8" />
        <ellipse cx="180" cy="180" rx="16" ry="10" />
        <ellipse cx="206" cy="182" rx="12" ry="8" />
      </g>

      {/* Bat and distant bats */}
      <g fill="#0f0819">
        <path transform="translate(186 62) scale(1.6)" d="M0 0 Q6 -8 12 -2 Q18 -8 24 0 Q18 -3 12 3 Q6 -3 0 0 Z" />
        <path transform="translate(158 28) scale(0.8)" d="M0 0 Q6 -8 12 -2 Q18 -8 24 0 Q18 -3 12 3 Q6 -3 0 0 Z" />
        <path transform="translate(204 36) scale(0.7)" d="M0 0 Q6 -8 12 -2 Q18 -8 24 0 Q18 -3 12 3 Q6 -3 0 0 Z" />
      </g>
    </svg>
  );
}
