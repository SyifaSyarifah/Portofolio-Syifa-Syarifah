import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden">
      <AtmosphericBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-12 pt-20 pb-gutter-xl md:pt-28 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          {/* Portrait (clean editorial frame) */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-xs sm:max-w-sm rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 p-1.5 shadow-sm">
              {imgError ? (
                <div className="w-full aspect-[4/3] lg:aspect-[4/5] rounded bg-light-surface-container dark:bg-dark-surface-container flex flex-col items-center justify-center gap-2 text-light-primary dark:text-dark-primary">
                  <span className="font-headline text-display-lg tracking-tight">SS</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Tambahkan public/profile_photo.jpeg
                  </span>
                </div>
              ) : (
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  onError={() => setImgError(true)}
                  className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover object-top rounded"
                />
              )}
            </div>
          </div>

          {/* Intro Copy */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/85 dark:bg-dark-surface-container/85 backdrop-blur-sm">
              <span
                className="w-2 h-2 rounded-full bg-light-tertiary-container dark:bg-dark-tertiary"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {PROFILE.statusText}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="font-headline text-title-lg md:text-headline-sm text-light-primary dark:text-dark-primary">
                {PROFILE.role}
              </p>
            </div>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed max-w-prose text-pretty">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span>Lihat Proyek</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_downward
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/85 dark:bg-dark-surface-container/85 text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary"
              >
                <span>Hubungi Saya</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg pt-gutter-sm border-t border-light-outline-variant/80 dark:border-dark-outline-variant/80">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-md md:text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <span>LinkedIn</span>
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  north_east
                </span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-md md:text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  north_east
                </span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-label text-label-md md:text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
