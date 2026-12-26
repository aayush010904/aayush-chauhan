import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectFilters, projects } from '../data/portfolioData';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <div className="max-w-[1120px] mx-auto px-gutter-md sm:px-gutter-lg md:px-gutter-xl pt-gutter-sm sm:py-section flex flex-col gap-gutter-md sm:gap-section">
      {/* 1. Page Header & M3 Filter Chip Row */}
      <header className="flex flex-col gap-gutter-sm sm:gap-gutter-md">
        <h1 className="hidden sm:block font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
          Projects
        </h1>
        <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
          AI systems, deep learning models, computer vision pipelines, and native Linux desktop tools.
        </p>

        {/* M3 Filter Chip Row (zero borders, solid tonal surfaces) */}
        <div
          role="group"
          aria-label="Filter projects by domain"
          className="flex items-center sm:flex-wrap gap-gutter-xs sm:gap-gutter-sm overflow-x-auto no-scrollbar py-1 sm:pt-gutter-xs"
        >
          {projectFilters.map((chip) => {
            const isSelected = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(chip.id)}
                className={`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md h-9 sm:h-auto sm:py-gutter-xs sm:min-h-8 rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container'
                    : 'bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-secondary-container/60 dark:hover:bg-dark-secondary-container/60'
                }`}
              >
                {isSelected && (
                  <span className="material-symbols-rounded text-[16px] sm:text-[18px]" aria-hidden="true">
                    check
                  </span>
                )}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* 2. Project Showcase List */}
      <section aria-label="Project showcase list" className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="bg-surface-container dark:bg-dark-surface-container rounded-panel sm:rounded-xl p-gutter-lg sm:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center"
          >
            {/* Compact Mobile Header (shown above diagram on <1024px) */}
            <div className="lg:hidden flex flex-col gap-gutter-xs">
              <span className="inline-flex self-start px-gutter-sm py-1 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                {project.mobileCategory}
              </span>
              <h2 className="font-title text-title-lg text-on-surface dark:text-dark-on-surface">
                {project.mobileDirectoryTitle}
              </h2>
            </div>

            {/* Left 5 cols (Desktop): Schematic Architecture Flow */}
            <div className="lg:col-span-5 bg-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col gap-1.5 sm:gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                {project.architectureFlowTitle}
              </span>

              {/* Compact (<600px) single pill flow matching MobileProjects.html */}
              <div className="sm:hidden font-mono text-label-sm text-on-primary-container dark:text-dark-on-primary-container bg-primary-container dark:bg-dark-primary-container rounded-md px-3 py-2">
                {project.mobileFlowText}
              </div>

              {/* Medium+ vertical schematic blocks matching ProjectsDirectory.html */}
              <div className="hidden sm:flex flex-col gap-gutter-xs">
                {project.directoryFlowSteps.map((step, index) => {
                  const isLast = index === project.directoryFlowSteps.length - 1;
                  const showArrow = !isLast && !step.noArrowAfter;
                  return (
                    <div key={step.label} className="flex flex-col gap-gutter-xs">
                      <div
                        className={`rounded-md px-gutter-md py-gutter-sm font-mono text-mono-metric ${
                          step.emphasis === 'primary'
                            ? 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
                            : 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                        }`}
                      >
                        {step.label}
                      </div>
                      {showArrow && (
                        <div className="flex justify-center text-primary dark:text-dark-primary">
                          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                            arrow_downward
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 7 cols: Metadata, stats tiles, takeaways, actions */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="hidden lg:flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-gutter-sm py-gutter-xs rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                  {project.directoryCategory}
                </span>
                <h2 className="font-title text-title-lg text-on-surface dark:text-dark-on-surface">
                  {project.directoryTitle}
                </h2>
              </div>

              {/* Compact: 2 stat tiles */}
              <div className="sm:hidden grid grid-cols-2 gap-gutter-sm">
                {project.mobileStats.map((stat) => (
                  <div
                    key={stat.value}
                    className="bg-surface-container-high dark:bg-dark-surface-container-high rounded-md p-gutter-sm flex flex-col"
                  >
                    <span className="font-mono text-mono-metric tabular-nums text-primary dark:text-dark-primary">
                      {stat.value}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Medium+: 3 stat tiles */}
              <div className="hidden sm:grid grid-cols-3 gap-gutter-sm">
                {project.directoryStats.map((stat) => (
                  <div
                    key={stat.value}
                    className="bg-surface-container-high dark:bg-dark-surface-container-high rounded-md p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <span className="font-mono text-mono-metric tabular-nums text-primary dark:text-dark-primary">
                      {stat.value}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <ul className="hidden sm:flex flex-col gap-gutter-xs text-body-md text-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md">
                {project.directoryBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-gutter-sm sm:pt-gutter-xs">
                <Link
                  to={`/projects/${project.slug}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center px-gutter-md sm:px-gutter-lg py-gutter-sm min-h-[40px] rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  Read Case Study
                </Link>
                {project.links.website && (
                  <a
                    href={project.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-gutter-md py-gutter-sm min-h-[40px] rounded-full bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface dark:text-dark-on-surface hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
                  >
                    <span>Landing Page</span>
                    <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                )}
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-gutter-md py-gutter-sm min-h-[40px] rounded-full text-primary dark:text-dark-primary hover:bg-primary-container/40 dark:hover:bg-dark-primary-container/40 font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span>GitHub</span>
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
