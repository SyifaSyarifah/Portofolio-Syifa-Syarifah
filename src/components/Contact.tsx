import { useState, type FormEvent } from 'react';
import { CONTACT_TOPICS, PROFILE } from '../data/portfolioData';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const whatsappLink = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    PROFILE.whatsappPrefill
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Alamat email berhasil disalin ke clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Salin manual email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

    // 1. Jika VITE_FORM_ENDPOINT diisi (.env), kirim otomatis ke email
    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject: topic, message }),
        });
        if (!res.ok) throw new Error('Request failed');
        setName('');
        setEmail('');
        setMessage('');
        onNotify('Pesan Anda berhasil dikirim. Terima kasih telah menghubungi Syifa.');
      } catch {
        onNotify('Gagal mengirim pesan. Silakan hubungi langsung via Email atau WhatsApp.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // 2. Fallback: arahkan ke WhatsApp dengan isi pesan yang sudah terformat
    const formattedMessage = [
      `Halo Syifa,`,
      ``,
      `Nama/Perusahaan: ${name}`,
      `Email: ${email}`,
      `Subjek: ${topic}`,
      ``,
      `Pesan:`,
      message,
    ].join('\n');

    const waUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setName('');
    setEmail('');
    setMessage('');
    onNotify('Membuka WhatsApp dengan draf pesan Anda.');
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-transparent py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        {/* Left: Availability & Direct Contacts */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
            <span
              className="w-2 h-2 rounded-full bg-light-tertiary-container dark:bg-dark-tertiary"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PROFILE.availability}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Hubungi Saya
          </h2>

          <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Berbasis di{' '}
            <strong className="font-medium text-light-on-surface dark:text-dark-on-surface">
              {PROFILE.location}
            </strong>
            . Terbuka untuk posisi full-time maupun kolaborasi proyek dengan skema{' '}
            <strong className="font-medium text-light-on-surface dark:text-dark-on-surface">
              {PROFILE.workPreference}
            </strong>
            .
          </p>

          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            {/* One-Click Copy Email */}
            <div className="p-gutter-md rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="min-w-0">
                  <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface hover:underline truncate block"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Salin alamat email"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high font-label text-label-md shrink-0 transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Tersalin' : 'Salin'}</span>
              </button>
            </div>

            {/* Direct WhatsApp Card with Pre-filled Message */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-gutter-md rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex items-center justify-between gap-gutter-sm hover:border-light-tertiary dark:hover:border-dark-tertiary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-tertiary dark:text-dark-tertiary shrink-0"
                  aria-hidden="true"
                >
                  chat
                </span>
                <div>
                  <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    WhatsApp
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {PROFILE.whatsappDisplay}
                  </p>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                north_east
              </span>
            </a>
          </div>
        </div>

        {/* Right: Form with Quick Topic Chips */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-gutter-md md:p-gutter-lg rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Kirim Pesan
            </h3>
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Pilih topik pesan"
            >
              {CONTACT_TOPICS.map((item) => {
                const active = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`px-3 py-1 rounded-full font-label text-label-md transition-colors duration-state-change ${active
                        ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                        : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sender-name"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Nama / Perusahaan
              </label>
              <input
                id="sender-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Anda atau perusahaan"
                className="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-3 py-2.5 focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sender-email"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Email
              </label>
              <input
                id="sender-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.com"
                className="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-3 py-2.5 focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sender-subject"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Subjek
            </label>
            <input
              id="sender-subject"
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-3 py-2.5 focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sender-message"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Pesan
            </label>
            <textarea
              id="sender-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan detail posisi atau kolaborasi yang ingin didiskusikan..."
              className="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-3 py-2.5 focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          <div className="flex items-center justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 disabled:opacity-60"
            >
              <span>{submitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}