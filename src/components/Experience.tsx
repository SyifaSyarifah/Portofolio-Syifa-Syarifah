import { EXPERIENCES, SKILL_GROUPS } from '../data/portfolioData';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-transparent py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left: Experience Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Pengalaman Magang &amp; Program
          </h2>

          <ol className="relative border-l border-light-outline-variant dark:border-dark-outline-variant ml-2 pl-5 md:pl-6 flex flex-col gap-gutter-lg">
            {EXPERIENCES.map((exp) => (
              <li key={exp.company} className="relative flex flex-col gap-1">
                <span
                  className={`absolute -left-[25px] md:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-light-surface dark:ring-dark-surface ${
                    exp.highlight
                      ? 'bg-light-primary dark:bg-dark-primary'
                      : 'bg-light-outline dark:bg-dark-outline'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {exp.period}
                  </span>
                </div>
                <p className="font-label text-label-md text-light-primary dark:text-dark-primary">
                  {exp.role}
                  {exp.location ? ` • ${exp.location}` : ''}
                </p>
                <p className="mt-1 font-body text-body-md leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {exp.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: Hard Skills (clean neutral tags, no loud badges) */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Hard Skills
          </h2>

          <div className="border-t border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="py-gutter-md flex flex-col gap-2">
                <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {group.title}
                </h3>
                <p className="font-mono text-mono-md leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {group.skills.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
