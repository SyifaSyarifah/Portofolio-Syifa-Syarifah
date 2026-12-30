import { useState } from 'react';
import {
  CERT_GROUPS,
  CERTIFICATIONS,
  ORGANIZATIONS,
  TESTIMONIAL,
  type CertificationItem,
} from '../data/portfolioData';

interface CertificationsProps {
  onViewCertificate: (certificate: CertificationItem) => void;
}

export function Certifications({ onViewCertificate }: CertificationsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="certifications"
      className="relative z-10 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-transparent py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Sertifikasi &amp; Lisensi
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Klik baris untuk melihat nomor registrasi, detail evaluasi, dan pratinjau sertifikat
            (mode lihat saja tanpa unduh).
          </p>
        </div>

        {/* Grouped Minimal Accordion Lists */}
        <div className="flex flex-col gap-gutter-xl">
          {CERT_GROUPS.map((group) => {
            const items = CERTIFICATIONS.filter((c) => c.group === group.key);
            return (
              <div key={group.key} className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant pb-1">
                  {group.label}{' '}
                  <span className="font-mono text-mono-sm">({items.length})</span>
                </h3>

                <div className="border-t border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-b">
                  {items.map((cert) => {
                    const isOpen = expandedId === cert.id;
                    const panelId = `cert-panel-${cert.id}`;

                    return (
                      <div key={cert.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleRow(cert.id)}
                          className="w-full py-gutter-md px-1 -mx-1 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left hover:bg-light-surface-container/40 dark:hover:bg-dark-surface-container/40 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0 w-12">
                              {cert.year}
                            </span>
                            <div className="min-w-0">
                              <p className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                                {cert.title}
                              </p>
                              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {cert.issuer}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`material-symbols-outlined text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-200 self-end sm:self-center shrink-0 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </button>

                        {isOpen && (
                          <div
                            id={panelId}
                            className="pb-gutter-md sm:pl-[68px] pr-2 flex flex-col gap-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                          >
                            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 font-body text-body-md">
                              {cert.certificateNo && (
                                <div>
                                  <dt className="font-label text-label-md opacity-80">
                                    Nomor Sertifikat
                                  </dt>
                                  <dd className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface break-words">
                                    {cert.certificateNo}
                                  </dd>
                                </div>
                              )}
                              {cert.registrationNo && (
                                <div>
                                  <dt className="font-label text-label-md opacity-80">
                                    Nomor Registrasi
                                  </dt>
                                  <dd className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface break-words">
                                    {cert.registrationNo}
                                  </dd>
                                </div>
                              )}
                              {cert.validity && (
                                <div>
                                  <dt className="font-label text-label-md opacity-80">
                                    Masa Berlaku
                                  </dt>
                                  <dd className="text-light-on-surface dark:text-dark-on-surface">
                                    {cert.validity}
                                  </dd>
                                </div>
                              )}
                              {cert.period && (
                                <div>
                                  <dt className="font-label text-label-md opacity-80">Periode</dt>
                                  <dd className="text-light-on-surface dark:text-dark-on-surface">
                                    {cert.period}
                                  </dd>
                                </div>
                              )}
                              {cert.result && (
                                <div>
                                  <dt className="font-label text-label-md opacity-80">Hasil</dt>
                                  <dd className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary">
                                    {cert.result}
                                  </dd>
                                </div>
                              )}
                            </dl>

                            {cert.notes && <p className="leading-relaxed">{cert.notes}</p>}

                            {cert.grades && (
                              <div className="pt-1">
                                <p className="font-label text-label-md opacity-80 mb-1.5">
                                  Rincian Nilai Evaluasi
                                </p>
                                <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-mono-sm">
                                  {cert.grades.map((g) => (
                                    <span key={g.aspect}>
                                      {g.aspect}:{' '}
                                      <strong className="text-light-primary dark:text-dark-primary">
                                        {g.grade}
                                      </strong>
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => onViewCertificate(cert)}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary font-label text-label-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
                              >
                                <span
                                  className="material-symbols-outlined text-title-md"
                                  aria-hidden="true"
                                >
                                  visibility
                                </span>
                                <span>Lihat Sertifikat (Pratinjau)</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonial & Organizations (clean editorial split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl pt-gutter-md">
          <blockquote className="lg:col-span-7 border-l-2 border-light-primary dark:border-dark-primary pl-gutter-lg flex flex-col justify-between gap-gutter-md py-1">
            <p className="font-body text-body-md md:text-body-lg leading-relaxed text-light-on-surface dark:text-dark-on-surface text-pretty">
              {TESTIMONIAL.quote}
            </p>
            <footer className="flex flex-wrap items-baseline justify-between gap-2 text-body-md">
              <div>
                <cite className="not-italic font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {TESTIMONIAL.author}
                </cite>
                <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {TESTIMONIAL.role}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {TESTIMONIAL.date}
              </span>
            </footer>
          </blockquote>

          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Organisasi
            </h3>
            <ul className="border-t border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {ORGANIZATIONS.map((org) => (
                <li key={org.name} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-0.5">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {org.name}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant sm:text-right">
                    {org.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
