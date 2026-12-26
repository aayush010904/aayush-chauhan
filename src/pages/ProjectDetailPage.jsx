import { Link, Navigate, useParams } from 'react-router-dom';
import { projects } from '../data/portfolioData';

function DiagramNode({ title, detail, emphasis }) {
  const toneClass =
    emphasis === 'primary'
      ? 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
      : emphasis === 'surface'
      ? 'bg-surface-container dark:bg-dark-surface-container text-on-surface dark:text-dark-on-surface'
      : 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container';

  return (
    <div className={`${toneClass} rounded-lg p-gutter-md flex flex-col gap-gutter-xs`}>
      <span className="font-mono text-mono-metric">{title}</span>
      <span className="font-body text-body-md">{detail}</span>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = projects[projectIndex];
  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const { caseStudy } = project;

  const topGridCols =
    caseStudy.diagramTopRowCols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';
  const bottomGridCols =
    caseStudy.diagramBottomRowCols === 1 ? 'sm:grid-cols-1' : 'sm:grid-cols-2';

  return (
    <div className="max-w-[1120px] mx-auto px-gutter-md sm:px-gutter-lg md:px-gutter-xl pt-gutter-sm sm:py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Top Breadcrumb Bar (Medium+) */}
      <div className="hidden sm:block">
        <Link
          to="/projects"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs -ml-gutter-md rounded-full text-primary dark:text-dark-primary hover:bg-primary-container/40 dark:hover:bg-dark-primary-container/40 font-label text-label-lg transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* M3 Canonical Supporting Pane Layout (8 cols main / 4 cols sticky supporting pane) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        {/* Left Main Pane (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
          {/* 1. Title Block */}
          <header className="flex flex-col items-start gap-gutter-sm sm:gap-gutter-md">
            <span className="px-gutter-sm sm:px-gutter-md py-1 sm:py-gutter-xs rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {caseStudy.caseStudyBadge || project.caseStudyBadge}
            </span>
            <h1 className="font-display text-display-sm-mobile md:text-display-sm text-on-surface dark:text-dark-on-surface text-balance">
              {project.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {caseStudy.subtitle}
            </p>
          </header>

          {/* Compact & Medium Horizontal 3-Metric Strip (matches MobileProjectDetail.html) */}
          <section aria-label="Key metrics summary" className="lg:hidden grid grid-cols-3 gap-gutter-xs sm:gap-gutter-sm">
            {caseStudy.keyMetrics.map((m) => (
              <div
                key={m.value}
                className="bg-surface-container dark:bg-dark-surface-container rounded-lg p-gutter-sm sm:p-gutter-md flex flex-col gap-0.5"
              >
                <span className="inline-flex items-center gap-1 font-mono text-title-md sm:text-title-lg tabular-nums text-primary dark:text-dark-primary">
                  {m.icon && (
                    <span className="material-symbols-rounded symbol-filled text-[18px]" aria-hidden="true">
                      {m.icon}
                    </span>
                  )}
                  <span>{m.value}</span>
                </span>
                <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  {m.mobileLabel || m.label}
                </span>
              </div>
            ))}
          </section>

          {/* 2. Architecture Visual Block (surface-container-lowest, zero border) */}
          <section
            aria-label="System architecture diagram"
            className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-card sm:rounded-panel p-gutter-md sm:p-gutter-xl flex flex-col gap-gutter-xs sm:gap-gutter-md"
          >
            <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
              {caseStudy.diagramTitle}
            </span>

            {/* Compact (<600px) vertical step stack */}
            <div className="sm:hidden flex flex-col gap-1.5 pt-1">
              {caseStudy.mobileDiagramSteps.map((step, i) => (
                <div key={step.label} className="flex flex-col gap-1.5">
                  <div
                    className={`rounded-md px-3 py-2 font-mono text-label-sm ${
                      step.emphasis === 'primary'
                        ? 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
                        : 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                    }`}
                  >
                    {step.label}
                  </div>
                  {i < caseStudy.mobileDiagramSteps.length - 1 && (
                    <div className="flex justify-center text-primary dark:text-dark-primary">
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        arrow_downward
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Medium+ multi-column flow diagram */}
            <div className="hidden sm:flex flex-col gap-gutter-md">
              <div className={`grid grid-cols-1 ${topGridCols} gap-gutter-sm items-stretch`}>
                {caseStudy.diagramTopRow.map((node) => (
                  <DiagramNode key={node.title} {...node} />
                ))}
              </div>
              <div className="flex justify-center text-primary dark:text-dark-primary">
                <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                  arrow_downward
                </span>
              </div>
              <div className={`grid grid-cols-1 ${bottomGridCols} gap-gutter-sm items-stretch`}>
                {caseStudy.diagramBottomRow.map((node) => (
                  <DiagramNode key={node.title} {...node} />
                ))}
              </div>
            </div>
          </section>

          {/* 3. Deep-Dive Technical Sections */}
          <section className="flex flex-col gap-gutter-xs sm:gap-gutter-sm">
            <h2 className="font-title text-title-lg sm:font-headline sm:text-headline-md text-on-surface dark:text-dark-on-surface">
              Problem &amp; Constraints
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {caseStudy.problem}
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm sm:gap-gutter-md">
            <h2 className="font-title text-title-lg sm:font-headline sm:text-headline-md text-on-surface dark:text-dark-on-surface">
              System Architecture &amp; Methodology
            </h2>
            <ol className="flex flex-col gap-gutter-sm sm:gap-gutter-md text-body-md sm:text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant list-decimal pl-gutter-lg">
              {caseStudy.methodology.map((item) => (
                <li key={item.lead}>
                  <strong className="text-on-surface dark:text-dark-on-surface font-medium">
                    {item.lead}
                  </strong>{' '}
                  {item.text}
                </li>
              ))}
            </ol>
          </section>

          <section className="flex flex-col gap-gutter-sm sm:gap-gutter-md">
            <h2 className="font-title text-title-lg sm:font-headline sm:text-headline-md text-on-surface dark:text-dark-on-surface">
              Benchmarks &amp; Evaluation
            </h2>
            <div className="bg-surface-container dark:bg-dark-surface-container rounded-lg overflow-x-auto p-gutter-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    {caseStudy.benchmarks.columns.map((col, colIdx) => (
                      <th
                        key={col}
                        className={`px-gutter-md py-gutter-sm ${colIdx > 0 ? 'text-right' : ''}`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-body text-body-md">
                  {caseStudy.benchmarks.rows.map((row, rowIdx) => {
                    const isStriped = rowIdx % 2 === 0;
                    return (
                      <tr
                        key={row.cells[0]}
                        className={
                          isStriped
                            ? 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest'
                            : ''
                        }
                      >
                        {row.cells.map((cell, cellIdx) => {
                          const isFirst = cellIdx === 0;
                          const isLast = cellIdx === row.cells.length - 1;
                          const isHighlighted = row.highlightCols?.includes(cellIdx);
                          return (
                            <td
                              key={`${rowIdx}-${cellIdx}`}
                              className={`px-gutter-md py-gutter-md ${
                                isFirst ? (row.boldFirst ? 'font-medium' : '') : 'text-right font-mono text-mono-metric tabular-nums'
                              } ${
                                isHighlighted
                                  ? 'text-primary dark:text-dark-primary'
                                  : 'text-on-surface dark:text-dark-on-surface'
                              } ${isStriped && isFirst ? 'rounded-l-md' : ''} ${
                                isStriped && isLast ? 'rounded-r-md' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flex flex-col gap-gutter-xs sm:gap-gutter-sm">
            <h2 className="font-title text-title-lg sm:font-headline sm:text-headline-md text-on-surface dark:text-dark-on-surface">
              Engineering Takeaways
            </h2>
            <ul className="flex flex-col gap-gutter-xs text-body-md sm:text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-lg">
              {caseStudy.takeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 4. Bottom Project Navigation */}
          <nav
            aria-label="Project pagination"
            className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm sm:gap-gutter-md pt-gutter-xs sm:pt-gutter-md"
          >
            <Link
              to={`/projects/${prevProject.slug}`}
              className="bg-surface-container dark:bg-dark-surface-container hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high rounded-card p-gutter-lg flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change"
            >
              <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Previous Project</span>
              </span>
              <span className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
                {prevProject.shortTitle}
              </span>
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="bg-surface-container dark:bg-dark-surface-container hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high rounded-card p-gutter-lg flex flex-col sm:items-end gap-gutter-xs transition-colors duration-state-change ease-state-change"
            >
              <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                <span>Next Project</span>
                <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
              <span className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
                {nextProject.shortTitle}
              </span>
            </Link>
          </nav>
        </div>

        {/* Right Sticky Supporting Pane (4 Columns on Large, stacked metadata card below on Compact/Medium) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-gutter-xl bg-surface-container dark:bg-dark-surface-container rounded-panel lg:rounded-xl p-gutter-lg lg:p-[28px] flex flex-col gap-gutter-md lg:gap-gutter-lg">
          {/* Role & Timeline (shown on Compact/Medium matching MobileProjectDetail.html) */}
          <div className="lg:hidden flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
              ROLE &amp; TIMELINE
            </span>
            <span className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
              {project.roleTimeline}
            </span>
          </div>

          {/* Key Metrics (Desktop Sticky Pane) */}
          <div className="hidden lg:flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
              Key Metrics
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {caseStudy.keyMetrics.map((m) => (
                <div
                  key={m.value}
                  className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-mono-lg tabular-nums text-primary dark:text-dark-primary">
                    {m.icon && (
                      <span className="material-symbols-rounded symbol-filled text-[22px]" aria-hidden="true">
                        {m.icon}
                      </span>
                    )}
                    <span>{m.value}</span>
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
            <h2 className="font-label text-label-sm lg:font-title lg:text-title-md text-on-surface-variant lg:text-on-surface dark:text-dark-on-surface-variant lg:dark:text-dark-on-surface">
              <span className="lg:hidden">STACK</span>
              <span className="hidden lg:inline">Tech Stack</span>
            </h2>
            <div className="flex flex-wrap gap-1.5 lg:gap-gutter-xs">
              {caseStudy.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links & Artifacts */}
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="hidden lg:block font-title text-title-md text-on-surface dark:text-dark-on-surface">
              Links &amp; Artifacts
            </h2>
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:opacity-90 font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span>View Source on GitHub</span>
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                arrow_outward
              </span>
            </a>
            {project.links.website && (
              <a
                href={project.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
              >
                <span>Visit Landing Page</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            )}
            <Link
              to="/projects"
              className="hidden lg:inline-flex w-full items-center justify-center px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface dark:text-dark-on-surface hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              All Projects Directory
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
