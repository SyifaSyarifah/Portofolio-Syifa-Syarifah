const STARS = [
  { cx: 52, cy: 48, r: 1.5, fill: 'fill-dark-primary', delay: '0s', duration: '3.6s' },
  { cx: 128, cy: 96, r: 1.1, fill: 'fill-dark-on-surface', delay: '1.1s', duration: '4.4s' },
  { cx: 210, cy: 42, r: 1.9, fill: 'fill-dark-secondary', delay: '0.6s', duration: '3.2s' },
  { cx: 286, cy: 132, r: 1.3, fill: 'fill-dark-tertiary', delay: '2.0s', duration: '4.8s' },
  { cx: 358, cy: 64, r: 1.6, fill: 'fill-dark-primary', delay: '1.4s', duration: '3.9s' },
  { cx: 432, cy: 112, r: 1.0, fill: 'fill-dark-on-surface', delay: '2.7s', duration: '4.2s' },
  { cx: 498, cy: 38, r: 2.1, fill: 'fill-dark-primary', delay: '0.2s', duration: '3.5s' },
  { cx: 564, cy: 148, r: 1.4, fill: 'fill-dark-secondary', delay: '1.8s', duration: '4.6s' },
  { cx: 632, cy: 58, r: 1.7, fill: 'fill-dark-tertiary', delay: '2.3s', duration: '3.8s' },
  { cx: 710, cy: 102, r: 1.2, fill: 'fill-dark-on-surface', delay: '0.9s', duration: '4.1s' },
  { cx: 785, cy: 46, r: 1.8, fill: 'fill-dark-primary', delay: '1.6s', duration: '3.7s' },
  { cx: 856, cy: 124, r: 1.4, fill: 'fill-dark-secondary', delay: '0.4s', duration: '4.5s' },
  { cx: 928, cy: 68, r: 2.0, fill: 'fill-dark-primary', delay: '2.5s', duration: '3.3s' },
  { cx: 1002, cy: 162, r: 1.3, fill: 'fill-dark-tertiary', delay: '1.2s', duration: '4.9s' },
  { cx: 1086, cy: 185, r: 1.6, fill: 'fill-dark-on-surface', delay: '0.7s', duration: '3.8s' },
  { cx: 1152, cy: 84, r: 1.2, fill: 'fill-dark-secondary', delay: '2.1s', duration: '4.3s' },
  { cx: 88, cy: 196, r: 1.3, fill: 'fill-dark-primary', delay: '1.5s', duration: '4.0s' },
  { cx: 174, cy: 172, r: 1.1, fill: 'fill-dark-tertiary', delay: '2.9s', duration: '3.6s' },
  { cx: 318, cy: 204, r: 1.4, fill: 'fill-dark-on-surface', delay: '0.3s', duration: '4.7s' },
  { cx: 468, cy: 184, r: 1.2, fill: 'fill-dark-secondary', delay: '1.9s', duration: '3.4s' },
  { cx: 612, cy: 192, r: 1.5, fill: 'fill-dark-primary', delay: '0.8s', duration: '4.2s' },
  { cx: 748, cy: 178, r: 1.2, fill: 'fill-dark-on-surface', delay: '2.4s', duration: '3.9s' },
  { cx: 892, cy: 206, r: 1.4, fill: 'fill-dark-tertiary', delay: '1.0s', duration: '4.5s' },
  { cx: 1044, cy: 52, r: 1.1, fill: 'fill-dark-on-surface', delay: '1.7s', duration: '3.5s' },
  { cx: 245, cy: 88, r: 1.0, fill: 'fill-dark-primary', delay: '3.1s', duration: '4.1s' },
  { cx: 540, cy: 82, r: 1.3, fill: 'fill-dark-secondary', delay: '0.5s', duration: '3.8s' },
  { cx: 820, cy: 76, r: 1.1, fill: 'fill-dark-on-surface', delay: '2.6s', duration: '4.4s' },
  { cx: 678, cy: 138, r: 1.2, fill: 'fill-dark-primary', delay: '1.3s', duration: '4.0s' },
];

