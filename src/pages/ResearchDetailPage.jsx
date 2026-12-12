import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  FlaskConical,
  Github,
} from 'lucide-react';
import { research } from '../data/portfolioData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

export default function ResearchDetailPage() {
  const { slug } = useParams();
  const currentIndex = research.findIndex((entry) => entry.slug === slug);
  const item = research[currentIndex];

  useEffect(() => {
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!item) {
    return (
      <div className="min-h-[70svh] bg-[#FBFBF9] mx-auto max-w-3xl px-5 sm:px-6 pt-28 pb-20">
        <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-10 text-center">
          <h1 className="font-serif text-3xl text-[#1D1D1F]">Publication not found</h1>
          <p className="mt-2 text-sm text-[#6E6E73]">
            The research entry you requested does not exist.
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

  const otherPaper = research[(currentIndex + 1) % research.length];

  return (
    <article className="bg-[#FBFBF9] text-[#1D1D1F] pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back Breadcrumb */}
        <Link
          to="/research"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:border-[#1D1D1F]/30 transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Back to Work</span>
        </Link>

        {/* Split Hero */}
        <Reveal immediate className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                <BookOpen size={11} />
                Published Research
              </Badge>
              <Badge variant="mono">{item.year}</Badge>
            </div>

            <h1 className="mt-3 font-serif text-3xl sm:text-5xl text-[#1D1D1F] leading-[1.06] tracking-tight">
              {item.title}
            </h1>
            <p className="mt-2 font-mono text-xs sm:text-sm text-[#FF703A]">{item.publication}</p>
            <p className="mt-3 text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {item.abstract}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.domain.map((domain) => (
                <Badge key={domain} variant="mono">
                  {domain}
                </Badge>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {item.links?.paper && (
                <Button
                  as="a"
                  href={item.links.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <BookOpen size={14} />
                  <span>Read Paper (DOI)</span>
                  <ArrowUpRight size={13} />
                </Button>
              )}
              {item.links?.code && (
                <Button
                  as="a"
                  href={item.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <Github size={14} />
                  <span>View Code</span>
                  <ArrowUpRight size={13} />
                </Button>
              )}
            </div>
          </div>

          {item.cover && (
            <div className="lg:col-span-6 rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] overflow-hidden">
              <div className="aspect-[16/9] bg-[#F4F3EF] overflow-hidden">
                <img src={item.cover} alt={item.title} className="h-full w-full object-cover" />
              </div>
            </div>
          )}
        </Reveal>

        {/* Methodology & Results */}
        <Reveal delay={70} className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-5">
            <div className="inline-flex items-center gap-2 text-[#FF703A]">
              <FlaskConical size={15} />
              <h2 className="text-sm font-semibold text-[#1D1D1F]">Methodology</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-[#6E6E73] leading-relaxed">
              {item.methodology}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-5">
            <div className="inline-flex items-center gap-2 text-[#FF703A]">
              <BarChart3 size={15} />
              <h2 className="text-sm font-semibold text-[#1D1D1F]">Results</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-[#6E6E73] leading-relaxed">
              {item.results}
            </p>
          </div>
        </Reveal>

        {/* Navigation to Other Paper */}
        {otherPaper && otherPaper.slug !== item.slug && (
          <nav
            aria-label="More research"
            className="mt-8 pt-6 border-t border-[#E4E4E2] grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <Link
              to="/#work"
              className="group rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] hover:border-[#1D1D1F]/30 p-5 flex flex-col justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6E6E73]">
                <ArrowLeft size={13} />
                All work
              </span>
              <p className="mt-2 font-serif text-xl text-[#1D1D1F] group-hover:text-[#FF703A] transition-colors">
                Projects &amp; Publications
              </p>
            </Link>

            <Link
              to={`/research/${otherPaper.slug}`}
              className="group rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] hover:border-[#1D1D1F]/30 p-5 flex flex-col justify-between text-left sm:text-right transition-colors"
            >
              <span className="inline-flex items-center sm:justify-end gap-1.5 font-mono text-xs text-[#6E6E73]">
                Next publication
                <ArrowRight size={13} />
              </span>
              <p className="mt-2 font-serif text-xl text-[#1D1D1F] group-hover:text-[#FF703A] transition-colors">
                {otherPaper.title}
              </p>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
