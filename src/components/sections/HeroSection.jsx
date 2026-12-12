import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { useMusicModal } from '../../context/MusicContext';
import Reveal from '../ui/Reveal';
import { cn } from '../../lib/utils';

const LAB_HOTSPOTS = [
  {
    id: 'wdb',
    left: '17%',
    top: '70%',
    label: 'Indian Navy WDB',
    headline: 'PyTorch and CadQuery radar cross section prediction',
    actionLabel: 'See Navy internship',
    targetId: 'experience',
    tooltipPosClass: 'left-0 top-full mt-3',
  },
  {
    id: 'ml',
    left: '41%',
    top: '43%',
    label: 'PyTorch ML Lab',
    headline: 'BetrayalNet deception model and HaritaX leaf classifier',
    actionLabel: 'See selected work',
    targetId: 'work',
    tooltipPosClass: 'left-1/2 -translate-x-[68%] bottom-full mb-3',
  },
  {
    id: 'isg',
    left: '64%',
    top: '33%',
    label: 'ISG 2026 Moscow',
    headline: 'Team India Mars habitat simulation and mission comms',
    actionLabel: 'See ISG mission',
    targetId: 'experience',
    tooltipPosClass: 'left-1/2 -translate-x-[32%] bottom-full mb-3',
  },
  {
    id: 'music',
    left: '82%',
    top: '63%',
    label: 'Off-hours Music',
    headline: 'Original singles, EP, and late-night synth sketches',
    actionLabel: 'Open music drawer',
    isMusic: true,
    tooltipPosClass: 'right-0 top-full mt-3',
  },
];

