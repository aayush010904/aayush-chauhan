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
import { MagicCard } from '../components/ui/MagicCard';
import { AppleReveal } from '../components/ui/AppleReveal';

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
      <div className="mx-auto max-w-3xl px-5 sm:px-6 pt-28 pb-20">
        <div className="editorial-card rounded-2xl p-10 text-center">
          <h1 className="text-2xl font-bold text-ink">Publication not found</h1>
          <p className="mt-2 text-sm text-inkMuted">
            The research entry you requested does not exist.
          </p>
          <div className="mt-6">
            <Button as={Link} to="/#work" variant="primary">
              <ArrowLeft size={15} />
              <span>Back to Research</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const otherPaper = research[(currentIndex + 1) % research.length];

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

        {/* Compact Above-the-Fold Split Hero */}
        <AppleReveal mode="blur" immediate className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                <BookOpen size={11} />
                Published Research
              </Badge>
              <Badge variant="mono">{item.year}</Badge>
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-ink leading-[1.08]">
              {item.title}
            </h1>
            <p className="mt-2 font-mono text-xs sm:text-sm text-accent">{item.publication}</p>
            <p className="mt-3 text-sm text-inkMuted leading-relaxed">{item.abstract}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.domain.map((domain) => (
                <Badge key={domain} variant="mono">
                  {domain}
                </Badge>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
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
            <div className="lg:col-span-6 editorial-card rounded-2xl overflow-hidden">
              <div className="aspect-[16/9] bg-surfaceMuted overflow-hidden">
                <img src={item.cover} alt={item.title} className="h-full w-full object-cover" />
              </div>
            </div>
          )}
        </AppleReveal>

        {/* Methodology & Results */}
        <AppleReveal mode="blur" immediate delay={0.08} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="editorial-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 text-accent">
              <FlaskConical size={15} />
              <h2 className="text-sm font-bold text-ink">Methodology</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-inkMuted leading-relaxed">
              {item.methodology}
            </p>
          </div>

          <div className="editorial-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 text-accent">
              <BarChart3 size={15} />
              <h2 className="text-sm font-bold text-ink">Results</h2>
            </div>
            <p className="mt-2.5 text-[13px] sm:text-sm text-inkMuted leading-relaxed">
              {item.results}
            </p>
          </div>
        </AppleReveal>

        {/* Navigation to Other Paper */}
        {otherPaper && otherPaper.slug !== item.slug && (
          <nav
            aria-label="More research"
            className="mt-6 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <MagicCard>
              <Link to="/#work" className="flex flex-col justify-between p-4 h-full group">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-inkSubtle">
                  <ArrowLeft size={13} />
                  All work
                </span>
                <p className="mt-1.5 text-sm font-bold text-ink group-hover:text-accent transition-colors">
                  Projects &amp; Publications
                </p>
              </Link>
            </MagicCard>

            <MagicCard>
              <Link
                to={`/research/${otherPaper.slug}`}
                className="flex flex-col justify-between p-4 h-full text-left sm:text-right group"
              >
                <span className="inline-flex items-center sm:justify-end gap-1.5 font-mono text-[11px] text-inkSubtle">
                  Next publication
                  <ArrowRight size={13} />
                </span>
                <p className="mt-1.5 text-sm font-bold text-ink group-hover:text-accent transition-colors">
                  {otherPaper.title}
                </p>
              </Link>
            </MagicCard>
          </nav>
        )}
      </div>
    </article>
  );
}
