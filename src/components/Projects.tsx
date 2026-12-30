import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsProps {
  activeFilter: ProjectCategory;
  onFilterChange: (filter: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ activeFilter, onFilterChange, onSelectProject }: ProjectsProps) {
  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-transparent py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 flex flex-col gap-gutter-lg">
        {/* Title + Single-row left-aligned filter bar below */}
        <div className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Proyek Pilihan
          </h2>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-nowrap items-center gap-gutter-md overflow-x-auto no-scrollbar border-b border-light-outline-variant dark:border-dark-outline-variant"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(filter.id)}
                  className={`shrink-0 pb-2.5 -mb-px border-b-2 font-label text-label-lg transition-colors duration-state-change ${isActive
                      ? 'border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary'
                      : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial List / Rows with Optional Thumbnail */}
        <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-b border-light-outline-variant dark:border-dark-outline-variant">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group py-gutter-md md:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-gutter-md items-center hover:bg-light-surface-container/40 dark:hover:bg-dark-surface-container/40 -mx-2 px-2 md:-mx-3 md:px-3 rounded transition-colors duration-state-change"
            >
              {/* Year */}
              <div className="md:col-span-1">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {project.year}
                </span>
              </div>

              {/* Thumbnail + Title + 1-line factual description */}
              <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4">
                {project.image && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Lihat preview ${project.title}`}
                    className="shrink-0 w-full sm:w-44 md:w-48 aspect-[16/10] rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `Preview ${project.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                )}

                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left focus-visible:outline-none focus-visible:underline"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Stack (neutral monospace text) */}
              <div className="md:col-span-3">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {project.stackPreview}
                </span>
              </div>

              {/* Action */}
              <div className="md:col-span-1 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline shrink-0"
                >
                  <span>Lihat</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}