import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  FlaskConical,
  Github,
  Layers,
  Target,
} from 'lucide-react';
import { projects, research } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { Tabs } from '../ui/Tabs';
import { MagicCard } from '../ui/MagicCard';
import { MaskedText } from '../ui/MaskedText';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

const PROJECT_META = {
  betrayalnet: {
    categories: ['ai-ml'],
    metric: '0.5847 Macro F1',
  },
  idoc: {
    categories: ['ai-ml', 'backend'],
    metric: 'Async RAG, FastAPI',
  },
  'sam-ai': {
    categories: ['ai-ml', 'backend'],
    metric: 'Voice LLM, FastAPI',
  },
  haritax: {
    categories: ['ai-ml'],
    metric: '99.76% Accuracy',
  },
  'saferoad-ai': {
    categories: ['ai-ml', 'backend'],
    metric: 'Live YOLOv8',
  },
};

const RESEARCH_META = {
  'spotify-hits-prediction': {
    categories: ['research', 'ai-ml'],
    metric: '83.17%, IEEE Xplore',
  },
  'deep-learning-malware-analysis': {
    categories: ['research', 'ai-ml'],
    metric: 'Book Chapter, 2026',
  },
};

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [briefItemId, setBriefItemId] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );
  const trackRef = useRef(null);
  const manualLockUntilRef = useRef(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const allItems = useMemo(() => {
    const projectOrder = ['betrayalnet', 'idoc', 'sam-ai', 'haritax', 'saferoad-ai'];
    const orderedProjects = projectOrder
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        kind: 'project',
        to: `/projects/${p.slug}`,
        title: p.title,
        subtitle: p.subtitle,
        year: p.year,
        cover: p.cover,
        summary: p.overview,
        problem: p.problem,
        solution: p.solution,
        impact: p.impact,
        achievements: p.achievements || [],
        tags: p.tech,
        metric: PROJECT_META[p.slug]?.metric || `${p.year}`,
        categories: PROJECT_META[p.slug]?.categories || ['ai-ml'],
        externalUrl: p.links?.github,
        externalLabel: 'GitHub',
        secondaryUrl: p.links?.live,
        secondaryLabel: 'Live demo',
      }));

    const orderedResearch = research.map((r) => ({
      id: r.id,
      slug: r.slug,
      kind: 'research',
      to: `/research/${r.slug}`,
      title: r.title,
      subtitle: r.publication,
      year: r.year,
      cover: r.cover,
      summary: r.abstract,
      methodology: r.methodology,
      impact: r.results,
      publication: r.publication,
      tags: r.domain,
      metric: RESEARCH_META[r.slug]?.metric || `Published, ${r.year}`,
      categories: RESEARCH_META[r.slug]?.categories || ['research'],
      externalUrl: r.links?.paper,
      externalLabel: 'Paper DOI',
      secondaryUrl: r.links?.code,
      secondaryLabel: 'View code',
    }));

    return [...orderedProjects, ...orderedResearch];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return allItems;
    return allItems.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter, allItems]);

  const tabItems = useMemo(
    () => [
      { value: 'all', label: 'All', count: allItems.length },
      {
        value: 'ai-ml',
        label: 'AI / ML',
        count: allItems.filter((i) => i.categories.includes('ai-ml')).length,
      },
      {
        value: 'backend',
        label: 'Backend',
        count: allItems.filter((i) => i.categories.includes('backend')).length,
      },
      {
        value: 'research',
        label: 'Research',
        count: allItems.filter((i) => i.categories.includes('research')).length,
      },
    ],
    [allItems],
  );

  // Reset active index and re-anchor to section top when filter shrinks track height
  function handleFilterChange(nextFilter) {
    manualLockUntilRef.current = Date.now() + 600;
    setActiveFilter(nextFilter);
    setActiveIdx(0);
    if (typeof window !== 'undefined' && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      if (rect.top < -24) {
        window.scrollTo({ top: rect.top + window.scrollY, behavior: 'smooth' });
      }
    }
  }

  // Scroll-scrubbed index progression across both Desktop and Mobile sticky tracks
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (prefersReduced || filteredItems.length <= 1) return;
    return scrollYProgress.on('change', (progress) => {
      if (Date.now() < manualLockUntilRef.current) return;
      const clamped = Math.min(Math.max(progress, 0), 0.9999);
      const nextIdx = Math.min(
        filteredItems.length - 1,
        Math.floor(clamped * filteredItems.length),
      );
      setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    });
  }, [filteredItems.length, prefersReduced, scrollYProgress]);

  function handleSelectIndex(idx) {
    const safeIdx = ((idx % filteredItems.length) + filteredItems.length) % filteredItems.length;
    manualLockUntilRef.current = Date.now() + 650;
    setActiveIdx(safeIdx);
    if (prefersReduced) return;
    const trackEl = trackRef.current;
    if (!trackEl || filteredItems.length <= 1) return;

    const scrollableHeight = trackEl.offsetHeight - window.innerHeight;
    if (scrollableHeight <= 40) return;

    const trackTop = trackEl.getBoundingClientRect().top + window.scrollY;
    const ratio = (safeIdx + 0.15) / filteredItems.length;
    const targetY = trackTop + Math.min(ratio, 0.96) * scrollableHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  const briefIdx = useMemo(
    () => (briefItemId ? filteredItems.findIndex((item) => item.id === briefItemId) : -1),
    [briefItemId, filteredItems],
  );
  const briefItem = briefIdx >= 0 ? filteredItems[briefIdx] : null;

  const openBrief = useCallback((item) => {
    setBriefItemId(item.id);
  }, []);

  const closeBrief = useCallback(() => {
    setBriefItemId(null);
  }, []);

  const showPrevBrief = useCallback(() => {
    if (briefIdx < 0 || filteredItems.length <= 1) return;
    const nextIdx = (briefIdx - 1 + filteredItems.length) % filteredItems.length;
    setBriefItemId(filteredItems[nextIdx].id);
  }, [briefIdx, filteredItems]);

  const showNextBrief = useCallback(() => {
    if (briefIdx < 0 || filteredItems.length <= 1) return;
    const nextIdx = (briefIdx + 1) % filteredItems.length;
    setBriefItemId(filteredItems[nextIdx].id);
  }, [briefIdx, filteredItems]);

  useEffect(() => {
    if (!briefItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') showPrevBrief();
      if (e.key === 'ArrowRight') showNextBrief();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [briefItem, showNextBrief, showPrevBrief]);

  const currentItem = filteredItems[activeIdx] || filteredItems[0];

  // Deliberate scroll pacing on both desktop (62svh/item) and mobile (50svh/item)
  const stepSvh = isDesktop ? 62 : 50;
  const trackStyle =
    !prefersReduced && filteredItems.length > 1
      ? { minHeight: `${100 + (filteredItems.length - 1) * stepSvh}svh` }
      : undefined;

  return (
    <section id="work" ref={trackRef} style={trackStyle} className="relative">
      <h2 className="sr-only lg:hidden">Projects and research</h2>
      {/* Desktop: Sticky Single-Viewport Adaptive Spotlight */}
      <div className="hidden lg:flex lg:sticky lg:top-0 lg:h-[100svh] flex-col px-6 lg:px-8 pt-[86px] pb-6 overflow-hidden">
        <div className="mx-auto w-full max-w-6xl flex-1 min-h-0 flex flex-col justify-center">
          {/* Desktop Header Row */}
          <div className="flex items-end justify-between gap-6 mb-4 shrink-0">
            <div>
              <MaskedText
                as="h2"
                lines={['Projects and research']}
                className="type-heading font-extrabold text-ink"
              />
              <p className="mt-1 text-sm sm:text-[15px] text-inkMuted">
                Scroll through projects and papers, or click any card to read the brief.
              </p>
            </div>

            <Tabs
              items={tabItems}
              value={activeFilter}
              onChange={handleFilterChange}
              layoutId="work-filter-pill"
              ariaLabel="Filter projects and research by category"
              className="shrink-0"
            />
          </div>

          {/* 12-Col Master-Detail Stage (Adaptive Full-Height Fit) */}
          {currentItem && (
            <div className="flex-1 min-h-0 max-h-[540px] grid grid-cols-12 gap-6 items-stretch">
              {/* Left 7 Cols: Adaptive-Height Active Spotlight Card */}
              <div className="col-span-7 h-full min-h-0">
                <MagicCard className="h-full">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentItem.id}
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, y: 12, scale: 0.99, filter: 'blur(6px)' }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                      exit={
                        prefersReduced
                          ? undefined
                          : { opacity: 0, y: -10, scale: 0.99, filter: 'blur(5px)' }
                      }
                      transition={{ duration: 0.32, ease: EASE }}
                      className="flex h-full flex-col"
                    >
                      {/* Clickable Cover Visual */}
                      <button
                        type="button"
                        onClick={() => openBrief(currentItem)}
                        aria-label={`Open brief for ${currentItem.title}`}
                        className="relative block flex-[0_0_46%] min-h-[180px] max-h-[265px] w-full overflow-hidden bg-surfaceMuted border-b border-line group/cover text-left cursor-pointer"
                      >
                        <motion.img
                          src={currentItem.cover}
                          alt={currentItem.title}
                          initial={prefersReduced ? false : { opacity: 0.88 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="h-full w-full object-cover transition-opacity duration-300 group-hover/cover:opacity-90"
                        />
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/95 border border-line px-3 py-1 font-mono text-xs font-medium text-ink shadow-sm">
                              {currentItem.kind === 'research' ? (
                                <BookOpen size={12} className="text-accent" />
                              ) : (
                                <Code2 size={12} className="text-accent" />
                              )}
                              {currentItem.kind === 'research' ? 'Published Research' : 'Project'}
                            </span>
                            <span className="rounded-full bg-surface/95 border border-line px-2.5 py-1 font-mono text-xs tabular-nums text-inkMuted shadow-sm">
                              {currentItem.year}
                            </span>
                          </div>
                          <Badge
                            variant="accent"
                            className="font-mono text-xs tabular-nums bg-surface/95 shadow-sm"
                          >
                            {currentItem.metric}
                          </Badge>
                        </div>
                      </button>

                      {/* Uniform Body: Full-Width Heading <= 2 Lines + Pinned Actions */}
                      <div className="p-5 flex flex-1 flex-col justify-between min-h-0">
                        <div className="min-h-0">
                          <button
                            type="button"
                            onClick={() => openBrief(currentItem)}
                            className="text-left text-[19px] xl:text-[21px] font-extrabold tracking-tight text-ink hover:text-accent transition-colors leading-[1.2] line-clamp-2 w-full cursor-pointer"
                          >
                            {currentItem.title}
                          </button>
                          <p className="mt-1 text-xs sm:text-sm text-inkMuted truncate">
                            {currentItem.subtitle}
                          </p>

                          <p className="mt-2.5 text-sm text-inkMuted leading-relaxed line-clamp-2">
                            {currentItem.summary}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5 overflow-hidden max-h-[28px]">
                            {currentItem.tags.slice(0, 5).map((tag) => (
                              <Badge key={tag} variant="mono" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-line flex items-center justify-between gap-3 shrink-0">
                          <div className="flex items-center gap-2.5">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => openBrief(currentItem)}
                            >
                              <span>
                                {currentItem.kind === 'research' ? 'Read brief' : 'Project brief'}
                              </span>
                              <ArrowUpRight size={14} />
                            </Button>

                            <Button as={Link} to={currentItem.to} variant="ghost" size="sm">
                              <span>Full page</span>
                            </Button>
                          </div>

                          {currentItem.externalUrl && (
                            <Button
                              as="a"
                              href={currentItem.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="secondary"
                              size="sm"
                            >
                              {currentItem.externalLabel === 'GitHub' ? (
                                <Github size={14} />
                              ) : (
                                <BookOpen size={14} />
                              )}
                              <span>{currentItem.externalLabel}</span>
                              <ArrowUpRight size={13} />
                            </Button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </MagicCard>
              </div>

              {/* Right 5 Cols: Adaptive-Height Synced Index Rail */}
              <div className="col-span-5 h-full min-h-0 flex flex-col justify-between gap-2">
                <div className="flex flex-col gap-1 flex-1 justify-center">
                  {filteredItems.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectIndex(idx)}
                        onDoubleClick={() => openBrief(item)}
                        aria-current={isActive ? 'true' : undefined}
                        className={cn(
                          'relative w-full text-left rounded-xl px-3.5 py-2.5 transition-[background,box-shadow,transform] duration-200 cursor-pointer flex items-center justify-between gap-3',
                          isActive
                            ? 'liquid-glass-pill ring-1 ring-accent/25 translate-x-1'
                            : 'hover:bg-surfaceMuted/55 hover:translate-x-0.5',
                        )}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={cn(
                              'font-mono text-xs font-semibold tabular-nums shrink-0',
                              isActive ? 'text-accent' : 'text-inkSubtle',
                            )}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={cn(
                                'text-sm font-bold leading-snug truncate',
                                isActive ? 'text-ink' : 'text-inkMuted',
                              )}
                            >
                              {item.title}
                            </p>
                            <p className="text-xs text-inkSubtle truncate mt-0.5">{item.subtitle}</p>
                          </div>
                        </div>

                        <span
                          className={cn(
                            'font-mono text-xs tabular-nums shrink-0',
                            isActive ? 'text-accent font-semibold' : 'text-inkSubtle',
                          )}
                        >
                          {item.year}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Subtle Track Progress Indicator */}
                <div className="pt-1.5 flex items-center justify-between text-xs font-mono text-inkSubtle shrink-0">
                  <span>
                    {String(activeIdx + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <span>Click card for brief</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile & Tablet (<1024px): Sticky Scroll-Scrubbed Adaptive Spotlight */}
      <div className="lg:hidden sticky top-0 h-[100svh] flex flex-col pt-[100px] pb-4 md:pt-[88px] md:pb-6 px-4 sm:px-6 overflow-hidden">
        <div className="mx-auto w-full max-w-xl flex-1 min-h-0 flex flex-col">
          {/* Compact Controls Bar (Phone uses dynamic navbar title; Tablet md+ shows heading) */}
          <div className="hidden md:flex items-baseline justify-between gap-3 mb-2.5 shrink-0">
            <MaskedText
              as="h2"
              lines={['Projects and research']}
              className="type-heading font-extrabold text-ink"
            />
            <span className="font-mono text-xs text-inkSubtle tabular-nums shrink-0">
              {String(activeIdx + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2.5 mb-3 shrink-0">
            <Tabs
              items={tabItems}
              value={activeFilter}
              onChange={handleFilterChange}
              layoutId="work-filter-pill-mobile"
              ariaLabel="Filter projects and research by category"
              className="min-w-0 flex-1 sm:flex-initial"
            />
            <span className="md:hidden font-mono text-xs text-inkSubtle tabular-nums shrink-0">
              {String(activeIdx + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')}
            </span>
          </div>

          {/* Adaptive Full-Screen-Proportioned Spotlight Card */}
          {currentItem && (
            <div className="flex-1 min-h-0 flex items-center">
              <MagicCard className="w-full h-full max-h-[580px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentItem.id}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 12, scale: 0.99, filter: 'blur(6px)' }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                    exit={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, y: -10, scale: 0.99, filter: 'blur(5px)' }
                    }
                    transition={{ duration: 0.28, ease: EASE }}
                    className="flex h-full flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => openBrief(currentItem)}
                      aria-label={`Open brief for ${currentItem.title}`}
                      className="relative block flex-[0_0_42%] min-h-[135px] max-h-[250px] w-full overflow-hidden bg-surfaceMuted border-b border-line text-left cursor-pointer"
                    >
                      <img
                        src={currentItem.cover}
                        alt={currentItem.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface/95 border border-line px-2.5 py-0.5 font-mono text-xs font-medium text-ink shadow-sm">
                          {currentItem.kind === 'research' ? (
                            <BookOpen size={11} className="text-accent" />
                          ) : (
                            <Code2 size={11} className="text-accent" />
                          )}
                          {currentItem.kind === 'research' ? 'Research' : 'Project'}
                        </span>
                        <Badge
                          variant="accent"
                          className="font-mono text-xs bg-surface/95 shadow-sm"
                        >
                          {currentItem.metric}
                        </Badge>
                      </div>
                    </button>

                    <div className="p-4 sm:p-5 flex flex-1 flex-col justify-between min-h-0">
                      <div className="min-h-0">
                        <button
                          type="button"
                          onClick={() => openBrief(currentItem)}
                          className="text-left text-[17px] sm:text-xl font-extrabold tracking-tight text-ink hover:text-accent transition-colors leading-[1.22] line-clamp-2 w-full cursor-pointer"
                        >
                          {currentItem.title}
                        </button>
                        <p className="mt-0.5 text-xs sm:text-sm text-inkSubtle truncate">
                          {currentItem.subtitle}
                        </p>

                        <p className="mt-2 text-[13px] sm:text-sm text-inkMuted leading-relaxed line-clamp-3">
                          {currentItem.summary}
                        </p>

                        <div className="mt-2.5 flex flex-wrap gap-1.5 overflow-hidden max-h-[28px]">
                          {currentItem.tags.slice(0, 4).map((tag) => (
                            <Badge key={tag} variant="mono">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-line flex items-center justify-between gap-2 shrink-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => openBrief(currentItem)}
                          >
                            <span>
                              {currentItem.kind === 'research' ? 'Read brief' : 'Project brief'}
                            </span>
                            <ArrowUpRight size={14} />
                          </Button>

                          <Button as={Link} to={currentItem.to} variant="secondary" size="sm">
                            <span>Full page</span>
                          </Button>
                        </div>

                        {currentItem.externalUrl && (
                          <a
                            href={currentItem.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={currentItem.externalLabel}
                            title={currentItem.externalLabel}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surfaceMuted/70 text-inkMuted hover:text-ink transition-colors"
                          >
                            {currentItem.externalLabel === 'GitHub' ? (
                              <Github size={15} />
                            ) : (
                              <BookOpen size={15} />
                            )}
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </MagicCard>
            </div>
          )}

          {/* Unified Full-Width Scroll-Synced Pagination Pill */}
          {filteredItems.length > 1 && (
            <div className="mt-3 shrink-0 relative z-10">
              <div className="w-full rounded-full liquid-glass-pill p-1 flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => handleSelectIndex(activeIdx - 1)}
                  aria-label="Previous project"
                  className="h-8 w-8 shrink-0 rounded-full text-inkMuted hover:text-ink hover:bg-surfaceMuted/70 grid place-items-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </button>

                <div className="flex-1 min-w-0 flex items-center justify-center gap-0.5">
                  {filteredItems.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectIndex(idx)}
                        aria-label={`Jump to ${item.title}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={cn(
                          'flex-1 max-w-[44px] h-8 rounded-full font-mono text-xs tabular-nums grid place-items-center transition-colors cursor-pointer',
                          isActive
                            ? 'bg-accent text-white font-semibold'
                            : 'text-inkMuted hover:text-ink',
                        )}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectIndex(activeIdx + 1)}
                  aria-label="Next project"
                  className="h-8 w-8 shrink-0 rounded-full text-inkMuted hover:text-ink hover:bg-surfaceMuted/70 grid place-items-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modern Project / Paper Brief Modal Card with Frosted Backdrop Blur */}
      <Dialog
        open={Boolean(briefItem)}
        onClose={closeBrief}
        title={briefItem ? `${briefItem.title} brief` : 'Project brief'}
        className="max-w-4xl"
      >
        {briefItem && (
          <div className="flex flex-col max-h-[90svh] overflow-hidden">
            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-7 space-y-5">
              {/* Top Hero Bento Split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start pr-8 md:pr-0">
                <div className="md:col-span-5 rounded-2xl overflow-hidden bg-surfaceMuted ring-1 ring-line aspect-[16/10] shrink-0">
                  <img
                    src={briefItem.cover}
                    alt={briefItem.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="md:col-span-7 flex flex-col gap-2.5 md:pr-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                      {briefItem.kind === 'research' ? 'Published Research' : 'Project Brief'}
                    </Badge>
                    <Badge variant="mono">{briefItem.year}</Badge>
                    <Badge variant="mono">{briefItem.metric}</Badge>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink leading-tight">
                    {briefItem.title}
                  </h3>
                  <p className="text-sm font-medium text-accent">{briefItem.subtitle}</p>
                  <p className="text-sm text-inkMuted leading-relaxed">{briefItem.summary}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {briefItem.tags.map((tag) => (
                      <Badge key={tag} variant="mono">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Structured Breakdown Cards */}
              {briefItem.kind === 'project' ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    <div className="rounded-2xl bg-surfaceMuted/65 p-4">
                      <div className="inline-flex items-center gap-1.5 text-accent">
                        <Target size={14} />
                        <h4 className="text-sm font-bold text-ink">Problem</h4>
                      </div>
                      <p className="mt-2 text-xs sm:text-[13px] text-inkMuted leading-relaxed">
                        {briefItem.problem}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-surfaceMuted/65 p-4">
                      <div className="inline-flex items-center gap-1.5 text-accent">
                        <Layers size={14} />
                        <h4 className="text-sm font-bold text-ink">How it works</h4>
                      </div>
                      <p className="mt-2 text-xs sm:text-[13px] text-inkMuted leading-relaxed">
                        {briefItem.solution}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-surfaceMuted/65 p-4">
                      <div className="inline-flex items-center gap-1.5 text-accent">
                        <BarChart3 size={14} />
                        <h4 className="text-sm font-bold text-ink">Results</h4>
                      </div>
                      <p className="mt-2 text-xs sm:text-[13px] text-inkMuted leading-relaxed">
                        {briefItem.impact}
                      </p>
                    </div>
                  </div>

                  {briefItem.achievements.length > 0 && (
                    <div className="rounded-2xl bg-surfaceMuted/45 p-4">
                      <p className="font-mono text-xs font-medium text-inkSubtle mb-2.5">
                        Highlights
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {briefItem.achievements.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs text-ink leading-snug"
                          >
                            <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-surfaceMuted/65 p-4">
                    <div className="inline-flex items-center gap-1.5 text-accent">
                      <FlaskConical size={14} />
                      <h4 className="text-sm font-bold text-ink">Methodology</h4>
                    </div>
                    <p className="mt-2 text-xs sm:text-[13px] text-inkMuted leading-relaxed">
                      {briefItem.methodology}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-surfaceMuted/65 p-4">
                    <div className="inline-flex items-center gap-1.5 text-accent">
                      <BarChart3 size={14} />
                      <h4 className="text-sm font-bold text-ink">Results</h4>
                    </div>
                    <p className="mt-2 text-xs sm:text-[13px] text-inkMuted leading-relaxed">
                      {briefItem.impact}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Pinned Modal Action Bar */}
            <div className="px-5 py-3.5 sm:px-7 border-t border-line bg-surfaceMuted/40 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {briefItem.externalUrl && (
                  <Button
                    as="a"
                    href={briefItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    {briefItem.externalLabel === 'GitHub' ? (
                      <Github size={14} />
                    ) : (
                      <BookOpen size={14} />
                    )}
                    <span>{briefItem.externalLabel}</span>
                    <ArrowUpRight size={13} />
                  </Button>
                )}

                {briefItem.secondaryUrl && (
                  <Button
                    as="a"
                    href={briefItem.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    <span>{briefItem.secondaryLabel}</span>
                    <ArrowUpRight size={13} />
                  </Button>
                )}

                <Button
                  as={Link}
                  to={briefItem.to}
                  onClick={closeBrief}
                  variant="secondary"
                  size="sm"
                >
                  <span>Open full page</span>
                  <ArrowUpRight size={13} />
                </Button>
              </div>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs text-inkSubtle tabular-nums mr-1">
                    {String(briefIdx + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={showPrevBrief}
                    aria-label="Previous brief"
                    className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:bg-surfaceMuted grid place-items-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={showNextBrief}
                    aria-label="Next brief"
                    className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:bg-surfaceMuted grid place-items-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
