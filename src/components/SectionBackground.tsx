import { useEffect, useRef, type RefObject } from 'react';

interface SectionBackgroundProps {
  /** Ref container wrapper di bawah Hero untuk melacak posisi kursor spotlight (desktop) */
  containerRef: RefObject<HTMLDivElement | null>;
}

const NOISE_SVG_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const SPARKLE_PATH =
  'M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z';

const AMBIENT_STARS = [
  { left: '7%', top: '8%', size: 10, fill: 'text-[#9ECBFA]', delay: '0s', dur: '3.6s' },
  { left: '18%', top: '18%', size: 7, fill: 'text-[#B7C4FF]', delay: '1.1s', dur: '4.4s' },
  { left: '28%', top: '11%', size: 11, fill: 'text-white', delay: '0.5s', dur: '3.9s' },
  { left: '43%', top: '24%', size: 8, fill: 'text-[#8BD4C2]', delay: '2.2s', dur: '4.8s' },
  { left: '58%', top: '10%', size: 9, fill: 'text-[#9ECBFA]', delay: '1.4s', dur: '3.4s' },
  { left: '70%', top: '21%', size: 7, fill: 'text-white', delay: '2.8s', dur: '4.2s' },
  { left: '83%', top: '13%', size: 11, fill: 'text-[#B7C4FF]', delay: '0.8s', dur: '3.7s' },
  { left: '93%', top: '26%', size: 8, fill: 'text-[#9ECBFA]', delay: '1.9s', dur: '4.6s' },
  { left: '12%', top: '38%', size: 9, fill: 'text-white', delay: '0.3s', dur: '4.0s' },
  { left: '26%', top: '49%', size: 7, fill: 'text-[#8BD4C2]', delay: '2.5s', dur: '3.5s' },
  { left: '39%', top: '42%', size: 10, fill: 'text-[#9ECBFA]', delay: '1.2s', dur: '4.7s' },
  { left: '52%', top: '55%', size: 8, fill: 'text-[#B7C4FF]', delay: '3.1s', dur: '3.8s' },
  { left: '66%', top: '37%', size: 11, fill: 'text-white', delay: '0.6s', dur: '4.3s' },
  { left: '78%', top: '48%', size: 8, fill: 'text-[#9ECBFA]', delay: '1.7s', dur: '3.9s' },
  { left: '91%', top: '41%', size: 9, fill: 'text-[#8BD4C2]', delay: '2.4s', dur: '4.5s' },
  { left: '9%', top: '66%', size: 10, fill: 'text-[#B7C4FF]', delay: '0.9s', dur: '3.6s' },
  { left: '23%', top: '76%', size: 7, fill: 'text-white', delay: '2.0s', dur: '4.2s' },
  { left: '38%', top: '64%', size: 9, fill: 'text-[#9ECBFA]', delay: '1.3s', dur: '4.8s' },
  { left: '55%', top: '74%', size: 11, fill: 'text-[#8BD4C2]', delay: '0.4s', dur: '3.7s' },
  { left: '73%', top: '67%', size: 8, fill: 'text-white', delay: '2.7s', dur: '4.4s' },
  { left: '87%', top: '78%', size: 9, fill: 'text-[#9ECBFA]', delay: '1.5s', dur: '3.8s' },
  { left: '16%', top: '90%', size: 8, fill: 'text-[#B7C4FF]', delay: '0.7s', dur: '4.1s' },
  { left: '45%', top: '93%', size: 11, fill: 'text-white', delay: '2.1s', dur: '3.5s' },
  { left: '77%', top: '88%', size: 9, fill: 'text-[#8BD4C2]', delay: '1.0s', dur: '4.6s' },
];

