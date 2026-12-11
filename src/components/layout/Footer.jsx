import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/portfolioData';

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <span className="text-sm font-semibold text-ink tracking-tight">{profile.name}</span>
          <p className="text-xs text-inkMuted">
            © {new Date().getFullYear()} AI/ML and Backend Engineer, {profile.location}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:border-lineStrong grid place-items-center transition-colors"
          >
            <Github size={15} />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:border-lineStrong grid place-items-center transition-colors"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label="Email"
            className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:border-lineStrong grid place-items-center transition-colors"
          >
            <Mail size={15} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-line bg-surface text-xs font-medium text-inkMuted hover:text-ink hover:border-lineStrong transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
