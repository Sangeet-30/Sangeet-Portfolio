import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './providers/ThemeProvider';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Experience = lazy(() => import('./pages/Experience'));
const Certifications = lazy(() => import('./pages/Certifications'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const FitTrackCaseStudy = lazy(() => import('./pages/projects/FitTrackCaseStudy'));
const CrewWeaveCaseStudy = lazy(() => import('./pages/projects/CrewWeaveCaseStudy'));
const AirbnbCaseStudy = lazy(() => import('./pages/projects/AirbnbCaseStudy'));
const TodoFlowCaseStudy = lazy(() => import('./pages/projects/TodoFlowCaseStudy'));

function PageFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 text-center text-sm text-[var(--text-secondary)]">
      Loading page...
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/fittrack-pro" element={<FitTrackCaseStudy />} />
          <Route path="projects/crewweave" element={<CrewWeaveCaseStudy />} />
          <Route path="projects/airbnb-backend-v5" element={<AirbnbCaseStudy />} />
          <Route path="projects/todoflow" element={<TodoFlowCaseStudy />} />
          <Route path="experience" element={<Experience />} />
          <Route path="certifications" element={<Certifications />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
