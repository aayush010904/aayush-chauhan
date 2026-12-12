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
import { Reveal } from '../components/ui/Reveal';
import Gallery from '../components/shared/Gallery';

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
      <div className="min-h-[70svh] bg-[#FBFBF9] mx-auto max-w-3xl px-5 sm:px-6 pt-28 pb-20">
        <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-10 text-center">
          <h1 className="font-serif text-3xl text-[#1D1D1F]">Project not found</h1>
          <p className="mt-2 text-sm text-[#6E6E73]">
            The project you requested does not exist or has moved.
          </p>
          <div className="mt-6">
            <Button as={Link} to="/#work" variant="primary">
              <ArrowLeft size={15} />
              <span>Back to Work</span>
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
    <article className="bg-[#FBFBF9] text-[#1D1D1F] pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back Breadcrumb */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:border-[#1D1D1F]/30 transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Back to Work</span>
        </Link>

        {/* Hero Split */}
        <Reveal immediate className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Identity & Overview */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                Project case study
              </Badge>
              <Badge variant="mono">
                {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </Badge>
              <Badge variant="mono">{project.year}</Badge>
            </div>

            <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#1D1D1F] leading-[1.04] tracking-tight">
              {project.title}
            </h1>
            <p className="mt-1.5 text-base sm:text-lg text-[#6E6E73] font-medium">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {project.overview}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="mono">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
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
          <div className="lg:col-span-6 rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] overflow-hidden">
            <div className="aspect-[16/9] bg-[#F4F3EF] overflow-hidden">
              <img
                src={images[activeImgIdx]}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="p-2.5 border-t border-[#E4E4E2] bg-[#FFFFFF] flex items-center gap-2 overflow-x-auto no-scrollbar">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImgIdx(i)}
                    aria-label={`View screenshot ${i + 1}`}
                    className={`h-10 w-16 rounded-lg overflow-hidden border transition-[border-color,opacity] cursor-pointer shrink-0 ${
                      i === activeImgIdx
                        ? 'border-[#FF703A] ring-2 ring-[#FF703A]/25'
                        : 'border-[#E4E4E2] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Structured Breakdown */}
        <Reveal delay={70} className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-5">
            <div className="inline-flex items-center gap-2 text-[#FF703A]">
              <Target size={15} />
              <h2 className="text-sm font-semibold text-[#1D1D1F]">Problem</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-[#6E6E73] leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-5">
            <div className="inline-flex items-center gap-2 text-[#FF703A]">
              <Layers size={15} />
              <h2 className="text-sm font-semibold text-[#1D1D1F]">How it works</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-[#6E6E73] leading-relaxed">
              {project.solution}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-5">
            <div className="inline-flex items-center gap-2 text-[#FF703A]">
              <BarChart3 size={15} />
              <h2 className="text-sm font-semibold text-[#1D1D1F]">Results</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-[#6E6E73] leading-relaxed">
              {project.impact}
            </p>
          </div>
        </Reveal>

        {/* Highlights */}
        {project.achievements?.length > 0 && (
          <Reveal delay={110} className="mt-4 rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-5">
            <h3 className="text-xs font-mono text-[#6E6E73] mb-3">
              Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex items-start gap-2 rounded-xl border border-[#E4E4E2] bg-[#FBFBF9] p-3 text-xs sm:text-[13px] text-[#1D1D1F] leading-snug"
                >
                  <CheckCircle2 size={14} className="text-[#FF703A] shrink-0 mt-0.5" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {project.gallery?.length > 0 && (
          <Reveal delay={140} className="mt-6">
            <Gallery images={project.gallery} />
          </Reveal>
        )}

        {/* Prev / Next Navigation Cards */}
        <nav
          aria-label="More projects"
          className="mt-8 pt-6 border-t border-[#E4E4E2] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] hover:border-[#1D1D1F]/30 p-5 flex flex-col justify-between transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6E6E73]">
              <ArrowLeft size={13} />
              Previous project
            </span>
            <p className="mt-2 font-serif text-xl text-[#1D1D1F] group-hover:text-[#FF703A] transition-colors">
              {prevProject.title}{' '}
              <span className="font-sans text-xs font-normal text-[#6E6E73]">
                · {prevProject.subtitle}
              </span>
            </p>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] hover:border-[#1D1D1F]/30 p-5 flex flex-col justify-between text-left sm:text-right transition-colors"
          >
            <span className="inline-flex items-center sm:justify-end gap-1.5 font-mono text-xs text-[#6E6E73]">
              Next project
              <ArrowRight size={13} />
            </span>
            <p className="mt-2 font-serif text-xl text-[#1D1D1F] group-hover:text-[#FF703A] transition-colors">
              {nextProject.title}{' '}
              <span className="font-sans text-xs font-normal text-[#6E6E73]">
                · {nextProject.subtitle}
              </span>
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
