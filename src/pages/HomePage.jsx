import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import WorkSection from '../components/sections/WorkSection';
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

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    const targetId = hashId || ROUTE_TO_SECTION[location.pathname];
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <div className="relative">
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
