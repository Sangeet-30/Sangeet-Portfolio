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
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
