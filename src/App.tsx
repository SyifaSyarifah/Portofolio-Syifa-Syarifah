import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { AmbientSkyLayer } from './components/AtmosphericBackdrop';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MobileDrawer } from './components/MobileDrawer';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { SectionBackground } from './components/SectionBackground';
import { Toast } from './components/Toast';
import {
  PROFILE,
  type CertificationItem,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';

const CertificateModal = lazy(() =>
  import('./components/CertificateModal').then((m) => ({ default: m.CertificateModal }))
);

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('syifa-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lowerSectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('syifa-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleDownloadCV = useCallback(async () => {
    try {
      const response = await fetch(PROFILE.cvPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = PROFILE.cvPath;
        link.download = 'CV_Syifa_Syarifah.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('CV_Syifa_Syarifah.pdf sedang diunduh.');
        return;
      }
    } catch {
      // fall through to helpful message
    }
    showToast(
      'File CV belum ditambahkan ke public/CV_Syifa_Syarifah.pdf. Silakan hubungi via Email atau WhatsApp.'
    );
  }, [showToast]);

  return (
    <div className="min-h-screen relative bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface transition-colors duration-300">
      <AmbientSkyLayer />

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenDrawer={() => setDrawerOpen(true)}
        onDownloadCV={handleDownloadCV}
      />

      <main id="top" className="relative z-10">
        <Hero />
        <div ref={lowerSectionsRef} className="relative overflow-hidden isolate">
          <SectionBackground containerRef={lowerSectionsRef} />
          <About />
          <Experience />
          <Projects
            activeFilter={projectFilter}
            onFilterChange={setProjectFilter}
            onSelectProject={setSelectedProject}
          />
          <Certifications onViewCertificate={setSelectedCertificate} />
          <Contact onNotify={showToast} />
          <Footer onDownloadCV={handleDownloadCV} />
        </div>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {selectedCertificate && (
        <Suspense fallback={null}>
          <CertificateModal
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
          />
        </Suspense>
      )}

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onDownloadCV={handleDownloadCV}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
