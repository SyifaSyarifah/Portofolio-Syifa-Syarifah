import { EDUCATION, METRICS } from '../data/portfolioData';

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 bg-transparent py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Left: Summary */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Latar Belakang Teknis
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Tentang Saya
            </h2>
            <p className="mt-1 font-body text-body-md md:text-body-lg leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Saya memiliki dasar pengembangan full-stack (React, Laravel, FastAPI) dan Machine
              Learning yang membantu saya memahami alur logika sistem saat melakukan pengujian
              perangkat lunak, mulai dari Functional Testing, Regression, hingga pengujian API
              menggunakan Bruno. Sebelumnya, saya juga terbiasa menyusun dokumentasi teknis dan
              menangani troubleshooting perangkat di lingkungan kerja IT.
            </p>
          </div>

          {/* Right: 4 Clean Metric Highlights */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-md pt-1">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-sm flex flex-col gap-1"
              >
                <span className="font-mono text-headline-md md:text-[28px] md:leading-9 font-medium text-light-primary dark:text-dark-primary tabular-nums">
                  {metric.value}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Education List (clean thin dividers) */}
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface pb-gutter-xs">
            Riwayat Pendidikan
          </h3>
          <div className="border-t border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {EDUCATION.map((edu) => (
              <div
                key={`${edu.institution}-${edu.program}`}
                className="py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-gutter-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {edu.institution}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {edu.program}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-md font-mono text-mono-sm tabular-nums shrink-0">
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {edu.period}
                  </span>
                  {edu.gpa && (
                    <span className="text-light-primary dark:text-dark-primary">{edu.gpa}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
