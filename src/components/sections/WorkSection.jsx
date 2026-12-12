import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Code2, Github } from 'lucide-react';
import { projects, research } from '../../data/portfolioData';
import Badge from '../ui/Badge';
import Reveal from '../ui/Reveal';
import Tabs from '../ui/Tabs';
import { cn } from '../../lib/utils';

const PROJECT_ORDER = ['betrayalnet', 'haritax', 'saferoad-ai', 'sam-ai', 'idoc'];

const PROJECT_METRICS = {
  betrayalnet: '0.5847 Macro F1',
  haritax: '99.76% Acc',
  'saferoad-ai': 'Sub-second YOLOv8',
  'sam-ai': 'Voice LLM · FastAPI',
  idoc: 'Async RAG · FastAPI',
};

const RESEARCH_METRICS = {
  'spotify-hits-prediction': 'IEEE SMART 2025',
  'deep-learning-malware-analysis': 'De Gruyter 2026',
};

function filterFromPathname(pathname) {
  if (pathname === '/projects') return 'systems';
  if (pathname === '/research') return 'research';
  return 'all';
}

export default function WorkSection() {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState(() => filterFromPathname(location.pathname));

  useEffect(() => {
    if (location.pathname === '/projects') {
      setActiveFilter('systems');
    } else if (location.pathname === '/research') {
      setActiveFilter('research');
    } else if (location.pathname === '/' || location.pathname === '/home') {
      setActiveFilter('all');
    }
  }, [location.pathname]);

  useEffect(() => {
    const onWorkFilter = (e) => {
      const next = e?.detail;
      if (next === 'all' || next === 'systems' || next === 'research') {
        setActiveFilter(next);
      }
    };
    window.addEventListener('portfolio:work-filter', onWorkFilter);
    return () => window.removeEventListener('portfolio:work-filter', onWorkFilter);
  }, []);

  const allItems = useMemo(() => {
    const orderedProjects = PROJECT_ORDER.map((slug) => projects.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        kind: 'systems',
        to: `/projects/${p.slug}`,
        title: p.title,
        summary: p.overview,
        metric: PROJECT_METRICS[p.slug] || String(p.year),
        tags: p.tech.slice(0, 3),
        featured: p.slug === 'betrayalnet',
        ctaLabel: 'Case study',
        externalLinks: [
          p.links?.github ? { label: 'GitHub', href: p.links.github, icon: 'github' } : null,
        ].filter(Boolean),
      }));

    const orderedResearch = research.map((r) => ({
      id: r.id,
      slug: r.slug,
      kind: 'research',
      to: `/research/${r.slug}`,
      title: r.title,
      summary: r.abstract,
      metric: RESEARCH_METRICS[r.slug] || String(r.year),
      tags: r.domain.slice(0, 3),
      featured: false,
      ctaLabel: 'Read paper',
      externalLinks: [
        r.links?.paper ? { label: 'DOI', href: r.links.paper, icon: 'doi' } : null,
        r.links?.code ? { label: 'Code', href: r.links.code, icon: 'code' } : null,
      ].filter(Boolean),
    }));

    return [...orderedProjects, ...orderedResearch];
  }, []);

  const tabItems = useMemo(
    () => [
      { value: 'all', label: 'All', count: allItems.length },
      {
        value: 'systems',
        label: 'Systems & AI',
        count: allItems.filter((item) => item.kind === 'systems').length,
      },
      {
        value: 'research',
        label: 'Research',
        count: allItems.filter((item) => item.kind === 'research').length,
      },
    ],
    [allItems],
  );

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return allItems;
    return allItems.filter((item) => item.kind === activeFilter);
  }, [activeFilter, allItems]);

  return (
    <section
      id="work"
      className="relative min-h-[100dvh] flex flex-col justify-center bg-gradient-to-b from-[#FBFBF9] via-[#FBFBF9] to-[#F5F6F8] pt-20 pb-10 sm:pt-20 sm:pb-12 px-4 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Sticky Column: Heading + Filter Tabs */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <h2 className="font-serif text-[2.25rem] sm:text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-[#1D1D1F]">
                Selected Work &amp; Research
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                Machine learning systems, FastAPI services, and published papers.
              </p>

              <div className="mt-5">
                <Tabs
                  items={tabItems}
                  value={activeFilter}
                  onChange={setActiveFilter}
                  ariaLabel="Filter projects and research"
                />
              </div>

              <p className="mt-3 sm:hidden font-mono text-[11px] text-[#6E6E73]">
                Swipe across cards to browse →
              </p>
            </Reveal>
          </div>

          {/* Right Column: Horizontal scroll on mobile, 2-Column Editorial Bento on sm+ */}
          <div className="lg:col-span-8 min-w-0">
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible">
              {filteredItems.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={Math.min(idx * 45, 225)}
                  className="w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:h-full"
                >
                  <article
                    className={cn(
                      'relative group h-full rounded-2xl bg-white/80 backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_8px_26px_rgba(29,29,31,0.05)] hover:shadow-[0_12px_34px_rgba(29,29,31,0.09)] transition-shadow duration-200',
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#1D1D1F] leading-snug">
                          <Link
                            to={item.to}
                            className="inline-flex items-center gap-2 after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-[#FF703A] focus-visible:ring-offset-2 rounded-sm group-hover:text-[#1D1D1F]"
                          >
                            <span>{item.title}</span>
                          </Link>
                        </h3>

                        <span className="font-mono text-[11px] text-[#6E6E73] shrink-0 pt-0.5">
                          {item.kind === 'research' ? 'Paper' : 'System'}
                        </span>
                      </div>

                      <p className="mt-2 text-[13px] leading-relaxed text-[#6E6E73] line-clamp-2">
                        {item.summary}
                      </p>

                      <div className="mt-3">
                        <Badge
                          variant={item.featured ? 'accent' : 'mono'}
                          className="font-mono text-[11px] tabular-nums"
                        >
                          {item.metric}
                        </Badge>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-[#E4E4E2] bg-[#FBFBF9] px-2.5 py-0.5 font-mono text-[11px] text-[#6E6E73]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E4E4E2]/75 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D1D1F] group-hover:text-[#FF703A] transition-colors">
                        <span>{item.ctaLabel}</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </span>

                      {item.externalLinks.length > 0 && (
                        <div className="relative z-10 flex items-center gap-3">
                          {item.externalLinks.map((ext) => (
                            <a
                              key={ext.label}
                              href={ext.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                            >
                              {ext.icon === 'github' && <Github size={12} aria-hidden="true" />}
                              {ext.icon === 'doi' && <BookOpen size={12} aria-hidden="true" />}
                              {ext.icon === 'code' && <Code2 size={12} aria-hidden="true" />}
                              <span>{ext.label}</span>
                              <ArrowUpRight size={11} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
