import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';

const NAV_LINKS = [
  { id: 'about', label: 'Skills', title: 'Skills and background' },
  { id: 'work', label: 'Work', title: 'Projects and research' },
  { id: 'experience', label: 'Experience', title: 'Experience' },
  { id: 'contact', label: 'Contact', title: 'Get in touch' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isDetailPage =
    location.pathname.startsWith('/projects/') || location.pathname.startsWith('/research/');

  const activeNavItem = !isDetailPage ? NAV_LINKS.find((item) => item.id === activeId) : null;
  const headerTitle = activeNavItem ? activeNavItem.title : 'Aayush Chauhan';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isDetailPage) {
      setActiveId('work');
      return;
    }

    const sectionIds = NAV_LINKS.map((l) => l.id);

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const firstSection = document.getElementById(sectionIds[0]);
      if (firstSection && firstSection.getBoundingClientRect().top > 180) {
        setActiveId('');
        return;
      }

      if (viewportBottom >= docHeight - 60) {
        setActiveId('contact');
        return;
      }

      const threshold = 180;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [isDetailPage, location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  function handleNavClick(e, sectionId) {
    e.preventDefault();
    setMobileOpen(false);
    if (isDetailPage) {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${sectionId}`);
    }
  }

  function handleLogoClick(e) {
    if (!isDetailPage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={cn(
          'pointer-events-auto mx-auto max-w-6xl rounded-2xl nav-glass px-3.5 sm:px-5 h-14 flex items-center justify-between transition-shadow duration-300',
          scrolled && 'shadow-md',
        )}
      >
        {/* Brand Monogram + Static Name on Desktop / Dynamic Section Title on Mobile */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="inline-flex items-center gap-2.5 group rounded-lg pr-1 min-w-0"
        >
          <span className="h-8 w-8 rounded-lg bg-btnPrimary text-btnPrimaryFg font-mono text-xs font-semibold tracking-tight grid place-items-center shrink-0 transition-opacity duration-200 group-hover:opacity-90">
            AC
          </span>
          {/* Mobile (<md): Dynamic Section Heading */}
          <span className="md:hidden relative h-6 flex items-center overflow-hidden min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={headerTitle}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-bold tracking-tight text-ink truncate max-w-[185px]"
              >
                {headerTitle}
              </motion.span>
            </AnimatePresence>
          </span>
          {/* Laptop & Widescreen (md+): Standard Name */}
          <span className="hidden md:inline text-sm font-semibold tracking-tight text-ink">
            Aayush Chauhan
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-200',
                  isActive ? 'text-ink' : 'text-inkMuted hover:text-ink hover:bg-surfaceMuted/70',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg liquid-glass-pill"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right Actions: Theme Toggle + Resume CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 rounded-lg border border-line bg-surface/80 text-inkMuted hover:text-ink hover:border-lineStrong hover:bg-surfaceMuted grid place-items-center transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={profile.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-btnPrimary text-btnPrimaryFg hover:opacity-90 text-xs font-semibold transition-opacity"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden h-9 w-9 rounded-lg border border-line bg-surface/80 text-ink grid place-items-center hover:bg-surfaceMuted transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden mx-auto max-w-6xl mt-2 rounded-2xl nav-glass p-3 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      'px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-surfaceMuted text-ink border border-line'
                        : 'text-inkMuted hover:text-ink hover:bg-surfaceMuted/60',
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-2 mt-1 border-t border-line">
                <a
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-btnPrimary text-btnPrimaryFg text-sm font-semibold"
                >
                  <span>View Resume (PDF)</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
