export function DeliveryBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep tactical hub mesh */}
      <div className="hero-mesh absolute inset-0" />

      {/* Subtle blended logistics photography for tactile depth */}
      <img
        src={`${import.meta.env.BASE_URL}delivery-bg.jpg`}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-luminosity"
      />

      {/* Coordinate dot matrix */}
      <div className="map-dots absolute inset-0 opacity-85" />

      {/* Animated live shipping route arcs across the hero */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="hero-arc-orange" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#FF5412" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFB020" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="hero-arc-cyan" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#0EA5E9" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF5412" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Primary animated shipping corridor */}
        <path
          d="M-60 640 C 260 510, 440 240, 790 290 S 1180 480, 1500 180"
          stroke="url(#hero-arc-orange)"
          strokeWidth="2"
          strokeDasharray="6 12"
          strokeLinecap="round"
          className="route-path"
        />
        {/* Secondary express corridor */}
        <path
          d="M-40 280 C 310 420, 620 560, 960 400 S 1260 190, 1520 340"
          stroke="url(#hero-arc-cyan)"
          strokeWidth="1.5"
          strokeDasharray="4 14"
          strokeLinecap="round"
          className="route-path-slow"
        />

        {/* Hub telemetry nodes */}
        <circle cx="310" cy="445" r="4" fill="#0EA5E9" />
        <circle cx="310" cy="445" r="14" stroke="#0EA5E9" strokeOpacity="0.25" />
        <circle cx="790" cy="290" r="5" fill="#FF5412" />
        <circle cx="790" cy="290" r="18" stroke="#FF5412" strokeOpacity="0.28" />
        <circle cx="1160" cy="365" r="4" fill="#10B981" />
        <circle cx="1160" cy="365" r="14" stroke="#10B981" strokeOpacity="0.22" />
      </svg>

      {/* Bottom smooth fade to dark edge */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050d17] to-transparent" />
    </div>
  )
}
