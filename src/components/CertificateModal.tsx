import { useEffect, useRef, useState } from 'react';
import {
  GlobalWorkerOptions,
  getDocument,
  type PDFDocumentLoadingTask,
  type PDFDocumentProxy,
} from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { CertificationItem } from '../data/portfolioData';

GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

type ViewerStatus = 'loading' | 'ready' | 'missing' | 'error';

function drawWatermark(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.save();
  const fontSize = Math.max(12, Math.round(Math.min(width, height) * 0.026));
  ctx.font = `600 ${fontSize}px Inter, sans-serif`;
  ctx.fillStyle = 'rgba(9, 67, 107, 0.14)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const label = 'PORTOFOLIO SYIFA SYARIFAH';
  const angle = -28 * (Math.PI / 180);
  const stepX = Math.max(260, fontSize * 18);
  const stepY = Math.max(110, fontSize * 6.5);

  ctx.translate(width / 2, height / 2);
  ctx.rotate(angle);

  const diag = Math.hypot(width, height);
  for (let y = -diag; y <= diag; y += stepY) {
    for (let x = -diag; x <= diag; x += stepX) {
      ctx.fillText(label, x, y);
    }
  }
  ctx.restore();
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const loadingTaskRef = useRef<PDFDocumentLoadingTask | null>(null);

  const [status, setStatus] = useState<ViewerStatus>('loading');
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [zoom, setZoom] = useState(1);

  // Keyboard protection & modal lifecycle
  useEffect(() => {
    if (!certificate) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Block common save/print shortcuts while viewer is open
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'S', 'P'].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [certificate, onClose]);

  // Load PDF document
  useEffect(() => {
    if (!certificate) return;

    let cancelled = false;
    setStatus('loading');
    setPageNum(1);
    setNumPages(1);
    setZoom(1);

    const loadPdf = async () => {
      try {
        if (loadingTaskRef.current) {
          await loadingTaskRef.current.destroy();
          loadingTaskRef.current = null;
          pdfDocRef.current = null;
        }

        const res = await fetch(certificate.pdfPath);
        const contentType = res.headers.get('content-type') ?? '';
        if (!res.ok || !contentType.toLowerCase().includes('pdf')) {
          if (!cancelled) setStatus('missing');
          return;
        }

        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const loadingTask = getDocument({ data: buffer });
        loadingTaskRef.current = loadingTask;
        const pdf = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        pdfDocRef.current = pdf;
        setNumPages(pdf.numPages);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (loadingTaskRef.current) {
        void loadingTaskRef.current.destroy();
        loadingTaskRef.current = null;
      }
      pdfDocRef.current = null;
    };
  }, [certificate]);

  // Render current page + burned-in watermark onto canvas
  useEffect(() => {
    if (status !== 'ready' || !pdfDocRef.current || !canvasRef.current) return;

    let cancelled = false;
    const renderPage = async () => {
      try {
        const pdf = pdfDocRef.current;
        if (!pdf) return;
        const page = await pdf.getPage(pageNum);
        if (cancelled || !canvasRef.current) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const baseViewport = page.getViewport({ scale: 1 });
        const containerMaxWidth = Math.min(window.innerWidth - 64, 860);
        const fitScale = Math.min(containerMaxWidth / baseViewport.width, 1.5);
        const viewport = page.getViewport({ scale: fitScale * zoom * dpr });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        if (cancelled) return;

        drawWatermark(ctx, canvas.width, canvas.height);
      } catch {
        if (!cancelled) setStatus('error');
      }
    };

    renderPage();
    return () => {
      cancelled = true;
    };
  }, [status, pageNum, zoom]);

  if (!certificate) return null;

  const expectedFilename = certificate.pdfPath.replace(/^\//, '');

  return (
    <div
      className="cert-viewer-protected fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-light-on-surface/65 dark:bg-black/75 backdrop-blur-sm select-none"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div
        className="animate-modal-enter w-full max-w-4xl max-h-[92vh] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="px-gutter-md md:px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-gutter-md">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-gutter-xs mb-1">
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary">
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  visibility
                </span>
                <span>Pratinjau Sertifikasi</span>
              </span>
            </div>
            <h2 id="cert-modal-title" className="font-headline text-title-lg truncate">
              {certificate.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {certificate.issuer} • {certificate.year}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau sertifikat"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {/* Viewer Body */}
        <div
          className="flex-1 overflow-auto overscroll-contain touch-pan-x touch-pan-y bg-light-surface-container dark:bg-dark-surface-container-lowest p-4 sm:p-6 min-h-[320px]"
          onContextMenu={(e) => e.preventDefault()}
        >
          {status === 'loading' && (
            <div className="h-full min-h-[260px] py-12 flex flex-col items-center justify-center gap-3 text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="material-symbols-outlined text-headline-md animate-pulse" aria-hidden="true">
                description
              </span>
              <p className="font-body text-body-md">Memuat dokumen sertifikat...</p>
            </div>
          )}

          {status === 'missing' && (
            <div className="h-full min-h-[260px] mx-auto max-w-md py-10 px-4 text-center flex flex-col items-center justify-center gap-3">
              <span
                className="material-symbols-outlined text-headline-lg text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                upload_file
              </span>
              <h3 className="font-headline text-title-md">File PDF belum diunggah</h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Untuk menampilkan sertifikat ini secara view-only dengan watermark, letakkan file
                PDF di:
              </p>
              <code className="font-mono text-mono-sm px-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant break-all">
                public/{expectedFilename}
              </code>
            </div>
          )}

          {status === 'error' && (
            <div className="h-full min-h-[260px] mx-auto max-w-md py-10 px-4 text-center flex flex-col items-center justify-center gap-3">
              <span
                className="material-symbols-outlined text-headline-lg text-light-error dark:text-dark-error"
                aria-hidden="true"
              >
                error
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Dokumen tidak dapat dirender saat ini. Pastikan file PDF tidak rusak atau terenkripsi
                kata sandi.
              </p>
            </div>
          )}

          {status === 'ready' && (
            <div className="relative w-fit mx-auto shadow-lg rounded bg-white">
              <canvas
                ref={canvasRef}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="block max-w-none select-none pointer-events-none rounded"
                aria-label={`Halaman ${pageNum} dari ${certificate.title}`}
              />
            </div>
          )}
        </div>

        {/* Footer Controls — Zoom & Page Nav only (No Download / No Print) */}
        <footer className="px-gutter-md md:px-gutter-lg py-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shield
            </span>
            <span className="font-body text-body-md hidden sm:inline">
              Dilindungi watermark • Unduh &amp; cetak dinonaktifkan
            </span>
            <span className="font-body text-body-md sm:hidden">Watermark aktif</span>
          </div>

          {status === 'ready' && (
            <div className="flex items-center gap-2 ml-auto">
              {numPages > 1 && (
                <div className="flex items-center gap-1 mr-2">
                  <button
                    type="button"
                    disabled={pageNum <= 1}
                    onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                    aria-label="Halaman sebelumnya"
                    className="w-8 h-8 inline-flex items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant disabled:opacity-40 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <span className="font-mono text-mono-sm px-1.5 tabular-nums">
                    {pageNum}/{numPages}
                  </span>
                  <button
                    type="button"
                    disabled={pageNum >= numPages}
                    onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
                    aria-label="Halaman berikutnya"
                    className="w-8 h-8 inline-flex items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant disabled:opacity-40 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={zoom <= 0.7}
                onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                aria-label="Perkecil"
                className="w-8 h-8 inline-flex items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant disabled:opacity-40 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  remove
                </span>
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Reset ukuran"
                className="font-mono text-mono-sm px-2 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container tabular-nums"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                disabled={zoom >= 1.75}
                onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
                aria-label="Perbesar"
                className="w-8 h-8 inline-flex items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant disabled:opacity-40 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}