const LIGHT_MOTES = [
  { left: '8%', top: '14%', size: 11, color: 'text-[#38bdf8]/45', delay: '0s', dur: '13s' },
  { left: '22%', top: '34%', size: 9, color: 'text-[#818cf8]/40', delay: '-4s', dur: '16s' },
  { left: '78%', top: '18%', size: 12, color: 'text-[#7dd3fc]/50', delay: '-2s', dur: '14s' },
  { left: '88%', top: '42%', size: 9, color: 'text-[#a5b4fc]/50', delay: '-7s', dur: '18s' },
  { left: '14%', top: '58%', size: 12, color: 'text-[#c4b5fd]/45', delay: '-3s', dur: '15s' },
  { left: '62%', top: '66%', size: 10, color: 'text-[#38bdf8]/40', delay: '-9s', dur: '17s' },
  { left: '34%', top: '82%', size: 9, color: 'text-[#818cf8]/45', delay: '-5s', dur: '13s' },
  { left: '84%', top: '86%', size: 12, color: 'text-[#7dd3fc]/45', delay: '-6s', dur: '16s' },
];

/**
 * Latar belakang animasi khusus untuk section di bawah Hero
 * (Tentang Saya -> Pengalaman -> Proyek -> Sertifikasi -> Kontak -> Footer).
 * Tidak memengaruhi Hero section.
 */
