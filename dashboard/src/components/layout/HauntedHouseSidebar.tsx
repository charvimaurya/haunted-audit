/**
 * HauntedHouseSidebar: decorative haunted house at bottom of sidebar.
 * Not interactive: aria-hidden, pointer-events:none, transparent SVG.
 * Muted amber windows, bare tree, bats. Uses theme tokens.
 */

export function HauntedHouseSidebar() {
  return (
    <div
      className="hidden sm:block mt-4 pt-4 border-t border-base-line/40"
      style={{ opacity: 0.9 }}
    >
      <svg
        viewBox="0 0 200 160"
        width="100%"
        height="auto"
        aria-hidden="true"
        focusable="false"
        role="presentation"
        className="mx-auto"
        style={{ pointerEvents: 'none', maxWidth: '140px' }}
      >
        <defs>
          <linearGradient id="house-roof" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-violet-600)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--color-violet-500)" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="house-wall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--color-surface)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--color-panel)" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Ground/foundation */}
        <ellipse cx="100" cy="150" rx="70" ry="8" fill="var(--color-line-soft)" opacity="0.3" />

        {/* House: main wall */}
        <rect
          x="60"
          y="80"
          width="80"
          height="65"
          fill="url(#house-wall)"
          stroke="var(--color-line-soft)"
          strokeWidth="1.5"
          rx="2"
        />

        {/* Roof: triangle */}
        <polygon
          points="60,80 100,40 140,80"
          fill="url(#house-roof)"
          stroke="var(--color-line)"
          strokeWidth="1.5"
        />

        {/* Roof peak accent */}
        <line
          x1="100"
          y1="40"
          x2="100"
          y2="50"
          stroke="var(--color-violet-neon)"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Door */}
        <rect
          x="90"
          y="120"
          width="20"
          height="25"
          fill="var(--color-base)"
          stroke="var(--color-line)"
          strokeWidth="1"
          rx="1"
        />
        {/* Door handle */}
        <circle
          cx="107"
          cy="132"
          r="1.5"
          fill="var(--color-ghost-ready)"
          opacity="0.6"
        />

        {/* Left window (amber glow) */}
        <rect
          x="70"
          y="95"
          width="12"
          height="12"
          fill="var(--color-ghost-ready)"
          opacity="0.4"
          rx="1"
        />
        {/* Window cross */}
        <line
          x1="76"
          y1="95"
          x2="76"
          y2="107"
          stroke="var(--color-base)"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <line
          x1="70"
          y1="101"
          x2="82"
          y2="101"
          stroke="var(--color-base)"
          strokeWidth="0.5"
          opacity="0.5"
        />

        {/* Right window (amber glow) */}
        <rect
          x="118"
          y="95"
          width="12"
          height="12"
          fill="var(--color-ghost-ready)"
          opacity="0.4"
          rx="1"
        />
        {/* Window cross */}
        <line
          x1="124"
          y1="95"
          x2="124"
          y2="107"
          stroke="var(--color-base)"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <line
          x1="118"
          y1="101"
          x2="130"
          y2="101"
          stroke="var(--color-base)"
          strokeWidth="0.5"
          opacity="0.5"
        />

        {/* Upper window (attic) */}
        <rect
          x="94"
          y="62"
          width="12"
          height="12"
          fill="var(--color-ghost-ready)"
          opacity="0.3"
          rx="1"
        />
        {/* Window cross */}
        <line
          x1="100"
          y1="62"
          x2="100"
          y2="74"
          stroke="var(--color-base)"
          strokeWidth="0.5"
          opacity="0.4"
        />
        <line
          x1="94"
          y1="68"
          x2="106"
          y2="68"
          stroke="var(--color-base)"
          strokeWidth="0.5"
          opacity="0.4"
        />

        {/* Bare tree (left of house) */}
        {/* Trunk */}
        <line
          x1="30"
          y1="130"
          x2="30"
          y2="85"
          stroke="var(--color-line)"
          strokeWidth="2.5"
          opacity="0.5"
        />
        {/* Branches */}
        <line
          x1="30"
          y1="100"
          x2="15"
          y2="88"
          stroke="var(--color-line)"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <line
          x1="30"
          y1="100"
          x2="45"
          y2="88"
          stroke="var(--color-line)"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <line
          x1="30"
          y1="92"
          x2="12"
          y2="78"
          stroke="var(--color-line)"
          strokeWidth="1"
          opacity="0.3"
        />
        <line
          x1="30"
          y1="92"
          x2="48"
          y2="78"
          stroke="var(--color-line)"
          strokeWidth="1"
          opacity="0.3"
        />

        {/* Bat 1 (top right) */}
        <g opacity="0.6">
          {/* Body */}
          <circle cx="145" cy="55" r="2" fill="var(--color-line)" />
          {/* Left wing */}
          <path
            d="M 143 56 Q 135 52 130 55"
            stroke="var(--color-line)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Right wing */}
          <path
            d="M 147 56 Q 155 52 160 55"
            stroke="var(--color-line)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Bat 2 (top left) */}
        <g opacity="0.5">
          {/* Body */}
          <circle cx="65" cy="50" r="1.8" fill="var(--color-line)" />
          {/* Left wing */}
          <path
            d="M 63 51 Q 56 48 52 50"
            stroke="var(--color-line)"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          />
          {/* Right wing */}
          <path
            d="M 67 51 Q 74 48 78 50"
            stroke="var(--color-line)"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Bat 3 (middle) */}
        <g opacity="0.55">
          {/* Body */}
          <circle cx="100" cy="30" r="1.5" fill="var(--color-line-soft)" />
          {/* Left wing */}
          <path
            d="M 98 31 Q 90 28 85 30"
            stroke="var(--color-line-soft)"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
          />
          {/* Right wing */}
          <path
            d="M 102 31 Q 110 28 115 30"
            stroke="var(--color-line-soft)"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
