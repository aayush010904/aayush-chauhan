import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  FastForward,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { AppleReveal } from '../ui/AppleReveal';
import { MaskedText } from '../ui/MaskedText';
import { cn } from '../../lib/utils';

const NeuralSiliconDie = lazy(() => import('../three/NeuralSiliconDie'));

const STORY_CHAPTERS = [
  {
    id: 'origin',
    code: '01 / Origin',
    headline: 'I grew up taking electronics apart to see how computers actually work.',
    detail: 'B.Tech ECE with a Minor in AI/ML at University of Delhi (8.10 CGPA)',
    range: [0.16, 0.23, 0.35, 0.42],
    scrollTarget: 0.28,
    label: 'Origin',
    mobileLabel: 'Origin',
  },
  {
    id: 'navy',
    code: '02 / Defence R&D',
    headline: 'At the Indian Navy Warship Design Bureau, simulation runs dropped from days to hours.',
    detail: 'Python and CadQuery 3D pipelines paired with PyTorch RCS models (2x faster runs)',
    range: [0.42, 0.49, 0.60, 0.66],
    scrollTarget: 0.54,
    label: 'Indian Navy',
    mobileLabel: 'Navy',
  },
  {
    id: 'mars',
    code: '03 / Moscow',
    headline: 'Next, I joined Team India in Moscow for a simulated Mars expedition.',
    detail: 'International Space Games 2026: mission comms, hardware tests, and IEEE ML research',
    range: [0.66, 0.72, 0.81, 0.86],
    scrollTarget: 0.76,
    label: 'ISG Moscow',
    mobileLabel: 'ISG',
  },
  {
    id: 'portal',
    code: '04 / Workspace',
    headline: 'Here is the stack, code, and research behind those projects.',
    detail: 'Skills, projects, published papers, and field experience',
    range: [0.85, 0.89, 0.96, 1.0],
    scrollTarget: 0.92,
    label: 'Enter',
    mobileLabel: 'Enter',
  },
];

