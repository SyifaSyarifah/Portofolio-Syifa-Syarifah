import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenDrawer: () => void;
  onDownloadCV: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme, onOpenDrawer, onDownloadCV }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 h-14 md:h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary rounded"
        >
          {PROFILE.shortName}
          <span className="text-light-secondary dark:text-dark-secondary">.</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode cerah (pegunungan)' : 'Aktifkan mode malam (bintang & bulan)'}
            title={isDark ? 'Mode Cerah' : 'Mode Malam'}
            className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary"
          >
            <span className="material-symbols-outlined text-title-md md:text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={onDownloadCV}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              download
            </span>
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Buka menu navigasi"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
