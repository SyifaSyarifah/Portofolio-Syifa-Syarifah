import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/50 dark:bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      aria-describedby="modal-project-meta modal-project-body"
    >
      <div
        className="animate-modal-enter p-0 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-gutter-md md:p-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-gutter-md shrink-0">
          <div className="flex flex-col gap-gutter-xs">
            <p
              id="modal-project-meta"
              className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary"
            >
              {project.meta}
            </p>
            <h2 id="modal-project-title" className="font-headline text-headline-sm">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div
          id="modal-project-body"
          className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto"
        >
          {project.image && (
            <div className="w-full shrink-0 rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container">
              <img
                src={project.image}
                alt={project.imageAlt ?? `Preview ${project.title}`}
                className="block w-full h-auto max-h-[28rem] object-contain mx-auto"
              />
            </div>
          )}

          <div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1">
              Masalah &amp; Tujuan
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.problem}
            </p>
          </div>

          <div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1">
              Peran &amp; Kontribusi
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.role}
            </p>
          </div>

          <div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-2">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-gutter-xs">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant dark:bg-dark-surface-container-high dark:text-dark-on-surface-variant"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <footer className="p-gutter-md md:p-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-end gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
          >
            Tutup
          </button>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span>{project.demoLabel ?? 'Lihat Proyek'}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_new
              </span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span>Lihat GitHub</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_new
              </span>
            </a>
          )}
        </footer>
      </div>
    </div>
  );
}