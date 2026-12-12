import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { Reveal } from '../ui/Reveal';
import { Dialog } from '../ui/Dialog';
import { cn } from '../../lib/utils';

const BRIEF_SUMMARY = {
  ISG: 'Multinational simulated Mars habitat engineering and mission communications.',
  WDB: 'Automated PyTorch RCS signature prediction with CadQuery, cutting runs from days to hours.',
  VF: 'Outreach and feedback analysis for the Tobacco-Free India campaign.',
};

const ROLE_TAGS = {
  ISG: ['Mars Sim', 'Mission Comms', 'Team India'],
  WDB: ['PyTorch', 'CadQuery', 'Days to Hours'],
  VF: ['Outreach', 'User Feedback'],
};

export default function ExperienceSection() {
  const [expandedMap, setExpandedMap] = useState({});
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const isgGallery = profile.experience[0]?.gallery || [];

  const toggleCard = (key) => {
    setExpandedMap((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    if (!isgGallery.length) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + isgGallery.length) % isgGallery.length,
    );
  }, [isgGallery.length]);

  const showNext = useCallback(() => {
    if (!isgGallery.length) return;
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

  return (
    <section
      id="experience"
      data-nav-theme="dark"
      style={{
        background:
          'linear-gradient(to bottom, #9FAAC6 0%, #636F92 8%, #2E3758 18%, #101733 30%, #070B1C 44%, #070B1C 100%)',
      }}
      className="relative min-h-[100dvh] flex flex-col justify-center text-[#FBFBF9] pt-20 pb-12 sm:pt-22 sm:pb-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Centered Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs text-[#D3CCE0]">Field &amp; lab log</span>
          <h2 className="mt-1 type-heading font-serif font-normal text-[#FBFBF9]">
            Experience
          </h2>
          <p className="mt-1.5 text-sm text-[#D3CCE0]">
            Select any mission or internship card to read the technical details.
          </p>
        </Reveal>

        {/* 3-Column Stage on lg+: Mars Dome (Left) · Frosted Cards (Center) · Naval Radar (Right) */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Flanking Hand-Drawn Scene: Mars Habitat Dome */}
          <Reveal className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center">
            <div className="w-full max-w-[210px]">
              <img
                src="/img/scenes/mars-dome.jpg"
                alt="Hand-drawn illustration of a Mars simulation habitat dome under a starry night sky"
                className="w-full h-auto rounded-2xl scene-feather-radial select-none pointer-events-none"
              />
            </div>
          </Reveal>

          {/* Center Timeline Rail + Borderless Frosted Glass Cards */}
          <div className="lg:col-span-8 relative">
            <div
              aria-hidden="true"
              className="absolute left-[11px] top-6 bottom-6 w-px bg-white/15"
            />

            <div className="space-y-3.5">
              {profile.experience.map((item, idx) => {
                const isExpanded = Boolean(expandedMap[item.company]);
                const panelId = `exp-panel-${idx}`;
                const gallery = item.gallery || [];
                const briefLine = BRIEF_SUMMARY[item.mark] || item.impact;
                const tags = ROLE_TAGS[item.mark] || [];

                return (
                  <Reveal key={item.company} delay={idx * 65}>
                    <div className="relative pl-7 sm:pl-9">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute left-[7px] top-6 h-2.5 w-2.5 rounded-full bg-[#FF703A] transition-shadow duration-200',
                          isExpanded
                            ? 'ring-4 ring-[#FF703A]/25'
                            : 'ring-4 ring-[#070B1C]',
                        )}
                      />

                      <div
                        className={cn(
                          'rounded-2xl backdrop-blur-xl transition-colors duration-200 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.22)]',
                          isExpanded
                            ? 'bg-white/[0.11]'
                            : 'bg-white/[0.06] hover:bg-white/[0.09]',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => toggleCard(item.company)}
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          className="w-full text-left p-4 sm:p-5 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF703A] rounded-t-2xl"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                            <div className="min-w-0">
                              <h3 className="text-base sm:text-lg font-semibold text-[#FBFBF9] group-hover:text-white leading-snug">
                                {item.company}
                              </h3>
                              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#D3CCE0] tabular-nums">
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin size={12} className="text-[#FF703A]" aria-hidden="true" />
                                  <span>{item.location}</span>
                                </span>
                                <span>{item.duration}</span>
                              </div>
                            </div>

                            <span className="self-start shrink-0 rounded-full bg-white/10 px-3 py-0.5 font-mono text-xs text-[#FF703A] group-hover:bg-white/15 transition-colors whitespace-nowrap">
                              {isExpanded ? 'Hide −' : 'Details +'}
                            </span>
                          </div>

                          <p className="mt-2 text-sm text-[#E9E7F2] leading-relaxed">
                            {briefLine}
                          </p>
                        </button>

                        {gallery.length > 0 && (
                          <div className="relative z-10 px-4 sm:px-5 pb-4 pt-0">
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D3CCE0]">
                                <Images size={12} className="text-[#FF703A]" aria-hidden="true" />
                                <span>Mission archive</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => openLightbox(0)}
                                className="font-mono text-xs text-[#FF703A] hover:underline cursor-pointer"
                              >
                                Open gallery ({gallery.length})
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              {gallery.map((photo, pIdx) => (
                                <button
                                  key={photo.src}
                                  type="button"
                                  onClick={() => openLightbox(pIdx)}
                                  aria-label={`View mission photo ${pIdx + 1}: ${photo.alt}`}
                                  className="group/thumb relative h-11 w-16 sm:h-12 sm:w-20 rounded-xl overflow-hidden bg-white/10 transition-transform hover:scale-[1.03] cursor-pointer shrink-0"
                                >
                                  <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    className="h-full w-full object-cover transition-opacity group-hover/thumb:opacity-90"
                                  />
                                  <span className="pointer-events-none absolute right-1 bottom-1 h-4 w-4 rounded-full bg-[#070B1C]/80 text-[#FBFBF9] grid place-items-center opacity-0 group-hover/thumb:opacity-100 transition-opacity">
                                    <Expand size={9} aria-hidden="true" />
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div
                          id={panelId}
                          className={cn('accordion-grid', isExpanded && 'accordion-open')}
                        >
                          <div className="accordion-inner">
                            <div className="px-4 sm:px-5 pb-5 pt-3 bg-white/[0.03] space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-xs text-[#FBFBF9]">
                                  Role: <span className="text-[#D3CCE0]">{item.role}</span>
                                </span>
                                {tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5">
                                    {tags.map((tag) => (
                                      <span
                                        key={tag}
                                        className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs text-[#D3CCE0]"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              <p className="text-sm text-[#E9E7F2] leading-relaxed">
                                {item.impact}
                              </p>

                              {item.highlights?.length > 0 && (
                                <ul className="space-y-1.5 pt-0.5">
                                  {item.highlights.map((bullet) => (
                                    <li
                                      key={bullet}
                                      className="border-l-2 border-[#FF703A]/55 pl-3 text-sm text-[#D3CCE0] leading-relaxed"
                                    >
                                      {bullet}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Flanking Hand-Drawn Scene: Naval Radar */}
          <Reveal className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center">
            <div className="w-full max-w-[210px]">
              <img
                src="/img/scenes/naval-radar.jpg"
                alt="Hand-drawn illustration of a naval stealth vessel and radar sweep at night"
                className="w-full h-auto rounded-2xl scene-feather-radial select-none pointer-events-none"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* ISG 2026 Photo Gallery Lightbox Modal (Borderless Frosted Glass) */}
      <Dialog
        open={lightboxIndex !== null}
        onClose={closeLightbox}
        variant="dark"
        title="International Space Games 2026 Gallery"
        className="max-w-4xl"
      >
        {lightboxIndex !== null && isgGallery[lightboxIndex] && (
          <div className="flex flex-col flex-1 min-h-0 text-[#FBFBF9]">
            <div className="px-5 py-3.5 pr-14 flex items-center justify-between gap-3 bg-white/[0.04] shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#FF703A]">ISG 2026, Moscow</p>
                <p className="text-sm font-medium text-[#FBFBF9] truncate">
                  {isgGallery[lightboxIndex].alt}
                </p>
              </div>
              <span className="font-mono text-xs text-[#D3CCE0] tabular-nums shrink-0">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(isgGallery.length).padStart(2, '0')}
              </span>
            </div>

            <div className="relative flex-1 min-h-[240px] sm:min-h-[380px] flex items-center justify-center overflow-hidden p-3 sm:p-5">
              <img
                key={isgGallery[lightboxIndex].src}
                src={isgGallery[lightboxIndex].src}
                alt={isgGallery[lightboxIndex].alt}
                className="max-h-[58svh] max-w-full w-auto rounded-2xl object-contain shadow-xl"
              />

              {isgGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/15 backdrop-blur-md text-[#FBFBF9] hover:bg-white/25 grid place-items-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/15 backdrop-blur-md text-[#FBFBF9] hover:bg-white/25 grid place-items-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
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
                        'relative h-12 w-20 rounded-xl overflow-hidden shrink-0 transition-opacity cursor-pointer',
                        active
                          ? 'ring-2 ring-[#FF703A] opacity-100'
                          : 'opacity-55 hover:opacity-90',
                      )}
                    >
                      <img src={photo.src} alt="" className="h-full w-full object-cover" />
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline font-mono text-xs text-[#D3CCE0]">
                Arrow keys or Esc to close
              </span>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