const SPARKLE_STARS = [
  { x: 180, y: 74, delay: '0.8s' },
  { x: 642, y: 88, delay: '2.0s' },
  { x: 874, y: 152, delay: '1.2s' },
  { x: 392, y: 138, delay: '2.8s' },
];

export function AtmosphericBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* ================================
          LIGHT MODE: Cool Alpine Mountains, Morning Sun, Drifting Clouds & Birds
          ================================ */}
      <div className="block dark:hidden absolute inset-0 bg-gradient-to-b from-[#BFDDF8] via-[#E4F0FC] to-light-surface transition-opacity duration-500">
        {/* Morning Sun — Warm Golden with Clear Soft Rays & Halo */}
        <div className="absolute top-1 right-4 sm:top-4 sm:right-10 lg:top-4 lg:left-[52%] lg:right-auto lg:-translate-x-1/2 w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center">
          {/* Outer warm atmospheric glow */}
          <div
            className="animate-sun-pulse absolute -inset-4 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 214, 92, 0.55) 0%, rgba(255, 193, 69, 0.28) 45%, rgba(255, 232, 163, 0) 75%)',
            }}
          />
          {/* Gently rotating golden rays */}
          <svg
            className="animate-sun-rays relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44"
            viewBox="0 0 160 160"
            fill="none"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="80"
                y1="10"
                x2="80"
                y2="28"
                stroke="#F5B335"
                strokeOpacity="0.65"
                strokeWidth="3.5"
                strokeLinecap="round"
                transform={`rotate(${i * 30} 80 80)`}
              />
            ))}
          </svg>
          {/* Crisp warm sun disc */}
          <div
            className="animate-sun-pulse absolute w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 38% 35%, #FFFDF0 0%, #FFE680 42%, #FBBF24 78%, #F59E0B 100%)',
              boxShadow:
                '0 0 28px rgba(251, 191, 36, 0.7), 0 0 64px rgba(253, 224, 71, 0.45)',
            }}
          />
        </div>

        {/* Continuously Gliding Clouds Across Sky */}
        <svg
          className="animate-cloud-glide-1 absolute top-6 left-0 w-60 md:w-72 h-20 opacity-85"
          viewBox="0 0 260 90"
          fill="none"
        >
          <path
            d="M45 70H215C232 70 245 58 245 43C245 29 234 18 220 17C214 7 203 1 190 1C174 1 160 11 155 25C149 21 141 19 133 19C117 19 104 30 101 45C96 42 90 40 84 40C68 40 55 52 55 67C55 68 55 69 55 70H45Z"
            className="fill-light-surface-container-lowest/90"
          />
        </svg>

        <svg
          className="animate-cloud-glide-2 absolute top-20 md:top-24 left-0 w-72 md:w-96 h-24 opacity-65"
          viewBox="0 0 280 90"
          fill="none"
        >
          <path
            d="M35 72H235C251 72 264 60 264 45C264 31 253 20 239 19C232 8 220 2 206 2C189 2 174 12 169 27C162 23 154 21 145 21C129 21 115 32 112 47C106 44 100 42 93 42C77 42 64 54 64 69C64 70 64 71 64 72H35Z"
            className="fill-light-surface-container-lowest/80"
          />
        </svg>

        <svg
          className="animate-cloud-glide-3 hidden sm:block absolute top-40 left-0 w-52 h-16 opacity-60"
          viewBox="0 0 260 90"
          fill="none"
        >
          <path
            d="M45 70H215C232 70 245 58 245 43C245 29 234 18 220 17C214 7 203 1 190 1C174 1 160 11 155 25C149 21 141 19 133 19C117 19 104 30 101 45C96 42 90 40 84 40C68 40 55 52 55 67C55 68 55 69 55 70H45Z"
            className="fill-light-surface-container-lowest/75"
          />
        </svg>

        {/* Subtle Soaring Birds */}
        <div
          className="animate-bird-glide absolute top-28 md:top-32 left-0 flex items-center gap-3 text-light-primary/40"
          style={{ animationDelay: '-4s' }}
        >
          <svg className="animate-bird-wing w-5 h-3" viewBox="0 0 24 12" fill="none">
            <path
              d="M2 8C5 2 9 2 12 7C15 2 19 2 22 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <svg
            className="animate-bird-wing w-4 h-2.5 -mt-3"
            style={{ animationDelay: '0.3s' }}
            viewBox="0 0 24 12"
            fill="none"
          >
            <path
              d="M2 8C5 2 9 2 12 7C15 2 19 2 22 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Layered Alpine Mountain Ridges with Snow Caps */}
        <svg
          className="animate-mountain-breath absolute bottom-0 left-0 w-full h-56 md:h-80"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Far alpine range */}
          <path
            d="M0 235L180 120L340 198L540 72L740 182L940 88L1140 175L1310 100L1440 165V320H0V235Z"
            className="fill-[#BBD0E8]/65"
          />
          {/* Subtle snow caps on far peaks */}
          <path d="M540 72L582 115L556 108L540 122L524 108L498 115L540 72Z" fill="#FFFFFF" fillOpacity="0.65" />
          <path d="M940 88L978 126L954 120L940 132L926 120L902 126L940 88Z" fill="#FFFFFF" fillOpacity="0.58" />
          <path d="M1310 100L1344 134L1322 128L1310 139L1298 128L1276 134L1310 100Z" fill="#FFFFFF" fillOpacity="0.55" />
          <path d="M180 120L214 155L192 149L180 160L168 149L146 155L180 120Z" fill="#FFFFFF" fillOpacity="0.52" />

          {/* Mid alpine range */}
          <path
            d="M0 258L210 165L410 230L620 136L830 218L1030 148L1240 214L1440 158V320H0V258Z"
            className="fill-light-surface-container-highest/90"
          />
          {/* Soft mist ribbon */}
          <path
            className="animate-mist-float"
            d="M0 265Q360 228 720 260T1440 250V320H0V265Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          {/* Foreground rolling ridge */}
          <path
            d="M0 285L260 222L490 268L740 198L990 262L1220 214L1440 252V320H0V285Z"
            className="fill-light-surface-container-low/95"
          />
        </svg>
      </div>

      {/* ================================
          DARK MODE: Starry Night Sky, Shooting Stars, Glowing Moon & Mountain Silhouettes
          ================================ */}
      <div className="opacity-0 dark:opacity-100 pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030F1A] via-[#07151F] to-dark-surface transition-opacity duration-500">
        {/* Subtle Aurora / Night Sky Ambient Glow */}
        <div className="absolute -top-20 left-[15%] w-[36rem] h-64 rounded-full bg-dark-primary/10 blur-3xl animate-mist-float" />
        <div
          className="absolute top-12 right-[18%] w-96 h-56 rounded-full bg-dark-secondary/10 blur-3xl animate-mist-float"
          style={{ animationDelay: '-5s' }}
        />

        {/* Twinkling Starfield */}
        <svg
          className="absolute inset-0 w-full h-full opacity-90"
          viewBox="0 0 1200 500"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              className={`${star.fill} animate-star-twinkle`}
              style={{
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}

          {/* 4-point Sparkle Stars */}
          {SPARKLE_STARS.map((s, idx) => (
            <path
              key={idx}
              d={`M${s.x} ${s.y - 6}L${s.x + 1.5} ${s.y - 1.5}L${s.x + 6} ${s.y}L${s.x + 1.5} ${s.y + 1.5}L${s.x} ${s.y + 6}L${s.x - 1.5} ${s.y + 1.5}L${s.x - 6} ${s.y}L${s.x - 1.5} ${s.y - 1.5}Z`}
              className="fill-dark-primary animate-star-twinkle"
              style={{ animationDelay: s.delay, animationDuration: '3.2s' }}
            />
          ))}
        </svg>

        {/* Graceful Shooting Stars */}
        <div
          className="animate-shooting-star absolute top-14 right-[26%] w-24 h-[2px] rounded-full bg-gradient-to-r from-dark-primary via-white to-transparent"
          style={{ animationDelay: '-0.25s' }}
        />
        <div
          className="animate-shooting-star absolute top-28 right-[55%] w-20 h-[1.5px] rounded-full bg-gradient-to-r from-dark-secondary via-dark-on-surface to-transparent"
          style={{ animationDelay: '-2.2s', animationDuration: '6s' }}
        />

        {/* Glowing Crescent Moon — Mathematically Clean Mask & Warm Silver-Ivory Moonlight */}
        <div className="animate-moon-glow absolute top-1 right-4 sm:top-4 sm:right-10 lg:top-4 lg:left-[52%] lg:right-auto lg:-translate-x-1/2 w-20 h-20 sm:w-32 sm:h-32 md:w-36 md:h-36 flex items-center justify-center">
          {/* Wide soft atmospheric moonlight halo */}
          <div
            className="absolute -inset-6 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 246, 204, 0.42) 0%, rgba(214, 228, 255, 0.22) 45%, rgba(7, 21, 31, 0) 75%)',
            }}
          />
          {/* Tight luminous inner halo */}
          <div
            className="absolute inset-2 rounded-full blur-xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 250, 224, 0.5) 0%, rgba(255, 236, 179, 0.16) 55%, transparent 78%)',
            }}
          />
          <svg
            className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32"
            viewBox="0 0 120 120"
            fill="none"
            style={{
              filter:
                'drop-shadow(0 0 12px rgba(255, 244, 196, 0.75)) drop-shadow(0 0 28px rgba(226, 238, 255, 0.35))',
            }}
          >
            <defs>
              <mask id="crescent-moon-mask">
                <rect width="120" height="120" fill="black" />
                <circle cx="60" cy="60" r="34" fill="white" />
                <circle cx="76" cy="50" r="29" fill="black" />
              </mask>
              <radialGradient id="moon-surface-grad" cx="35%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="48%" stopColor="#F8EFC8" />
                <stop offset="85%" stopColor="#E6DCAD" />
                <stop offset="100%" stopColor="#D4C996" />
              </radialGradient>
            </defs>

            {/* Clean Crescent Body */}
            <g mask="url(#crescent-moon-mask)">
              <circle cx="60" cy="60" r="34" fill="url(#moon-surface-grad)" />
              {/* Subtle lunar craters strictly inside the lit crescent */}
              <circle cx="38" cy="56" r="3.4" fill="#CFC38E" fillOpacity="0.45" />
              <circle cx="43" cy="72" r="4.2" fill="#CFC38E" fillOpacity="0.38" />
              <circle cx="34" cy="67" r="1.8" fill="#C4B67E" fillOpacity="0.4" />
              <circle cx="44" cy="42" r="2.2" fill="#D5C994" fillOpacity="0.35" />
              <circle cx="58" cy="85" r="2.8" fill="#CFC38E" fillOpacity="0.35" />
              {/* Soft bright rim highlight on outer left edge */}
              <circle
                cx="60"
                cy="60"
                r="33.2"
                stroke="#FFFFFF"
                strokeOpacity="0.6"
                strokeWidth="1.2"
                fill="none"
              />
            </g>
          </svg>
        </div>

        {/* Drifting Night Mist Clouds */}
        <svg
          className="animate-cloud-slow absolute top-24 left-[12%] w-64 h-20 opacity-25"
          viewBox="0 0 260 90"
          fill="none"
        >
          <path
            d="M45 70H215C232 70 245 58 245 43C245 29 234 18 220 17C214 7 203 1 190 1C174 1 160 11 155 25C149 21 141 19 133 19C117 19 104 30 101 45C96 42 90 40 84 40C68 40 55 52 55 67C55 68 55 69 55 70H45Z"
            className="fill-dark-primary-container"
          />
        </svg>

        <svg
          className="animate-cloud-fast absolute top-36 right-[14%] w-56 h-16 opacity-20"
          viewBox="0 0 260 90"
          fill="none"
        >
          <path
            d="M45 70H215C232 70 245 58 245 43C245 29 234 18 220 17C214 7 203 1 190 1C174 1 160 11 155 25C149 21 141 19 133 19C117 19 104 30 101 45C96 42 90 40 84 40C68 40 55 52 55 67C55 68 55 69 55 70H45Z"
            className="fill-dark-secondary-container"
          />
        </svg>

        {/* Moonlit Mountain Silhouettes */}
        <svg
          className="animate-mountain-breath absolute bottom-0 left-0 w-full h-56 md:h-80"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 235L180 120L340 198L540 72L740 182L940 88L1140 175L1310 100L1440 165V320H0V235Z"
            className="fill-dark-surface-container/75"
          />
          {/* Subtle moonlight rim on ridges */}
          <path
            d="M0 235L180 120L340 198L540 72L740 182L940 88L1140 175L1310 100L1440 165"
            stroke="#9ECBFA"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <path
            d="M0 262L210 172L410 232L620 144L830 222L1030 154L1240 218L1440 164V320H0V262Z"
            className="fill-dark-surface-container-low/95"
          />
          <path
            className="animate-mist-float"
            d="M0 270Q360 242 720 266T1440 258V320H0V270Z"
            fill="#9ECBFA"
            fillOpacity="0.06"
          />
          <path
            d="M0 290L260 232L490 272L740 206L990 266L1220 222L1440 258V320H0V290Z"
            className="fill-dark-surface"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * Subtle ambient layer for the rest of the page so the mountain/sky atmosphere
 * gently continues without ever reducing text contrast.
 */
