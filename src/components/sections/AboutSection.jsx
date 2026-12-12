import { useMemo, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import Badge from '../ui/Badge';
import Reveal from '../ui/Reveal';
import { cn } from '../../lib/utils';

export default function AboutSection() {
  const education = profile.education[0];
  const categories = useMemo(() => Object.keys(profile.skillCategories), []);
  const [selectedCategory, setSelectedCategory] = useState(() => Object.keys(profile.skillCategories)[0] || 'Languages');

  const visibleSkills = useMemo(() => {
    return (profile.skillCategories[selectedCategory] || []).map((item) => ({
      ...item,
      category: selectedCategory,
    }));
  }, [selectedCategory]);

  return (
    <section
      id="about"
      style={{
        background:
          'linear-gradient(to bottom, #F5F6F8 0%, #FBFBF9 30%, #EAEEF5 72%, #9FAAC6 100%)',
      }}
      className="relative min-h-[100dvh] flex flex-col justify-center pt-20 pb-12 sm:pt-20 sm:pb-14 px-4 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl space-y-5 sm:space-y-6">
        {/* Top Editorial Intro: Bio + Portrait & Education Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-serif text-[2rem] sm:text-[2.5rem] leading-[1.06] tracking-[-0.02em] text-[#1D1D1F]">
                Machines, code, and circuits.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4E4E52]">
                {profile.bio}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={70}>
              <div className="rounded-3xl bg-white/75 backdrop-blur-xl p-4 sm:p-5 flex flex-col gap-4 shadow-[0_8px_30px_rgba(29,29,31,0.05)]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <div className="h-16 w-16 rounded-2xl bg-[#FBFBF9] overflow-hidden shrink-0 shadow-sm">
                    <img
                      src="/img/pfp.png"
                      alt="Aayush Chauhan portrait"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-[#1D1D1F]">{profile.name}</h3>
                      <Badge variant="accent" className="font-mono text-[11px]">
                        B.Tech ECE, Minor in AI/ML (8.10 CGPA)
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-sm text-[#4E4E52]">{profile.role}</p>
                    <p className="mt-0.5 font-mono text-xs text-[#6E6E73]">{profile.location}</p>
                  </div>
                </div>

                {education && (
                  <div className="rounded-2xl bg-[#FBFBF9]/85 p-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <GraduationCap
                          size={17}
                          className="text-[#FF703A] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold text-[#1D1D1F] leading-snug">
                            {education.institution}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#4E4E52]">{education.degree}</p>
                          <p className="mt-1 text-xs text-[#6E6E73] leading-relaxed">
                            {education.highlights}
                          </p>
                        </div>
                      </div>
                      <Badge variant="mono" className="self-start shrink-0 text-[11px]">
                        {education.duration}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Single Frosted Card: 2023 to 2026 Milestones */}
        <Reveal>
          <div className="rounded-3xl bg-white/75 backdrop-blur-xl p-5 shadow-[0_8px_30px_rgba(29,29,31,0.05)]">
            <div className="mb-3.5 flex items-center justify-between gap-3">
              <h3 className="font-mono text-xs font-medium text-[#4E4E52]">
                2023 to 2026 milestones
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {profile.timeline.map((step) => (
                <div key={step.year} className="min-w-0">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#FF703A]">
                    {step.year}
                  </span>
                  <h4 className="mt-1 text-sm font-semibold text-[#1D1D1F] leading-snug">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E4E52]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Single Frosted Card: Skills with Category Pills on Top + Percentage Progress Bars */}
        <Reveal>
          <div className="rounded-3xl bg-white/75 backdrop-blur-xl p-5 shadow-[0_8px_30px_rgba(29,29,31,0.05)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
              <h3 className="font-mono text-xs font-medium text-[#4E4E52]">
                Skills &amp; proficiency
              </h3>

              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap gap-1.5"
              >
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                        active
                          ? 'bg-[#1D1D1F] text-[#FBFBF9]'
                          : 'bg-[#1D1D1F]/5 text-[#4E4E52] hover:bg-[#1D1D1F]/10 hover:text-[#1D1D1F]',
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {visibleSkills.map((skill) => (
                <li key={`${skill.category}-${skill.name}`}>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#1D1D1F]">{skill.name}</span>
                    <span className="font-mono text-[11px] tabular-nums text-[#4E4E52]">
                      {skill.value}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={skill.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency ${skill.value}%`}
                    className="mt-1.5 h-1.5 w-full rounded-full bg-[#1D1D1F]/10 overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-[#FF703A] transition-all duration-300"
                      style={{ width: `${skill.value}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
