import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Github,
  Layers,
  Target,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MagicCard } from '../components/ui/MagicCard';
import { AppleReveal } from '../components/ui/AppleReveal';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[currentIndex];
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 sm:px-6 pt-28 pb-20">
        <div className="editorial-card rounded-2xl p-10 text-center">
          <h1 className="text-2xl font-bold text-ink">Project not found</h1>
          <p className="mt-2 text-sm text-inkMuted">
            The project you requested does not exist or has moved.
          </p>
          <div className="mt-6">
            <Button as={Link} to="/#work" variant="primary">
              <ArrowLeft size={15} />
              <span>Back to Projects</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const images = [project.cover, ...(project.gallery || []).filter((img) => img !== project.cover)];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="pt-24 sm:pt-28 pb-14 px-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <Link
          to="/#work"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-inkMuted hover:text-ink transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Projects &amp; Research</span>
        </Link>

        {/* Compact Above-the-Fold Split Hero (fits 1 laptop screen cleanly) */}
        <AppleReveal mode="blur" immediate className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Identity & Overview */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Project Case Study</Badge>
              <Badge variant="mono">
                {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </Badge>
              <Badge variant="mono">{project.year}</Badge>
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-ink leading-[1.08]">
              {project.title}
            </h1>
            <p className="mt-1.5 text-base sm:text-lg text-inkMuted font-medium">{project.subtitle}</p>
            <p className="mt-3 text-sm text-inkMuted leading-relaxed">{project.overview}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="mono">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {project.links?.github && (
                <Button
                  as="a"
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <Github size={14} />
                  <span>View Source</span>
                  <ArrowUpRight size={13} />
                </Button>
              )}
              {project.links?.live && (
                <Button
                  as="a"
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={13} />
                </Button>
              )}
            </div>
          </div>

          {/* Right: Cover Showcase */}
          <div className="lg:col-span-6 editorial-card rounded-2xl overflow-hidden">
            <div className="aspect-[16/9] bg-surfaceMuted overflow-hidden">
              <img
                src={images[activeImgIdx]}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="p-2.5 border-t border-line bg-surface flex items-center gap-2 overflow-x-auto no-scrollbar">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImgIdx(i)}
                    aria-label={`View screenshot ${i + 1}`}
                    className={`h-10 w-16 rounded-lg overflow-hidden border transition-[border-color,opacity] cursor-pointer shrink-0 ${
                      i === activeImgIdx
                        ? 'border-accent ring-2 ring-accent/25'
                        : 'border-line opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </AppleReveal>

        {/* Structured Breakdown (3-col on desktop so full story scans effortlessly) */}
        <AppleReveal mode="blur" immediate delay={0.08} className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="editorial-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 text-accent">
              <Target size={15} />
              <h2 className="text-sm font-bold text-ink">Problem</h2>
            </div>
            <p className="mt-2.5 text-[13px] text-inkMuted leading-relaxed">{project.problem}</p>
          </div>

          <div className="editorial-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 text-accent">
              <Layers size={15} />
              <h2 className="text-sm font-bold text-ink">How it works</h2>
            </div>
            <p className="mt-2.5 text-[13px] text-inkMuted leading-relaxed">{project.solution}</p>
          </div>

          <div className="editorial-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 text-accent">
              <BarChart3 size={15} />
              <h2 className="text-sm font-bold text-ink">Results</h2>
            </div>
            <p className="mt-2.5 text-[13px] text-inkMuted leading-relaxed">{project.impact}</p>
          </div>
        </AppleReveal>

        {/* Key Outcomes + Prev/Next */}
        {project.achievements?.length > 0 && (
          <div className="mt-4 editorial-card rounded-2xl p-5">
            <h3 className="text-xs font-mono font-medium text-inkSubtle mb-3">Highlights</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex items-start gap-2 rounded-xl border border-line bg-canvas p-3 text-xs text-ink leading-snug"
                >
                  <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav
          aria-label="More projects"
          className="mt-6 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <MagicCard>
            <Link
              to={`/projects/${prevProject.slug}`}
              className="flex flex-col justify-between p-4 h-full group"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-inkSubtle">
                <ArrowLeft size={13} />
                Previous project
              </span>
              <p className="mt-1.5 text-sm font-bold text-ink group-hover:text-accent transition-colors">
                {prevProject.title}: <span className="font-normal text-inkMuted">{prevProject.subtitle}</span>
              </p>
            </Link>
          </MagicCard>

          <MagicCard>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="flex flex-col justify-between p-4 h-full text-left sm:text-right group"
            >
              <span className="inline-flex items-center sm:justify-end gap-1.5 font-mono text-[11px] text-inkSubtle">
                Next project
                <ArrowRight size={13} />
              </span>
              <p className="mt-1.5 text-sm font-bold text-ink group-hover:text-accent transition-colors">
                {nextProject.title}: <span className="font-normal text-inkMuted">{nextProject.subtitle}</span>
              </p>
            </Link>
          </MagicCard>
        </nav>
      </div>
    </article>
  );
}