function StoryBeatOverlay({ chapter, scrollYProgress }) {
  const [r0, r1, r2, r3] = chapter.range;
  const opacity = useTransform(scrollYProgress, [r0, r1, r2, r3], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [r0, r1, r2, r3], [22, 0, 0, -18]);
  const filter = useTransform(
    scrollYProgress,
    [r0, r1, r2, r3],
    ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(8px)'],
  );

  return (
    <motion.div
      style={{ opacity, y, filter }}
      className="pointer-events-none absolute inset-x-0 bottom-[66px] lg:bottom-[68px] z-40 flex justify-center px-4 sm:px-5"
    >
      <div className="w-full max-w-2xl rounded-2xl sm:rounded-3xl liquid-glass-pill bg-surface/88 dark:bg-surface/88 px-4 py-3.5 sm:px-8 sm:py-5 text-center">
        <span className="font-mono text-xs font-semibold text-accent">{chapter.code}</span>
        <p className="mt-1 sm:mt-1.5 text-base sm:text-xl lg:text-[22px] font-bold tracking-tight text-ink leading-snug">
          {chapter.headline}
        </p>
        <p className="mt-1 sm:mt-1.5 font-mono text-xs text-inkMuted leading-relaxed">
          {chapter.detail}
        </p>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  const trackRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [storyStage, setStoryStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const enableScrollStory = !prefersReduced;

  useEffect(() => {
    if (!enableScrollStory) {
      setStoryStage(0);
      return;
    }
    return scrollYProgress.on('change', (v) => {
      if (v < 0.15) setStoryStage(0);
      else if (v < 0.42) setStoryStage(1);
      else if (v < 0.66) setStoryStage(2);
      else if (v < 0.85) setStoryStage(3);
      else setStoryStage(4);
    });
  }, [enableScrollStory, scrollYProgress]);

  // Arrival headline & CTAs part gently with optical blur once story starts
  const arrivalTopY = useTransform(scrollYProgress, [0, 0.17], [0, -36]);
  const arrivalOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const arrivalBlur = useTransform(scrollYProgress, [0, 0.14], ['blur(0px)', 'blur(8px)']);
  const arrivalBottomY = useTransform(scrollYProgress, [0, 0.16], [0, 32]);

  // Full-bleed 3D canvas stays unclipped, then fades smoothly into Skills at the end
  const stageOpacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 1, 0]);
  const stageFilter = useTransform(
    scrollYProgress,
    [0, 0.89, 1],
    ['blur(0px)', 'blur(0px)', 'blur(12px)'],
  );

  // Story HUD appears once scrolling enters Chapter 1
  const hudOpacity = useTransform(scrollYProgress, [0.12, 0.18, 0.93, 0.99], [0, 1, 1, 0]);

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  function jumpToChapter(ratio) {
    const el = trackRef.current;
    if (!el || !enableScrollStory) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 20) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + scrollable * ratio, behavior: 'smooth' });
  }

  const arrivalInteractive = !enableScrollStory || storyStage === 0;

  return (
    <section
      id="hero"
      ref={trackRef}
      className={prefersReduced ? 'relative' : 'relative h-[500svh] lg:h-[640svh]'}
    >
      {/* Sticky Full-Viewport Center Stage across Mobile, Tablet, and Laptop */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-between overflow-hidden pt-[100px] pb-4 md:pt-[84px] md:pb-5 px-4 sm:px-6 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-grid-bg" />

        {/* Full-Viewport Unclipped 3D Portal Canvas (Shared Desktop & Mobile) */}
        <motion.div
          style={enableScrollStory ? { opacity: stageOpacity, filter: stageFilter } : undefined}
          className="flex absolute inset-0 z-10 items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[460px] sm:w-[460px] rounded-full studio-floor-glow blur-3xl opacity-90"
          />
          <Suspense
            fallback={
              <div className="h-full w-full grid place-items-center font-mono text-xs text-inkSubtle">
                Loading 3D chip model...
              </div>
            }
          >
            <NeuralSiliconDie scrollProgress={scrollYProgress} className="h-full w-full" />
          </Suspense>
        </motion.div>

        {/* Top & Bottom Soft Gradient Scrims so text always reads crisply over the canvas */}
        <motion.div
          aria-hidden="true"
          style={enableScrollStory ? { opacity: arrivalOpacity } : undefined}
          className="pointer-events-none absolute inset-x-0 top-0 h-48 lg:h-52 z-[15] bg-gradient-to-b from-canvas via-canvas/85 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          style={enableScrollStory ? { opacity: arrivalOpacity } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 lg:h-48 z-[15] bg-gradient-to-t from-canvas via-canvas/90 to-transparent"
        />

        {/* Arrival View Layout: Top Headline, Open Center for 3D Chip, Bottom Bio + CTAs */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-5xl flex-1 flex flex-col items-center justify-between text-center">
          {/* 1. Top Centered Headline */}
          <motion.div
            style={
              enableScrollStory
                ? { y: arrivalTopY, opacity: arrivalOpacity, filter: arrivalBlur }
                : undefined
            }
            className={cn(
              'flex flex-col items-center',
              arrivalInteractive ? 'pointer-events-auto' : 'pointer-events-none',
            )}
          >
            <AppleReveal mode="blur" immediate duration={0.45}>
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full liquid-glass-pill px-3.5 sm:px-4 py-1.5 text-xs text-inkMuted">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Briefcase size={12} className="text-accent shrink-0" />
                  Open to AI/ML and SWE roles
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-inkMuted">
                  <MapPin size={12} className="text-accent shrink-0" />
                  {profile.location}
                </span>
              </div>
            </AppleReveal>

            <MaskedText
              as="h1"
              immediate
              delay={0.08}
              lines={['Building ML models and backend systems.']}
              className="mt-2.5 sm:mt-3 type-display font-extrabold text-ink max-w-4xl"
            />
          </motion.div>

          {/* 2. Bottom Identity + Actions */}
          <motion.div
            style={
              enableScrollStory
                ? { y: arrivalBottomY, opacity: arrivalOpacity, filter: arrivalBlur }
                : undefined
            }
            className={cn(
              'flex flex-col items-center gap-2.5 sm:gap-3',
              arrivalInteractive ? 'pointer-events-auto' : 'pointer-events-none',
            )}
          >
            <AppleReveal mode="blur" immediate delay={0.14} duration={0.45}>
              <p className="text-xs sm:text-sm lg:type-lead text-inkMuted max-w-2xl leading-relaxed">
                <span className="font-semibold text-ink">{profile.name}</span>, B.Tech ECE (Minor in
                AI/ML) at University of Delhi. Former Indian Navy WDB intern and Team India member
                at ISG 2026 in Moscow.
              </p>
            </AppleReveal>

            <AppleReveal mode="blur" immediate delay={0.2} duration={0.45} className="w-full sm:w-auto flex justify-center">
              <div className="w-full max-w-[330px] sm:w-auto sm:max-w-none flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-2.5">
                <Button
                  as="a"
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto sm:min-w-[225px] sm:px-7 h-11"
                >
                  <FileText size={16} />
                  <span>View Resume (PDF)</span>
                  <ArrowUpRight size={15} />
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => scrollToSection('contact')}
                    className="liquid-glass-pill border-0 flex-1 sm:flex-initial h-10 sm:h-11 px-4 sm:px-5"
                  >
                    <Mail size={15} />
                    <span>Contact Me</span>
                  </Button>

                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub: aayush010904"
                    className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl liquid-glass-pill text-inkMuted hover:text-ink transition-colors duration-200"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn: aayushchauhan019"
                    className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl liquid-glass-pill text-inkMuted hover:text-ink transition-colors duration-200"
                  >
                    <Linkedin size={17} />
                  </a>
                </div>
              </div>
            </AppleReveal>

            <div className="inline-flex items-center gap-2.5 sm:gap-3 text-xs font-mono text-inkSubtle">
              <span className="hidden sm:inline">Drag the chip to inspect</span>
              <button
                type="button"
                onClick={() => jumpToChapter(0.28)}
                className="inline-flex items-center gap-1 text-accent hover:underline cursor-pointer"
              >
                <span>Scroll through the story</span>
                <ArrowDown size={12} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Synchronized Storytelling Beat Overlays (Desktop + Mobile Scroll Chapters 01-04) */}
        {enableScrollStory && (
          <div>
            {STORY_CHAPTERS.map((chapter) => (
              <StoryBeatOverlay
                key={chapter.id}
                chapter={chapter}
                scrollYProgress={scrollYProgress}
              />
            ))}

            {/* Bottom Story Progress Pill + Instant Skip Button */}
            <motion.div
              style={{ opacity: hudOpacity }}
              className={cn(
                'absolute bottom-3.5 sm:bottom-4 inset-x-0 z-40 flex justify-center px-3 sm:px-5',
                storyStage === 0 && 'pointer-events-none',
              )}
            >
              <div className="inline-flex items-center gap-1 sm:gap-2 rounded-full liquid-glass-pill px-2 sm:px-3 py-1.5 max-w-full overflow-x-auto no-scrollbar">
                {STORY_CHAPTERS.map((ch, idx) => {
                  const isActive = storyStage === idx + 1;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(ch.scrollTarget)}
                      className={cn(
                        'rounded-full px-2 sm:px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer shrink-0',
                        isActive
                          ? 'bg-accent text-white font-semibold'
                          : 'text-inkMuted hover:text-ink',
                      )}
                    >
                      <span className="sm:hidden">{ch.mobileLabel}</span>
                      <span className="hidden sm:inline">{ch.label}</span>
                    </button>
                  );
                })}
                <span className="h-3.5 w-px bg-lineStrong mx-0.5 shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="inline-flex items-center gap-1 rounded-full px-2 sm:px-2.5 py-1 font-mono text-xs text-inkMuted hover:text-accent transition-colors cursor-pointer shrink-0"
                >
                  <span>Skip</span>
                  <FastForward size={11} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
