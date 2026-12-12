import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { cn } from '../../lib/utils';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', filter: 'all', detailTo: '/#work' },
  { id: 'about', label: 'About', detailTo: '/about' },
  { id: 'experience', label: 'Experience', detailTo: '/experience' },
  { id: 'contact', label: 'Contact', detailTo: '/contact' },
];

const OBSERVED_SECTIONS = ['hero', 'work', 'about', 'experience', 'contact'];

function PixelGhostSpark({ className }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="2" width="6" height="1" fill="currentColor" />
      <rect x="3" y="3" width="1" height="1" fill="currentColor" />
      <rect x="10" y="3" width="1" height="1" fill="currentColor" />
      <rect x="2" y="4" width="1" height="9" fill="currentColor" />
      <rect x="11" y="4" width="1" height="9" fill="currentColor" />
      <rect x="5" y="6" width="1" height="2" fill="currentColor" />
      <rect x="8" y="6" width="1" height="2" fill="currentColor" />
      <rect x="3" y="13" width="1" height="1" fill="currentColor" />
      <rect x="5" y="12" width="1" height="1" fill="currentColor" />
      <rect x="6" y="13" width="2" height="1" fill="currentColor" />
      <rect x="8" y="12" width="1" height="1" fill="currentColor" />
      <rect x="10" y="13" width="1" height="1" fill="currentColor" />
      <rect x="13" y="2" width="1" height="1" fill="#FF703A" />
      <rect x="12" y="3" width="3" height="1" fill="#FF703A" />
      <rect x="13" y="4" width="1" height="1" fill="#FF703A" />
    </svg>
  );
}

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOverNight, setIsOverNight] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const intersectingDarkRef = useRef(new Set());

  const isDetailPage =
    location.pathname.startsWith('/projects/') || location.pathname.startsWith('/research/');

  // Adaptive dark-glass mode over #070B1C night sections via IntersectionObserver
  useEffect(() => {
    intersectingDarkRef.current.clear();
    setIsOverNight(false);

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const darkElements = Array.from(document.querySelectorAll('[data-nav-theme="dark"]'));
    if (darkElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingDarkRef.current.add(entry.target);
          } else {
            intersectingDarkRef.current.delete(entry.target);
          }
        }
        setIsOverNight(intersectingDarkRef.current.size > 0);
      },
      {
        rootMargin: '-28px 0px -88% 0px',
        threshold: 0,
      },
    );

    darkElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      intersectingDarkRef.current.clear();
    };
  }, [location.pathname]);

  // Dynamic scroll-spy highlighting current visible section
  useEffect(() => {
    if (isDetailPage) {
      setActiveSection('work');
      return undefined;
    }

    if (typeof window === 'undefined') return undefined;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const anchorY = Math.min(window.innerHeight * 0.36, 260);
      let currentId = OBSERVED_SECTIONS[0];

      // Check bottom-of-page first so Contact highlights cleanly
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isDetailPage, location.pathname]);

  // Close mobile menu on route/hash navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Escape closes mobile dropdown
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  function getScrollBehavior() {
    if (typeof window === 'undefined') return 'auto';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  function handleNavClick(e, item) {
    e.preventDefault();
    setMobileOpen(false);

    if (isDetailPage) {
      navigate(item.detailTo);
      return;
    }

    if (item.filter) {
      window.dispatchEvent(new CustomEvent('portfolio:work-filter', { detail: item.filter }));
    }

    const scrollTargetId = item.targetId || item.id;
    const el = document.getElementById(scrollTargetId);
    if (el) {
      setActiveSection(scrollTargetId);
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      window.history.replaceState(null, '', `/#${scrollTargetId}`);
    }
  }

  function handleLogoClick(e) {
    setMobileOpen(false);
    if (!isDetailPage) {
      e.preventDefault();
      setActiveSection('hero');
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      window.history.replaceState(null, '', '/');
    }
  }

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={cn(
          'pointer-events-auto mx-auto max-w-3xl rounded-full h-12 px-3 sm:px-4 flex items-center justify-between backdrop-blur-xl transition-colors duration-300',
          isOverNight
            ? 'bg-[#0B1024]/70 text-[#FBFBF9] shadow-[0_12px_32px_rgba(7,11,28,0.45)]'
            : 'bg-white/75 text-[#1D1D1F] shadow-[0_8px_28px_rgba(29,29,31,0.08)]',
        )}
      >
        <Link
          to="/"
          onClick={handleLogoClick}
          className="inline-flex items-center gap-2 rounded-full px-1.5 py-1 transition-opacity hover:opacity-80 shrink-0"
        >
          <PixelGhostSpark className="shrink-0" />
          <span className="text-xs sm:text-sm font-medium tracking-tight whitespace-nowrap">
            Aayush Chauhan
          </span>
        </Link>

        {/* Center (md+): Work, About, Experience, Contact (matches page order) */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.detailTo}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200',
                  isActive
                    ? isOverNight
                      ? 'bg-white/15 text-[#FBFBF9]'
                      : 'bg-[#1D1D1F] text-[#FBFBF9]'
                    : isOverNight
                      ? 'text-[#FBFBF9]/75 hover:text-[#FBFBF9] hover:bg-white/10'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#1D1D1F]/5',
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right: Resume pill + mobile hamburger */}
        <div className="flex items-center gap-1.5">
          <a
            href={profile.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-1 rounded-full h-8 px-3.5 text-xs font-medium transition-colors shrink-0',
              isOverNight
                ? 'bg-[#FBFBF9] text-[#1D1D1F] hover:bg-white'
                : 'bg-[#FF703A] text-white hover:bg-[#E85D2A]',
            )}
          >
            <span>Resume</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className={cn(
              'md:hidden h-10 w-10 rounded-full grid place-items-center transition-colors cursor-pointer shrink-0',
              isOverNight
                ? 'text-[#FBFBF9] hover:bg-white/10'
                : 'text-[#1D1D1F] hover:bg-[#1D1D1F]/5',
            )}
          >
            {mobileOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={cn(
            'pointer-events-auto md:hidden mx-auto max-w-3xl mt-2 rounded-3xl p-2.5 backdrop-blur-xl transition-colors',
            isOverNight
              ? 'bg-[#0B1024]/85 text-[#FBFBF9] shadow-[0_14px_34px_rgba(7,11,28,0.55)]'
              : 'bg-white/85 text-[#1D1D1F] shadow-[0_12px_30px_rgba(29,29,31,0.12)]',
          )}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.detailTo}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'rounded-full px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? isOverNight
                        ? 'bg-white/15 text-[#FBFBF9]'
                        : 'bg-[#1D1D1F] text-[#FBFBF9]'
                      : isOverNight
                        ? 'text-[#FBFBF9]/85 hover:text-[#FBFBF9] hover:bg-white/10'
                        : 'text-[#1D1D1F]/80 hover:text-[#1D1D1F] hover:bg-[#1D1D1F]/5',
                  )}
                >
                  {item.label}
                </a>
              );
            })}
            <div
              className={cn(
                'mt-1 pt-2 border-t',
                isOverNight ? 'border-white/15' : 'border-[#E4E4E2]',
              )}
            >
              <a
                href={profile.contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'w-full inline-flex items-center justify-center gap-1.5 h-10 rounded-full text-sm font-medium transition-colors',
                  isOverNight
                    ? 'bg-[#FBFBF9] text-[#1D1D1F]'
                    : 'bg-[#FF703A] text-white',
                )}
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
