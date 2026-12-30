import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onDownloadCV: () => void;
}

const FOOTER_NAV = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export function Footer({ onDownloadCV }: FooterProps) {
  const whatsappLink = `https://wa.me/${PROFILE.whatsappNumber}`;

  return (
    <footer className="relative z-10 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-transparent">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        {/* Column 1: Brand + Short Bio + Download CV */}
        <div className="sm:col-span-2 lg:col-span-6 flex flex-col gap-gutter-sm items-start">
          <a
            href="#top"
            className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tracking-tight"
          >
            {PROFILE.shortName}
            <span className="text-light-secondary dark:text-dark-secondary">.</span>
          </a>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-sm leading-relaxed">
            Full-Stack Web Developer  &amp; Quality Assurance Engineer berbasis di Surabaya dan Gresik, Jawa Timur.
          </p>
          <button
            type="button"
            onClick={onDownloadCV}
            className="mt-1 inline-flex items-center gap-2 px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span>Download CV</span>
          </button>
        </div>

        {/* Column 2: Quick Nav */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
            Navigasi Cepat
          </h3>
          <ul className="flex flex-col gap-2">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Connect */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
            Terhubung
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-12 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <p>© 2026 {PROFILE.fullName}</p>
            <span className="hidden sm:inline opacity-50">•</span>
            <p className="font-mono text-mono-sm opacity-80">
              Hubungi Saya Mari Terhubung, Berkolaborasi, Bekerja Sama, &amp; Berbisnis
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline shrink-0"
          >
            <span>Kembali ke Atas</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_upward
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