export function AmbientSkyLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Light mode: very soft high-altitude drifting wisps */}
      <div className="block dark:hidden opacity-40">
        <svg
          className="animate-cloud-glide-2 absolute top-[45%] left-0 w-72 h-20"
          viewBox="0 0 260 90"
          fill="none"
        >
          <path
            d="M45 70H215C232 70 245 58 245 43C245 29 234 18 220 17C214 7 203 1 190 1C174 1 160 11 155 25C149 21 141 19 133 19C117 19 104 30 101 45C96 42 90 40 84 40C68 40 55 52 55 67C55 68 55 69 55 70H45Z"
            className="fill-light-surface-container-highest/55"
          />
        </svg>
      </div>

      {/* Dark mode: gentle distant twinkling stars */}
      <div className="hidden dark:block opacity-35">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
          <circle cx="90" cy="340" r="1.2" className="fill-dark-primary animate-star-twinkle" style={{ animationDelay: '0.4s' }} />
          <circle cx="1110" cy="410" r="1.4" className="fill-dark-secondary animate-star-twinkle" style={{ animationDelay: '1.8s' }} />
          <circle cx="240" cy="610" r="1.1" className="fill-dark-on-surface animate-star-twinkle" style={{ animationDelay: '2.5s' }} />
          <circle cx="980" cy="670" r="1.3" className="fill-dark-tertiary animate-star-twinkle" style={{ animationDelay: '0.9s' }} />
          <circle cx="620" cy="520" r="1.1" className="fill-dark-primary animate-star-twinkle" style={{ animationDelay: '1.4s' }} />
          <circle cx="1050" cy="240" r="1.2" className="fill-dark-on-surface animate-star-twinkle" style={{ animationDelay: '2.2s' }} />
        </svg>
      </div>
    </div>
  );
}