export default function HeroSection() {
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [tappedHotspot, setTappedHotspot] = useState(null);
  const [allActive, setAllActive] = useState(false);
  const { openMusicDrawer } = useMusicModal();

  useEffect(() => {
    if (!allActive && !tappedHotspot && !hoveredHotspot) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) {
        setAllActive(false);
        setTappedHotspot(null);
        setHoveredHotspot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [allActive, tappedHotspot, hoveredHotspot]);

  function getScrollBehavior() {
    if (typeof window === 'undefined') return 'auto';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  }

  function handleExploreLab() {
    setAllActive((prev) => {
      const next = !prev;
      if (next) {
        setTappedHotspot(null);
      }
      return next;
    });
    const labEl = document.getElementById('hero-lab');
    if (labEl) {
      const rect = labEl.getBoundingClientRect();
      const isComfortablyInView = rect.top >= 48 && rect.bottom <= window.innerHeight - 80;
      if (!isComfortablyInView) {
        labEl.scrollIntoView({ behavior: getScrollBehavior(), block: 'center' });
      }
    }
  }

  function handleHotspotAction(spot) {
    if (spot.isMusic) {
      openMusicDrawer();
      return;
    }
    if (spot.targetId) {
      scrollToId(spot.targetId);
    }
  }

  const mobileVisibleSpots = allActive
    ? LAB_HOTSPOTS
    : tappedHotspot
      ? LAB_HOTSPOTS.filter((spot) => spot.id === tappedHotspot)
      : [];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-x-clip pt-16 pb-6 sm:pt-20 sm:pb-6 px-4 sm:px-6 bg-gradient-to-b from-[#F6E7E0] via-[#FBFBF9] to-[#FBFBF9]"
    >
      {/* Subtle morning sky & dawn atmospheric glow (pure gradient, zero blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_82%_18%,rgba(228,238,242,0.85),transparent_70%),radial-gradient(ellipse_55%_45%_at_18%_22%,rgba(246,231,224,0.9),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <Reveal immediate>
          <h1 className="mx-auto max-w-3xl font-serif text-[2.15rem] sm:text-5xl lg:text-[3.75rem] leading-[1.03] tracking-[-0.025em] text-[#1D1D1F]">
            I love making{' '}
            <em className="italic font-normal text-[#8E8A86]">machines</em>
            <br />
            do the job for me.
          </h1>
        </Reveal>

        <Reveal immediate delay={70}>
          <p className="mx-auto mt-2.5 max-w-xl text-xs sm:text-sm leading-relaxed text-[#6E6E73]">
            <span className="font-medium text-[#1D1D1F]">{profile.name}</span>, B.Tech ECE (AI/ML)
            at the University of Delhi. Previously an intern at the Indian Navy Warship Design
            Bureau and part of Team India at ISG 2026 in Moscow.
          </p>
        </Reveal>

        <Reveal immediate delay={120}>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={handleExploreLab}
              aria-pressed={allActive}
              className={cn(
                'inline-flex items-center justify-center rounded-full h-9 sm:h-10 px-4 sm:px-5 text-xs sm:text-sm font-medium transition-colors cursor-pointer shadow-sm active:scale-[0.98]',
                allActive
                  ? 'bg-[#FF703A] text-white hover:bg-[#E85D2A]'
                  : 'bg-[#1D1D1F] text-[#FBFBF9] hover:bg-[#323236]',
              )}
            >
              {allActive ? 'Hide lab notes' : 'Explore the lab'}
            </button>

            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1D1D1F]/15 bg-white/80 text-[#1D1D1F] h-9 sm:h-10 px-4 sm:px-5 text-xs sm:text-sm font-medium hover:bg-white hover:border-[#1D1D1F]/35 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span>Contact me</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Interactive Hand-Drawn Lab Desk */}
        <Reveal immediate delay={180} className="mt-4 sm:mt-6">
          <div
            id="hero-lab"
            className="relative mx-auto w-full max-w-3xl lg:max-w-[780px] h-[34svh] sm:h-[42svh] max-h-[390px] min-h-[210px]"
          >
            {/* Masked & rounded image layer (isolated from tooltips) */}
            <div className="h-full w-full overflow-hidden rounded-3xl">
              <img
                src="/img/scenes/hero-lab.jpg"
                alt="Hand-drawn illustration of an engineering desk with an oscilloscope and PCB rig, dual monitors with training curves, a Mars mission postcard, and a music corner with headphones and synth"
                width={1440}
                height={720}
                className="h-full w-full object-cover scene-feather select-none"
              />
            </div>

            {/* Unmasked sibling overlay for hover/focus hotspots & sm+ floating callouts */}
            <div className="absolute inset-0 overflow-visible">
              {LAB_HOTSPOTS.map((spot) => {
                const isOpen = allActive || hoveredHotspot === spot.id || tappedHotspot === spot.id;
                return (
                  <div
                    key={spot.id}
                    style={{ left: spot.left, top: spot.top }}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setHoveredHotspot(spot.id);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') {
                        setHoveredHotspot((prev) => (prev === spot.id ? null : prev));
                      }
                    }}
                    className={cn('absolute', isOpen ? 'z-30' : 'z-20')}
                  >
                    <button
                      type="button"
                      onFocus={() => setHoveredHotspot(spot.id)}
                      onBlur={() =>
                        setHoveredHotspot((prev) => (prev === spot.id ? null : prev))
                      }
                      onClick={() =>
                        setTappedHotspot((prev) => (prev === spot.id ? null : spot.id))
                      }
                      aria-label={`${spot.label}: ${spot.headline}`}
                      aria-expanded={isOpen}
                      className="h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full grid place-items-center cursor-pointer group focus-visible:ring-2 focus-visible:ring-[#FF703A] focus-visible:ring-offset-2 touch-manipulation"
                    >
                      <span
                        className={cn(
                          'h-3.5 w-3.5 rounded-full bg-[#FF703A] border-2 border-[#FBFBF9] transition-transform duration-200 will-change-transform',
                          isOpen
                            ? 'scale-[1.18] shadow-[0_0_0_7px_rgba(255,112,58,0.42)]'
                            : 'shadow-[0_0_0_5px_rgba(255,112,58,0.28)] group-hover:scale-110 group-hover:shadow-[0_0_0_7px_rgba(255,112,58,0.38)]',
                        )}
                      />
                    </button>

                    {/* Desktop/Tablet (sm+) floating callout card on hover or Explore all */}
                    <div
                      role="status"
                      aria-hidden={!isOpen}
                      className={cn(
                        'hidden sm:block absolute w-60 rounded-2xl bg-[#0B1024]/95 backdrop-blur-md border border-white/15 p-3.5 text-left text-[#FBFBF9] shadow-[0_14px_34px_rgba(7,11,28,0.38)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform]',
                        isOpen
                          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                          : 'opacity-0 translate-y-1.5 scale-[0.97] pointer-events-none',
                        spot.tooltipPosClass,
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-[#FF703A]">
                          {spot.label}
                        </span>
                        {(tappedHotspot === spot.id || allActive) && (
                          <button
                            type="button"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => {
                              setTappedHotspot(null);
                              if (allActive) setAllActive(false);
                            }}
                            aria-label="Close hotspot details"
                            className="h-5 w-5 -mr-1 -mt-0.5 rounded-full grid place-items-center text-[#B8AFC4] hover:text-[#FBFBF9] hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            <X size={12} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-[13px] font-medium leading-snug text-[#FBFBF9]">
                        {spot.headline}
                      </p>
                      <button
                        type="button"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => handleHotspotAction(spot)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#FF703A] hover:text-[#FF8D62] transition-colors cursor-pointer"
                      >
                        <span>{spot.actionLabel}</span>
                        <ArrowRight size={11} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile (< 640px) dedicated smooth callout slot */}
          <div className="sm:hidden mx-auto w-full max-w-4xl mt-3">
            <div
              className={cn(
                'accordion-grid',
                mobileVisibleSpots.length > 0 && 'accordion-open',
              )}
            >
              <div className="accordion-inner">
                <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-3 pb-1 no-scrollbar">
                  {mobileVisibleSpots.map((spot) => (
                    <div
                      key={spot.id}
                      role="status"
                      className={cn(
                        'rounded-2xl bg-[#0B1024]/95 border border-white/15 p-3.5 text-left text-[#FBFBF9] shadow-[0_12px_28px_rgba(7,11,28,0.28)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                        mobileVisibleSpots.length > 1
                          ? 'w-[78vw] max-w-[280px] shrink-0 snap-start'
                          : 'w-full',
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-[#FF703A]">
                          {spot.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setTappedHotspot(null);
                            setAllActive(false);
                          }}
                          aria-label="Close hotspot details"
                          className="h-7 w-7 -mr-1.5 -mt-1.5 rounded-full grid place-items-center text-[#B8AFC4] hover:text-[#FBFBF9] hover:bg-white/10 transition-colors cursor-pointer touch-manipulation"
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs font-medium leading-snug text-[#FBFBF9]">
                        {spot.headline}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleHotspotAction(spot)}
                        className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-[#FF703A] hover:bg-white/15 transition-colors cursor-pointer touch-manipulation"
                      >
                        <span>{spot.actionLabel}</span>
                        <ArrowRight size={11} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p
              className={cn(
                'font-mono text-[11px] text-[#6E6E73] transition-opacity duration-200',
                mobileVisibleSpots.length > 0 ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100',
              )}
            >
              Tap a marker on the desk, or press Explore the lab
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