export function SectionBackground({ containerRef }: SectionBackgroundProps) {
  const darkSpotlightRef = useRef<HTMLDivElement>(null);
  const lightSpotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const applyPosition = () => {
      rafId = null;
      const targets = [darkSpotlightRef.current, lightSpotlightRef.current];
      for (const el of targets) {
        if (!el) continue;
        el.style.setProperty('--spot-x', `${latestX}px`);
        el.style.setProperty('--spot-y', `${latestY}px`);
        el.style.opacity = '1';
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      latestX = e.clientX - rect.left;
      latestY = e.clientY - rect.top;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    const handleMouseLeave = () => {
      const targets = [darkSpotlightRef.current, lightSpotlightRef.current];
      for (const el of targets) {
        if (el) el.style.opacity = '0';
      }
    };

    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden bg-[#f8fafc] dark:bg-dark-surface transition-colors duration-300"
    >
      {/* 1. Richer Drifting Aurora / Ambient Glow Orbs */}
      {/* Orb 1 — Upper Left (Tentang Saya & Pengalaman) */}
      <div className="animate-aurora-orb-1 absolute -top-12 -left-24 w-[32rem] h-[32rem] md:w-[46rem] md:h-[46rem] rounded-full blur-[110px] md:blur-[130px] bg-[#7dd3fc]/[0.48] dark:bg-[#7aa2f7]/[0.20]" />

      {/* Orb 2 — Upper/Mid Right (Pengalaman & Proyek) */}
      <div className="animate-aurora-orb-2 absolute top-[24%] -right-28 w-[34rem] h-[34rem] md:w-[48rem] md:h-[48rem] rounded-full blur-[120px] md:blur-[140px] bg-[#a5b4fc]/[0.42] dark:bg-[#6366f1]/[0.18]" />

      {/* Orb 3 — Mid Left (Sertifikasi & Testimoni) */}
      <div className="animate-aurora-orb-3 absolute top-[54%] -left-24 w-[30rem] h-[30rem] md:w-[44rem] md:h-[44rem] rounded-full blur-[115px] md:blur-[135px] bg-[#c4b5fd]/[0.36] dark:bg-[#2dd4bf]/[0.12]" />

      {/* Orb 4 — Bottom Right (Kontak & Footer) */}
      <div
        className="animate-aurora-orb-1 absolute bottom-[-4%] right-[8%] w-[32rem] h-[32rem] md:w-[46rem] md:h-[46rem] rounded-full blur-[120px] md:blur-[140px] bg-[#bae6fd]/[0.50] dark:bg-[#38bdf8]/[0.16]"
        style={{ animationDelay: '-6s' }}
      />

      {/* 2. Subtle Flowing Aurora Light Ribbon (softly blurred, no sharp lines) */}
      <svg
        className="animate-aurora-ribbon absolute top-[12%] -left-[10%] w-[120%] h-72 md:h-96 opacity-55 dark:opacity-40 blur-2xl"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="ribbon-light-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0" />
            <stop offset="40%" stopColor="#7dd3fc" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#a5b4fc" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbon-dark-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7aa2f7" stopOpacity="0" />
            <stop offset="45%" stopColor="#7aa2f7" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#8bd4c2" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="block dark:hidden"
          d="M0 160C280 80 560 240 860 150C1100 80 1280 190 1440 130V210C1280 260 1080 165 860 230C560 315 280 165 0 235Z"
          fill="url(#ribbon-light-1)"
        />
        <path
          className="hidden dark:block"
          d="M0 160C280 80 560 240 860 150C1100 80 1280 190 1440 130V210C1280 260 1080 165 860 230C560 315 280 165 0 235Z"
          fill="url(#ribbon-dark-1)"
        />
      </svg>

      {/* 3. Subtle Star / Dot Pattern + Ambient Shimmer (with radial edge fade mask) */}
      <div
        className="block dark:hidden absolute inset-0 section-dot-mask animate-dot-shimmer-light"
        style={{
          backgroundImage: 'radial-gradient(rgba(51, 65, 85, 1) 1.1px, transparent 1.1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="hidden dark:block absolute inset-0 section-dot-mask animate-dot-shimmer-dark"
        style={{
          backgroundImage: 'radial-gradient(rgba(214, 228, 243, 1) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* 4. Twinkling 4-Point Sparkle Stars (Dark Mode & Light Mode) */}
      <div className="hidden dark:block absolute inset-0 opacity-80">
        {AMBIENT_STARS.map((s, idx) => (
          <svg
            key={idx}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`absolute ${s.fill} animate-ambient-star`}
            style={{
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
              animationDuration: s.dur,
            }}
          >
            <path d={SPARKLE_PATH} />
          </svg>
        ))}
      </div>

      <div className="block dark:hidden absolute inset-0">
        {LIGHT_MOTES.map((m, idx) => (
          <svg
            key={idx}
            width={m.size}
            height={m.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`animate-ambient-mote absolute ${m.color}`}
            style={{
              left: m.left,
              top: m.top,
              animationDelay: m.delay,
              animationDuration: m.dur,
            }}
          >
            <path d={SPARKLE_PATH} />
          </svg>
        ))}
      </div>

      {/* 5. Interactive Subtle Cursor Spotlight (desktop only) */}
      <div className="hidden md:block absolute inset-0">
        <div
          ref={lightSpotlightRef}
          className="block dark:hidden absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(580px circle at var(--spot-x, 50%) var(--spot-y, 20%), rgba(56, 189, 248, 0.20), rgba(165, 180, 252, 0.14) 38%, transparent 72%)',
          }}
        />
        <div
          ref={darkSpotlightRef}
          className="hidden dark:block absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(580px circle at var(--spot-x, 50%) var(--spot-y, 20%), rgba(122, 162, 247, 0.20), rgba(99, 102, 241, 0.08) 42%, transparent 72%)',
          }}
        />
      </div>

      {/* 6. Ultra-Subtle Film Grain / Noise Texture (anti color banding) */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.032] bg-repeat"
        style={{
          backgroundImage: NOISE_SVG_DATA_URI,
          backgroundSize: '180px 180px',
        }}
      />

      {/* 7. Top Fade Mask — Smooth Seamless Transition from Hero */}
      <div
        className="block dark:hidden absolute inset-x-0 top-0 h-44 sm:h-56"
        style={{
          background:
            'linear-gradient(to bottom, #ECF4FF 0%, rgba(236, 244, 255, 0.55) 45%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
      <div
        className="hidden dark:block absolute inset-x-0 top-0 h-44 sm:h-56"
        style={{
          background:
            'linear-gradient(to bottom, #07151F 0%, rgba(7, 21, 31, 0.65) 45%, rgba(7, 21, 31, 0) 100%)',
        }}
      />
    </div>
  );
}