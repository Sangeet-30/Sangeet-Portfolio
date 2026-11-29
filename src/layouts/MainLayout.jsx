import { createContext, useContext, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/layout/Footer';
import ResumeModal from '../components/common/ResumeModal';
import { BackToTop, ScrollProgress } from '../components/layout/ScrollHelpers';

const ResumeModalContext = createContext({
  openResumePreview: () => {},
});

export function useResumeModal() {
  return useContext(ResumeModalContext);
}

export default function MainLayout() {
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    const targetId = hash.slice(1);
    const tryScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        if (typeof element.scrollIntoView === 'function') {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return true;
      }
      return false;
    };

    if (tryScroll()) return undefined;

    let attempts = 0;
    const intervalId = window.setInterval(() => {
      attempts += 1;
      if (tryScroll() || attempts >= 20) {
        window.clearInterval(intervalId);
      }
    }, 50);

    return () => window.clearInterval(intervalId);
  }, [pathname, hash]);

  return (
    <ResumeModalContext.Provider value={{ openResumePreview: () => setResumePreviewOpen(true) }}>
      <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <Navbar onOpenResumePreview={() => setResumePreviewOpen(true)} />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer onOpenResumePreview={() => setResumePreviewOpen(true)} />
        <BackToTop />
        <ResumeModal isOpen={resumePreviewOpen} onClose={() => setResumePreviewOpen(false)} />
      </div>
    </ResumeModalContext.Provider>
  );
}
