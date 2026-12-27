import { Link } from 'react-router-dom';
import { experienceData, homeSkills, profile, projects } from '../data/portfolioData';

export default function HomePage() {
  const selectedProjects = projects.filter((p) => p.featuredHome).slice(0, 2);

  return (
    <div className="max-w-[1120px] mx-auto px-gutter-md sm:px-gutter-lg md:px-gutter-xl pt-gutter-sm sm:py-section flex flex-col gap-gutter-lg sm:gap-section">
      {/* 1. Hero Section (Clean editorial layout directly on canvas, zero hero card box) */}
      <section aria-labelledby="hero-name" className="flex flex-col items-start gap-gutter-sm sm:gap-gutter-md sm:pt-gutter-md">
        <div className="flex items-center gap-gutter-md sm:gap-gutter-lg">
          <img
            src={profile.avatar}
            alt={profile.name}
            width="80"
            height="80"
            decoding="async"
            fetchPriority="high"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shrink-0"
          />
          <div className="flex flex-col gap-0.5 sm:gap-gutter-xs">
            <span className="sm:hidden font-label text-label-sm text-primary dark:text-dark-primary tracking-wide">
              {profile.eyebrowMobile}
            </span>
            <span className="hidden sm:inline font-label text-label-lg text-primary dark:text-dark-primary tracking-wide">
              {profile.eyebrowDesktop}
            </span>
            <h1
              id="hero-name"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface dark:text-dark-on-surface text-balance"
            >
              {profile.name}
            </h1>
          </div>
        </div>

        <p className="font-body text-body-lg sm:font-headline sm:text-headline-md text-on-surface-variant dark:text-dark-on-surface-variant max-w-[760px] text-pretty">
          {profile.headline}
        </p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-[12px] w-full sm:w-auto pt-gutter-xs sm:pt-gutter-sm">
          <Link
            to="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:opacity-90 font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            View Projects
          </Link>
          <a
            href={profile.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            Download Resume
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            className="hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-sm min-h-[44px] rounded-full text-primary dark:text-dark-primary hover:bg-primary-container/40 dark:hover:bg-dark-primary-container/40 font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            {profile.contact.email}
          </a>
        </div>
        {/* H3: Two-Line Micro-Meta (cardless hairline ledger) */}
        <dl
          aria-label="Current focus and track record"
          className="w-full mt-gutter-sm sm:mt-gutter-md pt-gutter-md border-t border-on-surface/[0.12] dark:border-dark-on-surface/[0.14] flex flex-col gap-gutter-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-gutter-md items-baseline">
            <dt className="sm:col-span-2 inline-flex items-center gap-2 font-mono text-label-sm uppercase tracking-wider text-primary dark:text-dark-primary">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400 motion-safe:animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span>Now</span>
            </dt>
            <dd className="sm:col-span-10 font-body text-body-md text-on-surface dark:text-dark-on-surface text-pretty">
              <span className="sm:hidden">{profile.heroMeta.nowMobile}</span>
              <span className="hidden sm:inline">{profile.heroMeta.nowDesktop}</span>
            </dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-gutter-md items-baseline">
            <dt className="sm:col-span-2 font-mono text-label-sm uppercase tracking-wider text-on-surface-variant dark:text-dark-on-surface-variant">
              Track Record
            </dt>
            <dd className="sm:col-span-10 font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              <span className="sm:hidden">{profile.heroMeta.trackRecordMobile}</span>
              <span className="hidden sm:inline">{profile.heroMeta.trackRecordDesktop}</span>
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Selected Projects Preview (2 featured projects on both mobile & desktop) */}
      <section aria-labelledby="selected-work-heading" className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2
            id="selected-work-heading"
            className="font-title text-title-lg sm:font-headline sm:text-headline-lg text-on-surface dark:text-dark-on-surface"
          >
            Selected Work
          </h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-gutter-xs sm:px-gutter-md sm:py-gutter-xs rounded-full text-primary dark:text-dark-primary sm:hover:bg-primary-container/40 dark:sm:hover:bg-dark-primary-container/40 font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            <span className="sm:hidden">All {projects.length}</span>
            <span className="hidden sm:inline">All {projects.length} Projects</span>
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm sm:gap-gutter-lg items-stretch">
          {selectedProjects.map((project) => (
            <article
              key={project.id}
              className="flex bg-surface-container dark:bg-dark-surface-container rounded-card sm:rounded-xl p-gutter-lg sm:p-[28px] flex-col justify-between gap-gutter-sm sm:gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-sm sm:gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs sm:gap-gutter-sm">
                  <span className="px-gutter-sm sm:px-gutter-md py-1 sm:py-gutter-xs rounded-full bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    {project.category}
                  </span>
                  <span className="px-gutter-sm sm:px-gutter-md py-1 sm:py-gutter-xs rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-mono text-label-sm sm:text-mono-metric tabular-nums">
                    <span className="sm:hidden">{project.homeMetricMobile}</span>
                    <span className="hidden sm:inline">{project.homeMetric}</span>
                  </span>
                </div>
                <h3 className="font-title text-title-md sm:text-title-lg text-on-surface dark:text-dark-on-surface">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change ease-state-change"
                  >
                    {project.shortTitle === 'Intelligent Document Q&A'
                      ? project.title
                      : project.shortTitle}
                  </Link>
                </h3>
                <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  <span className="sm:hidden">{project.homeSummaryMobile}</span>
                  <span className="hidden sm:inline">{project.homeSummary}</span>
                </p>
              </div>

              <div className="flex items-center justify-between gap-gutter-md pt-1 sm:pt-gutter-xs">
                <span className="font-label text-label-sm sm:font-body sm:text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="sm:hidden">{project.homeStackMobile}</span>
                  <span className="hidden sm:inline">{project.homeStack}</span>
                </span>
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`Read ${project.shortTitle} case study`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface dark:text-dark-on-surface hover:bg-secondary-container dark:hover:bg-dark-secondary-container hover:text-on-secondary-container dark:hover:text-dark-on-secondary-container transition-colors duration-state-change ease-state-change shrink-0"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Link
          to="/projects"
          className="sm:hidden w-full inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg"
        >
          <span>Show All {projects.length} Projects</span>
          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </section>

      {/* 3. Skills — S1 Hairline Spec Rows (cardless breathing room between Selected Work & Experience) */}
      <section aria-labelledby="skills-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2
            id="skills-heading"
            className="font-title text-title-lg sm:font-headline sm:text-headline-lg text-on-surface dark:text-dark-on-surface"
          >
            Skills
          </h2>
          <Link
            to="/experience"
            className="inline-flex items-center gap-gutter-xs sm:px-gutter-md sm:py-gutter-xs rounded-full text-primary dark:text-dark-primary sm:hover:bg-primary-container/40 dark:sm:hover:bg-dark-primary-container/40 font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            <span>Full Matrix</span>
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>

        <dl className="border-y border-on-surface/[0.12] dark:border-dark-on-surface/[0.14] divide-y divide-on-surface/[0.08] dark:divide-dark-on-surface/[0.08]">
          {homeSkills.map((group) => (
            <div
              key={group.category}
              className="py-3.5 sm:py-gutter-md grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-gutter-md items-baseline"
            >
              <dt className="sm:col-span-3 font-mono text-label-sm sm:text-mono-metric text-primary dark:text-dark-primary">
                {group.category}
              </dt>
              <dd className="sm:col-span-9 font-body text-body-md sm:text-body-lg leading-relaxed">
                {group.items.map((item, idx) => (
                  <span key={item.name}>
                    <span
                      className={
                        item.core
                          ? 'font-medium text-on-surface dark:text-dark-on-surface'
                          : 'text-on-surface-variant dark:text-dark-on-surface-variant'
                      }
                    >
                      {item.name}
                    </span>
                    {idx < group.items.length - 1 && (
                      <span
                        className="mx-2 text-on-surface-variant/45 dark:text-dark-on-surface-variant/45 select-none"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 4. Recent Experience Snapshot */}
      <section
        aria-labelledby="recent-experience-heading"
        className="bg-surface-container dark:bg-dark-surface-container rounded-panel sm:rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg"
      >
        <h2 id="recent-experience-heading" className="sr-only">
          Recent Experience
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md sm:gap-gutter-xl">
          {experienceData.map((exp) => (
            <div key={exp.id} className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md sm:text-title-lg text-on-surface dark:text-dark-on-surface">
                {exp.shortOrg}
              </h3>
              <span className="font-label text-label-sm sm:text-label-lg text-primary dark:text-dark-primary">
                <span className="sm:hidden">{exp.homeRoleLineMobile || exp.homeRoleLine}</span>
                <span className="hidden sm:inline">{exp.homeRoleLine}</span>
              </span>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant text-pretty sm:pt-gutter-xs">
                <span className="sm:hidden">{exp.homeSummaryMobile}</span>
                <span className="hidden sm:inline">{exp.homeSummary}</span>
              </p>
            </div>
          ))}
        </div>

        <div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-gutter-xs sm:px-gutter-md sm:py-gutter-xs sm:-ml-gutter-md rounded-full text-primary dark:text-dark-primary sm:hover:bg-primary-container/40 dark:sm:hover:bg-dark-primary-container/40 font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            <span>Full Experience &amp; Publications</span>
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>

      {/* 5. Compact Mobile Contact Card (matches MobileHome.html) */}
      <section
        aria-labelledby="mobile-contact-heading"
        className="sm:hidden bg-surface-container dark:bg-dark-surface-container rounded-panel p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="mobile-contact-heading"
            className="font-title text-title-lg text-on-surface dark:text-dark-on-surface"
          >
            Contact
          </h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Open to ML/AI engineering roles, research collaborations, and consulting.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <a
            href={`mailto:${profile.contact.email}`}
            className="bg-surface-container-high dark:bg-dark-surface-container-high rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between"
          >
            <span className="font-label text-label-lg text-on-surface dark:text-dark-on-surface truncate">
              {profile.contact.email}
            </span>
            <span className="material-symbols-rounded text-[18px] text-primary dark:text-dark-primary shrink-0" aria-hidden="true">
              mail
            </span>
          </a>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface-container-high dark:bg-dark-surface-container-high rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between"
            >
              <span className="font-label text-label-lg text-on-surface dark:text-dark-on-surface">
                GitHub
              </span>
              <span className="material-symbols-rounded text-[18px] text-primary dark:text-dark-primary" aria-hidden="true">
                arrow_outward
              </span>
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface-container-high dark:bg-dark-surface-container-high rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between"
            >
              <span className="font-label text-label-lg text-on-surface dark:text-dark-on-surface">
                LinkedIn
              </span>
              <span className="material-symbols-rounded text-[18px] text-primary dark:text-dark-primary" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>
        </div>

        <Link
          to="/contact"
          className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary font-label text-label-lg"
        >
          <span>Send a Message</span>
          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </section>

      {/* 6. Minimal Footer (Medium/Expanded/Large) */}
      <footer className="hidden sm:flex pt-gutter-lg flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
          {profile.name} • {profile.domain}
        </span>
        <div className="flex items-center gap-gutter-lg">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            GitHub
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            className="font-label text-label-lg text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            Email
          </a>
        </div>
      </footer>
    </div>
  );
}
