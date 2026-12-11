import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    if (pathname.startsWith('/projects/') || pathname.startsWith('/research/')) {
      document.body.style.overflow = '';
      window.scrollTo({ top: 0, behavior: 'instant' });
      const raf = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [pathname, hash]);

  return null;
}
