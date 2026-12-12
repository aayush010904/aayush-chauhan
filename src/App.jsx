import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MusicProvider } from './context/MusicContext';
import AppShell from './components/layout/AppShell';
import PageWrapper from './components/animation/PageWrapper';
import ScrollToTop from './components/ScrollToTop';
import MusicDrawer from './components/shared/MusicDrawer';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResearchDetailPage from './pages/ResearchDetailPage';

function AppRoutes() {
  const location = useLocation();
  const routeKey =
    location.pathname.startsWith('/projects/') || location.pathname.startsWith('/research/')
      ? location.pathname
      : 'home-shell';

  return (
    <>
      <ScrollToTop />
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
    </>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <AppShell>
        <AppRoutes />
      </AppShell>
      <MusicDrawer />
    </MusicProvider>
  );
}
