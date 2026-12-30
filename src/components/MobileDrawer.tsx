import { useEffect, useRef } from 'react';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadCV: () => void;
}

const DRAWER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export function MobileDrawer({ isOpen, onClose, onDownloadCV }: MobileDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-on-surface/50 dark:bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-drawer-title"
    >
      <div
        className="animate-drawer-in h-full w-72 max-w-[85vw] border-l border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-gutter-md md:p-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <h2 id="mobile-drawer-title" className="font-headline text-title-lg">
            Menu
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <nav aria-label="Navigasi mobile" className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm">
          {DRAWER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="font-label text-label-lg py-2.5 px-2 rounded hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onClose();
              onDownloadCV();
            }}
            className="mt-gutter-md inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              download
            </span>
            <span>Download CV</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
