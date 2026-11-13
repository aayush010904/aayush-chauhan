import { Briefcase } from 'lucide-react';
import { useEffect, useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import ScrollReveal from '../components/animation/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../components/animation/StaggerContainer';
import { profile } from '../data/portfolioData';

export default function ExperiencePage() {
  const experiences = [...profile.experience].sort((a, b) => b.startDate.localeCompare(a.startDate));
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (!selectedPhoto) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedPhoto]);

  return (
    <div className="space-y-5 pb-6">
      <ScrollReveal>
        <section>
          <h1 className="text-3xl font-bold mb-1.5">Experience</h1>
          <p className="text-textMuted text-[15px]">A look at my professional experience.</p>
        </section>
      </ScrollReveal>

      {profile.experience.length ? (
        <StaggerContainer className="relative space-y-4 pl-5 md:pl-7 before:absolute before:left-[7px] md:before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-white/10">
          {experiences.map((item) => (
            <StaggerItem key={`${item.company}-${item.role}`} className="relative">
              <span className="absolute -left-5 md:-left-7 top-5 h-3.5 w-3.5 md:h-5 md:w-5 rounded-full border-2 border-accent bg-base shadow-[0_0_12px_rgba(56,189,248,0.25)]" />
              <GlassCard className="p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-16 w-16 md:h-20 md:w-20 shrink-0 place-items-center text-accent">
                    {item.logo ? (
                      <img src={item.logo} alt={`${item.company} logo`} className="h-full w-full object-contain" />
                    ) : (
                      <span className="text-[11px] font-black tracking-tight">{item.mark || <Briefcase size={18} />}</span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">{item.duration}</p>
                    <p className="text-sm text-textMuted mt-1">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                    <h2 className="font-semibold text-lg md:text-xl leading-snug mt-1.5">{item.role}</h2>
                    {item.highlights?.length ? (
                      <ul className="mt-3 space-y-2 text-sm text-slate-300 leading-relaxed">
                        {item.highlights.map((highlight) => <li key={highlight} className="flex gap-2"><span className="text-accent">•</span><span>{highlight}</span></li>)}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-300 mt-3 leading-relaxed">{item.impact}</p>
                    )}
                  </div>
                </div>
                {item.gallery?.length > 0 && (
                  <div className="mt-5 -mx-1 overflow-x-auto scroll-container scrollbar-thin pb-3">
                    <div className="flex w-max items-center gap-3 px-1 py-2">
                      {item.gallery.map((photo, index) => (
                        <button
                          key={photo.src || photo}
                          type="button"
                          onClick={() => setSelectedPhoto({ src: photo.src || photo, alt: photo.alt || `${item.company} photo ${index + 1}` })}
                          aria-label={`View ${photo.alt || `ISG photo ${index + 1}`} larger`}
                          className={`group relative h-32 w-48 md:h-40 md:w-60 overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-lg transition duration-300 hover:z-10 hover:scale-105 hover:rotate-0 ${index % 3 === 0 ? '-rotate-2' : index % 3 === 1 ? 'translate-y-2 rotate-1' : '-translate-y-1 rotate-2'}`}
                        >
                          <img src={photo.src || photo} alt={photo.alt || `${item.company} photo ${index + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-7 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">View photo</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <GlassCard className="p-5">
          <p className="text-sm text-textMuted">Experience details will appear here.</p>
        </GlassCard>
      )}

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={() => setSelectedPhoto(null)}
        >
          <button type="button" aria-label="Close enlarged photo" className="absolute right-5 top-5 rounded-full bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20" onClick={() => setSelectedPhoto(null)}>Close</button>
          <img src={selectedPhoto.src} alt={selectedPhoto.alt} className="max-h-[88vh] max-w-[94vw] rounded-lg object-contain shadow-2xl" onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
