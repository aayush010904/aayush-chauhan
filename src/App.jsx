import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import AppShell from './components/layout/AppShell';
import PageWrapper from './components/animation/PageWrapper';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResearchDetailPage from './pages/ResearchDetailPage';

function AnimatedRoutes() {
  const location = useLocation();
  const routeKey =
    location.pathname.startsWith('/projects/') || location.pathname.startsWith('/research/')
      ? location.pathname
      : 'home-shell';

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={routeKey}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<HomePage />} />
          <Route path="/projects" element={<HomePage />} />
          <Route path="/experience" element={<HomePage />} />
          <Route path="/research" element={<HomePage />} />
          <Route path="/contact" element={<HomePage />} />
          <Route path="/other-side" element={<HomePage />} />
          <Route
            path="/projects/:slug"
            element={
              <PageWrapper>
                <ProjectDetailPage />
              </PageWrapper>
            }
          />
          <Route
            path="/research/:slug"
            element={
              <PageWrapper>
                <ResearchDetailPage />
              </PageWrapper>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <AppShell>
          <AnimatedRoutes />
        </AppShell>
      </MotionConfig>
    </ThemeProvider>
  );
}
