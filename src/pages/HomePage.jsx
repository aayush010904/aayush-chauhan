import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMusicModal } from '../context/MusicContext';
import HeroSection from '../components/sections/HeroSection';
import WorkSection from '../components/sections/WorkSection';
import AboutSection from '../components/sections/AboutSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ContactSection from '../components/sections/ContactSection';

const ROUTE_TO_SECTION = {
  '/about': 'about',
  '/skills': 'about',
  '/projects': 'work',
  '/research': 'work',
  '/experience': 'experience',
  '/contact': 'contact',
};

export default function HomePage() {
  const location = useLocation();
  const { openMusicDrawer } = useMusicModal();

  useEffect(() => {
    if (location.pathname === '/other-side') {
      const timer = window.setTimeout(() => {
        openMusicDrawer();
      }, 60);
      return () => window.clearTimeout(timer);
    }

    const hashId = location.hash ? location.hash.replace('#', '') : '';
    const targetId = hashId || ROUTE_TO_SECTION[location.pathname];
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash, openMusicDrawer]);

  return (
    <div className="relative">
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
