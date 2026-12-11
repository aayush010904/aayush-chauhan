import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Images, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
import { Dialog } from '../ui/Dialog';
import { MagicCard } from '../ui/MagicCard';
import { MaskedText } from '../ui/MaskedText';
import { cn } from '../../lib/utils';

export default function ExperienceSection() {
  const trackRef = useRef(null);
  const railViewportRef = useRef(null);
  const railContentRef = useRef(null);
  const manualLockUntilRef = useRef(0);
  const [maxSlidePx, setMaxSlidePx] = useState(640);
  const prefersReduced = useReducedMotion();

  const roles = [
    {
      id: 'wdb',
      ...profile.experience[1],
      shortTitle: 'Indian Navy WDB',
      mobileTitle: 'Navy WDB',
      tag: 'Defence R&D',
      metrics: [
        { value: '2x faster', label: 'RCS simulation', accent: true },
        { value: 'Days to hours', label: 'Run time' },
        { value: 'PyTorch, CadQuery', label: '3D EM pipeline' },
      ],
    },
    {
      id: 'isg',
      ...profile.experience[0],
      shortTitle: 'ISG 2026 Moscow',
      mobileTitle: 'ISG 2026',
      tag: 'Mars Expedition Sim',
      metrics: [
        { value: 'Team India', label: 'DU delegate', accent: true },
        { value: 'Moscow', label: 'Mars sim site' },
        { value: 'Comms & R&D', label: 'Mission systems' },
      ],
    },
    {
      id: 'vectura',
      ...profile.experience[2],
      shortTitle: 'Vectura Fertin',
      mobileTitle: 'Vectura',
      tag: 'Strategy & Analytics',
      metrics: [
        { value: '15% growth', label: 'Market reach', accent: true },
        { value: '30% higher', label: 'Engagement' },
        { value: 'Field campaign', label: 'Tobacco-Free India' },
      ],
      highlights: [
        'Raised market penetration by 15% across target territories using structured outreach analysis.',
        'Increased customer engagement by 30% by reviewing user feedback and adjusting campaign messaging.',
        'Supported regional rollout work for the "Tobacco-Free India" health campaign.',
      ],
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const isgGallery = profile.experience[0]?.gallery || [];
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + isgGallery.length) % isgGallery.length,
    );
  }, [isgGallery.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % isgGallery.length));
  }, [isgGallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, showNext, showPrev]);

  // Measure exact horizontal slide distance across Mobile, Tablet, and Desktop widths
  useEffect(() => {
    const updateSlide = () => {
      const vp = railViewportRef.current;
      const content = railContentRef.current;
      if (!vp || !content) return;
      const style = window.getComputedStyle(vp);
      const padLeft = parseFloat(style.paddingLeft) || 0;
      const padRight = parseFloat(style.paddingRight) || 0;
      const innerWidth = Math.max(0, vp.clientWidth - padLeft - padRight);
      const overflow = Math.max(0, content.scrollWidth - innerWidth);
      setMaxSlidePx(overflow);
    };
    updateSlide();
    const ro = new ResizeObserver(updateSlide);
    if (railViewportRef.current) ro.observe(railViewportRef.current);
    if (railContentRef.current) ro.observe(railContentRef.current);
    window.addEventListener('resize', updateSlide, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSlide);
    };
  }, []);

  // Unified Scroll-Driven Horizontal Timeline (Desktop + Mobile)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.45,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxSlidePx]);

  // Subtle velocity-driven motion blur when scrolling rapidly
  const scrollVelocity = useVelocity(smoothProgress);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 260, damping: 32 });
  const skewX = useTransform(smoothVelocity, [-1.4, 0, 1.4], [1.2, 0, -1.2]);
  const motionBlur = useTransform(
    smoothVelocity,
    [-1.6, -0.35, 0, 0.35, 1.6],
    ['blur(2px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(2px)'],
  );

  // Sync active timeline milestone node with scroll position on all screen sizes
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (Date.now() < manualLockUntilRef.current) return;
      const idx = v < 0.34 ? 0 : v < 0.7 ? 1 : 2;
      setActiveIdx((prev) => (prev === idx ? prev : idx));
    });
  }, [scrollYProgress]);

  function jumpToRole(idx) {
    manualLockUntilRef.current = Date.now() + 650;
    setActiveIdx(idx);
    const el = trackRef.current;
    if (!el || prefersReduced) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 20) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const targetRatio = idx === 0 ? 0.01 : idx === 1 ? 0.5 : 0.99;
    window.scrollTo({ top: top + scrollable * targetRatio, behavior: 'smooth' });
  }

  function renderEqualHeightCard(role, idx) {
    const gallery = role.gallery || [];
    const isFocused = idx === activeIdx;

    return (
      <MagicCard
        className={cn(
          'h-full transition-shadow duration-300',
          isFocused && 'ring-1 ring-accent/25',
        )}
      >
        <div className="p-4 sm:p-5 lg:p-6 h-full flex flex-col justify-between gap-2.5 sm:gap-3.5">
          {/* Header: Top Meta Row + Full-Width Wrapping Heading */}
          <div className="min-h-0 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                  0{idx + 1}
                </span>
                <Badge variant="accent">{role.tag}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="mono">{role.duration}</Badge>
                <span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs text-inkSubtle">
                  <MapPin size={11} className="text-accent shrink-0" />
                  <span>{role.location}</span>
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl bg-white p-1.5 grid place-items-center shrink-0 shadow-sm overflow-hidden mt-0.5">
                <img
                  src={role.logo}
                  alt={role.company}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] sm:text-lg xl:text-[19px] font-bold tracking-tight text-ink leading-[1.24] break-words">
                  {role.company}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-inkMuted">
                  {role.role.trim()}
                </p>
              </div>
            </div>

            {/* Uniform 3-Column Metrics Bar */}
            <div className="mt-3 sm:mt-3.5 grid grid-cols-3 gap-1.5 sm:gap-2">
              {role.metrics.map((m) => (
                <div key={m.label} className="rounded-xl bg-surfaceMuted/65 p-2 sm:p-2.5 lg:p-3">
                  <p
                    className={cn(
                      'font-mono text-xs sm:text-[13px] xl:text-sm font-semibold tabular-nums leading-snug',
                      m.accent ? 'text-accent' : 'text-ink',
                    )}
                  >
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-inkMuted leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Highlights List */}
            <ul className="mt-3 sm:mt-3.5 space-y-1.5 sm:space-y-2">
              {(role.highlights || [role.impact]).slice(0, gallery.length ? 2 : 3).map((bullet, bIdx) => (
                <li
                  key={bullet}
                  className={cn(
                    'border-l-2 border-accent/45 pl-2.5 sm:pl-3 text-xs sm:text-[13px] lg:text-sm text-inkMuted leading-relaxed line-clamp-2',
                    bIdx === 2 && 'hidden sm:block',
                  )}
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Anchor: Modern Framed ISG Photo Strip OR Impact Summary */}
          {gallery.length > 0 ? (
            <div className="pt-2.5 sm:pt-3 border-t border-line shrink-0">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-inkSubtle">
                  <Images size={13} className="text-accent" />
                  <span>Mission photos</span>
                </span>
                <button
                  type="button"
                  onClick={() => openLightbox(0)}
                  className="font-mono text-xs font-medium text-accent hover:underline cursor-pointer"
                >
                  Open gallery ({gallery.length})
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {gallery.map((photo, pIdx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => openLightbox(pIdx)}
                    aria-label={`View mission photo ${pIdx + 1}: ${photo.alt}`}
                    className="group/img relative h-[76px] sm:h-[88px] lg:h-[92px] overflow-hidden rounded-xl bg-surfaceMuted ring-1 ring-line hover:ring-accent/50 transition-[box-shadow,opacity] duration-200 cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-opacity duration-200 group-hover/img:opacity-90"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 group-hover/img:opacity-95 transition-opacity" />
                    <span className="pointer-events-none absolute left-2 bottom-1.5 font-mono text-[11px] font-medium text-white/90 tabular-nums">
                      0{pIdx + 1}
                    </span>
                    <span className="pointer-events-none absolute right-2 bottom-1.5 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-black/55 text-white grid place-items-center opacity-85 group-hover/img:opacity-100 transition-opacity">
                      <Expand size={10} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="pt-2.5 sm:pt-3 border-t border-line shrink-0">
              <p className="text-xs text-inkSubtle line-clamp-2 leading-relaxed">{role.impact}</p>
            </div>
          )}
        </div>
      </MagicCard>
    );
  }

  return (
    <section
      id="experience"
      ref={trackRef}
      className={prefersReduced ? 'relative py-12' : 'relative h-[320svh] lg:h-[380svh]'}
    >
      {/* Unified Sticky Scroll-Driven Horizontal Timeline (Mobile, Tablet, and Laptop) */}
      <div className="sticky top-0 h-[100svh] flex flex-col pt-[100px] pb-4 md:pt-[86px] md:pb-6 lg:pt-[86px] lg:pb-6 overflow-hidden">
        <h2 className="sr-only md:hidden">Experience</h2>
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 shrink-0">
          {/* Header: Dynamic navbar title on phones, full editorial heading on md+ */}
          <div className="flex items-end justify-between gap-4 mb-2.5 lg:mb-3.5">
            <div>
              <MaskedText
                as="h2"
                lines={['Experience']}
                className="hidden md:block type-heading font-extrabold text-ink"
              />
              <p className="md:mt-1 text-xs sm:text-sm lg:text-[15px] text-inkMuted">
                Scroll to move along the timeline, or jump to a role below.
              </p>
            </div>

            <span className="font-mono text-xs text-inkSubtle tabular-nums shrink-0">
              0{activeIdx + 1} / 0{roles.length}
            </span>
          </div>

          {/* Interactive Horizontal Timeline Track */}
          <div className="relative mb-3.5 lg:mb-4">
            <div className="h-[2px] w-full rounded-full bg-line overflow-hidden">
              <motion.div
                style={prefersReduced ? { scaleX: 1 } : { scaleX: smoothProgress }}
                className="h-full w-full origin-left bg-accent"
              />
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:gap-4">
              {roles.map((role, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => jumpToRole(idx)}
                    className={cn(
                      'text-left rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 transition-colors duration-200 cursor-pointer flex items-center justify-between gap-1.5 sm:gap-2',
                      isActive
                        ? 'liquid-glass-pill text-ink ring-1 ring-accent/25'
                        : 'text-inkMuted hover:text-ink hover:bg-surfaceMuted/50',
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold tabular-nums shrink-0',
                          isActive ? 'text-accent' : 'text-inkSubtle',
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold truncate sm:hidden">
                        {role.mobileTitle}
                      </span>
                      <span className="hidden sm:inline text-xs font-semibold truncate">
                        {role.shortTitle}
                      </span>
                    </span>
                    <span className="hidden md:inline font-mono text-xs text-inkSubtle tabular-nums shrink-0">
                      {role.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Adaptive-Height Horizontal Gliding Equal-Height Cards Track */}
        <div className="flex-1 min-h-0 flex items-center w-full overflow-visible">
          <div
            ref={railViewportRef}
            className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 h-full max-h-[540px] lg:max-h-[510px] flex items-center"
          >
            <motion.div
              ref={railContentRef}
              style={
                prefersReduced
                  ? undefined
                  : { x: trackX, skewX, filter: motionBlur, willChange: 'transform, filter' }
              }
              className="flex items-stretch gap-4 lg:gap-6 w-max h-full"
            >
              {roles.map((role, idx) => (
                <div
                  key={role.id}
                  className="w-[calc(100vw-2rem)] max-w-[400px] sm:max-w-none sm:w-[500px] lg:w-[620px] xl:w-[680px] h-full shrink-0"
                >
                  {renderEqualHeightCard(role, idx)}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modern Gallery Lightbox Viewer for ISG Photos */}
      <Dialog
        open={lightboxIndex !== null}
        onClose={closeLightbox}
        title="International Space Games 2026 Gallery"
        className="max-w-4xl bg-[#0B0D13] dark:bg-[#0B0D13] text-white ring-white/15"
        backdropClassName="bg-black/75 backdrop-blur-2xl"
        closeButtonClassName="bg-black/60 text-white ring-white/20 hover:bg-black/85"
      >
        {lightboxIndex !== null && isgGallery[lightboxIndex] && (
          <div className="flex flex-col max-h-[90svh] bg-[#0B0D13] text-white">
            {/* Top Gallery Header */}
            <div className="px-5 py-3.5 pr-14 flex items-center justify-between gap-3 border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-xs text-blue-400">ISG 2026, Moscow</p>
                <p className="text-sm font-semibold text-white truncate">
                  {isgGallery[lightboxIndex].alt}
                </p>
              </div>
              <span className="font-mono text-xs text-white/70 tabular-nums shrink-0">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(isgGallery.length).padStart(2, '0')}
              </span>
            </div>

            {/* Ambient Blurred Stage + Sharp Center Photo */}
            <div className="relative flex-1 min-h-[260px] sm:min-h-[420px] max-h-[62svh] flex items-center justify-center overflow-hidden bg-black">
              <img
                src={isgGallery[lightboxIndex].src}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-110 blur-3xl opacity-35"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={isgGallery[lightboxIndex].src}
                  src={isgGallery[lightboxIndex].src}
                  alt={isgGallery[lightboxIndex].alt}
                  initial={prefersReduced ? false : { opacity: 0, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 max-h-[60svh] max-w-full w-auto object-contain p-3 sm:p-5"
                />
              </AnimatePresence>

              {isgGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/60 text-white ring-1 ring-white/20 hover:bg-black/85 grid place-items-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/60 text-white ring-1 ring-white/20 hover:bg-black/85 grid place-items-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Filmstrip Selector */}
            <div className="px-5 py-3.5 border-t border-white/10 bg-white/[0.03] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                {isgGallery.map((photo, idx) => {
                  const active = idx === lightboxIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Select photo ${idx + 1}`}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'relative h-12 w-20 rounded-lg overflow-hidden shrink-0 transition-opacity cursor-pointer',
                        active
                          ? 'ring-2 ring-blue-500 opacity-100'
                          : 'ring-1 ring-white/15 opacity-55 hover:opacity-90',
                      )}
                    >
                      <img src={photo.src} alt="" className="h-full w-full object-cover" />
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline font-mono text-xs text-white/55">
                Use arrow keys or Esc to close
              </span>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
