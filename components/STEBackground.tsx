export default function STEBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16]"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="steHeroGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#061B35" />
            <stop offset="45%" stopColor="#0A1F44" />
            <stop offset="100%" stopColor="#0072CE" />
          </linearGradient>

          <radialGradient id="steGlow" cx="75%" cy="25%" r="55%">
            <stop offset="0%" stopColor="#0072CE" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0072CE" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#steHeroGradient)" />
        <rect width="1440" height="760" fill="url(#steGlow)" />

        {/* Hexágonos muy sutiles */}
        <g fill="none" stroke="#7DD3FC" strokeWidth="1" opacity="0.18">
          <polygon points="1120,120 1180,155 1180,225 1120,260 1060,225 1060,155" />
          <polygon points="1240,410 1300,445 1300,515 1240,550 1180,515 1180,445" />
          <polygon points="260,470 320,505 320,575 260,610 200,575 200,505" />
        </g>

        {/* Network */}
        <g stroke="#93C5FD" strokeWidth="1" opacity="0.16">
          <line x1="180" y1="160" x2="260" y2="220" />
          <line x1="260" y1="220" x2="360" y2="180" />
          <line x1="360" y1="180" x2="460" y2="260" />
          <line x1="900" y1="190" x2="1020" y2="250" />
          <line x1="1020" y1="250" x2="1160" y2="210" />
          <line x1="1040" y1="500" x2="1160" y2="560" />
          <line x1="1160" y1="560" x2="1280" y2="520" />
          <line x1="620" y1="520" x2="720" y2="590" />
          <line x1="720" y1="590" x2="840" y2="540" />
        </g>

        {/* Nodes */}
        <g fill="#BAE6FD" opacity="0.28">
          {[
            [180, 160],
            [260, 220],
            [360, 180],
            [460, 260],
            [900, 190],
            [1020, 250],
            [1160, 210],
            [1040, 500],
            [1160, 560],
            [1280, 520],
            [620, 520],
            [720, 590],
            [840, 540],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" />
          ))}
        </g>

        {/* Partículas */}
        <g fill="#E0F2FE" opacity="0.22">
          {[
            [90, 90],
            [140, 320],
            [230, 690],
            [410, 420],
            [520, 140],
            [700, 300],
            [780, 120],
            [960, 620],
            [1110, 340],
            [1320, 180],
            [1370, 650],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" />
          ))}
        </g>
      </svg>
    </div>
  );
}