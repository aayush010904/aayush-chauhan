import {
  certifications,
  education,
  experienceData,
  leadershipHonors,
  publications,
  skillsMatrix,
} from '../data/portfolioData';

export default function ExperiencePage() {
  return (
    <div className="max-w-[1120px] mx-auto px-gutter-md sm:px-gutter-lg md:px-gutter-xl pt-gutter-sm sm:py-section flex flex-col gap-gutter-lg sm:gap-[40px]">
      {/* 1. Header */}
      <header className="flex flex-col gap-gutter-sm">
        <h1 className="sr-only sm:not-sr-only font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
          Experience &amp; Research
        </h1>
        <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
          Defense R&amp;D, international engineering simulations, peer-reviewed publications, and technical leadership.
        </p>
      </header>

      {/* 2. Professional Experience */}
      <section aria-label="Professional experience" className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
        {experienceData.map((exp) => (
          <article
            key={exp.id}
            className="bg-surface-container dark:bg-dark-surface-container rounded-panel sm:rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-lg text-on-surface dark:text-dark-on-surface">
                {exp.organization}
              </h2>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-mono text-label-sm sm:text-mono-metric tabular-nums">
                {exp.periodBadge}
              </span>
            </div>
            <p className="font-title text-title-md text-primary dark:text-dark-primary">
              {exp.role}
            </p>
            <ul className="flex flex-col gap-gutter-xs text-body-md text-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md">
              {exp.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* 3. Publications & Leadership */}
      <section aria-label="Publications and leadership" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
        {/* Left: Peer-Reviewed Publications */}
        <div className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">
            Peer-Reviewed Publications
          </h2>
          {publications.map((pub) => (
            <a
              key={pub.id}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-surface-container dark:bg-dark-surface-container hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high rounded-card p-gutter-lg flex flex-col gap-gutter-sm transition-colors duration-state-change ease-state-change"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="inline-flex self-start px-gutter-md py-gutter-xs rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                  {pub.venue}
                </span>
                <span
                  className="material-symbols-rounded text-[18px] text-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-primary dark:group-hover:text-dark-primary transition-colors duration-state-change ease-state-change"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
                {pub.title}
              </h3>
            </a>
          ))}
        </div>

        {/* Right: Leadership & Honors */}
        <div className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">
            Leadership &amp; Honors
          </h2>
          <div className="bg-surface-container dark:bg-dark-surface-container rounded-card p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
            {leadershipHonors.map((item) => (
              <div key={item.title} className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-rounded text-[20px] text-primary dark:text-dark-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Education & Certifications */}
      <section aria-label="Education and certifications" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
        <div className="bg-surface-container dark:bg-dark-surface-container rounded-panel p-gutter-lg sm:p-[28px] flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-lg text-on-surface dark:text-dark-on-surface">
              {education.institution}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              {education.degree}
            </p>
          </div>
          <div>
            <span className="inline-flex px-gutter-md py-gutter-xs rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-mono text-label-sm sm:text-mono-metric tabular-nums">
              {education.badge}
            </span>
          </div>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            {education.coursework}
          </p>
        </div>

        <div className="bg-surface-container dark:bg-dark-surface-container rounded-panel p-gutter-lg sm:p-[28px] flex flex-col justify-between gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface dark:text-dark-on-surface">
            Certifications
          </h2>
          <div className="flex flex-col gap-gutter-md">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-gutter-md">
                <span
                  className="material-symbols-rounded text-[20px] text-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-body text-body-lg text-on-surface dark:text-dark-on-surface">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Technical Skills Matrix */}
      <section
        aria-labelledby="skills-heading"
        className="bg-surface-container dark:bg-dark-surface-container rounded-panel sm:rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg"
      >
        <h2
          id="skills-heading"
          className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface"
        >
          Technical Skills Matrix
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
          {skillsMatrix.map((group) => (
            <div
              key={group.category}
              className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                {group.category}
              </h3>
              <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
                {group.items}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
