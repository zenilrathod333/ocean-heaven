interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', showText = true, size = 'md' }: LogoProps) {
  const sizes = {
    sm: { svg: 'h-10 w-24', title: 'text-base', sub: 'text-[7px]', gap: 'gap-1' },
    md: { svg: 'h-14 w-32', title: 'text-2xl', sub: 'text-[9px]', gap: 'gap-1.5' },
    lg: { svg: 'h-24 w-56', title: 'text-4xl', sub: 'text-xs', gap: 'gap-2.5' },
  };
  const s = sizes[size];

  return (
    <div className={`flex flex-col items-center ${s.gap} ${className}`}>
      <svg viewBox="0 0 240 100" className={s.svg}>
        <defs>
          <linearGradient id={`logoGold-${size}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbf6e9" />
            <stop offset="0.3" stopColor="#efdb9f" />
            <stop offset="0.6" stopColor="#dcb24a" />
            <stop offset="1" stopColor="#a87a23" />
          </linearGradient>
          <linearGradient id={`logoGoldShine-${size}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf6e9" stopOpacity="0.8" />
            <stop offset="1" stopColor="#dcb24a" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`logoSun-${size}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fbf6e9" />
            <stop offset="0.5" stopColor="#efdb9f" />
            <stop offset="1" stopColor="#dcb24a" stopOpacity="0" />
          </radialGradient>
          <filter id={`logoGlow-${size}`}>
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Sun / circular emblem */}
        <circle cx="120" cy="32" r="16" fill={`url(#logoSun-${size})`} opacity="0.4" />
        <circle cx="120" cy="32" r="10" fill="none" stroke={`url(#logoGold-${size})`} strokeWidth="1" opacity="0.5" />

        {/* Ship hull - elegant cruise silhouette */}
        <g filter={`url(#logoGlow-${size})`}>
          {/* Hull */}
          <path
            d="M88 50 L152 50 L146 58 L94 58 Z"
            fill={`url(#logoGold-${size})`}
          />
          {/* Hull highlight */}
          <path
            d="M92 50 L148 50 L146 52 L94 52 Z"
            fill={`url(#logoGoldShine-${size})`}
          />
          {/* Tower/deck structure */}
          <rect x="98" y="38" width="44" height="12" rx="1" fill={`url(#logoGold-${size})`} />
          {/* Upper deck */}
          <rect x="104" y="30" width="32" height="8" rx="1" fill={`url(#logoGold-${size})`} opacity="0.85" />
          {/* Top feature */}
          <rect x="110" y="24" width="20" height="6" rx="1" fill={`url(#logoGold-${size})`} opacity="0.7" />
          {/* Windows */}
          <line x1="100" y1="44" x2="140" y2="44" stroke="#04070d" strokeWidth="0.5" opacity="0.3" />
          <circle cx="104" cy="44" r="0.8" fill="#04070d" opacity="0.4" />
          <circle cx="110" cy="44" r="0.8" fill="#04070d" opacity="0.4" />
          <circle cx="116" cy="44" r="0.8" fill="#04070d" opacity="0.4" />
          <circle cx="122" cy="44" r="0.8" fill="#04070d" opacity="0.4" />
          <circle cx="128" cy="44" r="0.8" fill="#04070d" opacity="0.4" />
          <circle cx="134" cy="44" r="0.8" fill="#04070d" opacity="0.4" />
          {/* Mast */}
          <line x1="120" y1="24" x2="120" y2="14" stroke={`url(#logoGold-${size})`} strokeWidth="0.8" />
          <circle cx="120" cy="13" r="1.2" fill="#fbf6e9" />
        </g>

        {/* Ocean waves - three layers */}
        {/* Back wave */}
        <path
          d="M20 68 Q40 62 60 68 T100 68 T140 68 T180 68 T220 68"
          fill="none"
          stroke={`url(#logoGold-${size})`}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.3"
        />
        {/* Mid wave */}
        <path
          d="M20 74 Q35 68 50 74 T80 74 T110 74 T140 74 T170 74 T200 74 T220 74"
          fill="none"
          stroke={`url(#logoGold-${size})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Front wave */}
        <path
          d="M20 82 Q30 76 40 82 T60 82 T80 82 T100 82 T120 82 T140 82 T160 82 T180 82 T200 82 T220 82"
          fill="none"
          stroke={`url(#logoGold-${size})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Wave highlights */}
        <path
          d="M20 82 Q30 76 40 82"
          fill="none"
          stroke="#fbf6e9"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M100 82 Q110 76 120 82"
          fill="none"
          stroke="#fbf6e9"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M180 82 Q190 76 200 82"
          fill="none"
          stroke="#fbf6e9"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Side decorative elements */}
        <line x1="20" y1="50" x2="20" y2="82" stroke={`url(#logoGold-${size})`} strokeWidth="0.5" opacity="0.3" />
        <line x1="220" y1="50" x2="220" y2="82" stroke={`url(#logoGold-${size})`} strokeWidth="0.5" opacity="0.3" />
      </svg>
      {showText && (
        <>
          <h1 className={`font-display font-light tracking-[0.2em] text-ivory-50 ${s.title}`}>
            THE OCEAN HEAVEN
          </h1>
          <div className="flex items-center gap-2">
            <div className="h-px w-4 bg-gradient-to-r from-transparent to-gold-400/60" />
            <p className={`font-sans tracking-[0.35em] text-gold-300 ${s.sub}`}>
              LUXURY CRUISE &amp; CASINO
            </p>
            <div className="h-px w-4 bg-gradient-to-l from-transparent to-gold-400/60" />
          </div>
        </>
      )}
    </div>
  );
}
