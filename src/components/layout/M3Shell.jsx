import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { profile, projects } from '../../data/portfolioData';

const NAV_ITEMS = [
  { key: 'home', label: 'Home', to: '/', icon: 'home' },
  { key: 'projects', label: 'Projects', to: '/projects', icon: 'folder_code' },
  { key: 'experience', label: 'Experience', to: '/experience', icon: 'work' },
  { key: 'contact', label: 'Contact', to: '/contact', icon: 'mail' },
];

function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function getRouteMeta(pathname) {
  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '').split('/')[0];
    const matched = projects.find((p) => p.slug === slug);
    return {
      activeKey: 'projects',
      mobileTitle: 'Case Study',
      isCaseStudy: true,
      githubUrl: matched?.links?.github || profile.contact.github,
    };
  }
  if (pathname.startsWith('/projects')) {
    return { activeKey: 'projects', mobileTitle: 'Projects', isCaseStudy: false };
  }
  if (pathname.startsWith('/experience') || pathname.startsWith('/research')) {
    return { activeKey: 'experience', mobileTitle: 'Experience', isCaseStudy: false };
  }
  if (pathname.startsWith('/contact')) {
    return { activeKey: 'contact', mobileTitle: 'Contact', isCaseStudy: false };
  }
  return { activeKey: 'home', mobileTitle: 'Portfolio', isCaseStudy: false };
}

export default function M3Shell({ children }) {
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { activeKey, mobileTitle, isCaseStudy, githubUrl } = getRouteMeta(pathname);

  return (
    <div className="min-h-screen flex flex-col sm:flex-row bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface">
      {/* Compact (< 600px): M3 Top App Bar (64px, solid surface, zero border, zero blur) */}
      <header className="sm:hidden sticky top-0 z-30 h-[64px] bg-surface dark:bg-dark-surface px-gutter-md flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          {isCaseStudy ? (
            <Link
              to="/projects"
              aria-label="Back to Projects"
              className="w-10 h-10 -ml-2 rounded-full text-on-surface dark:text-dark-on-surface hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high flex items-center justify-center transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
          ) : (
            <Link
              to="/"
              aria-label="AC, Aayush Chauhan Home"
              className="w-9 h-9 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center"
            >
              <span className="font-label text-label-lg">{profile.initials}</span>
            </Link>
          )}
          <span className="font-title text-title-lg text-on-surface dark:text-dark-on-surface">
            {mobileTitle}
          </span>
        </div>

        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {isCaseStudy ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change"
            >
              <GitHubIcon />
            </a>
          ) : (
            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume"
              className="inline-flex items-center gap-1.5 px-gutter-md h-9 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:bg-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                description
              </span>
              <span>Resume</span>
            </a>
          )}
        </div>
      </header>

      {/* Medium / Expanded / Large (>= 600px): Fixed Left M3 Navigation Rail (88px, zero border) */}
      <aside
        aria-label="Primary navigation"
        className="hidden sm:flex fixed inset-y-0 left-0 z-30 w-[88px] min-h-screen bg-surface-container-low dark:bg-dark-surface-container-low flex-col items-center justify-between py-gutter-lg"
      >
        <div className="flex flex-col items-center gap-gutter-xl w-full">
          <Link
            to="/"
            aria-label="AC, Aayush Chauhan Home"
            className="w-12 h-12 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center hover:bg-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change ease-state-change"
          >
            <span className="font-title text-title-md">{profile.initials}</span>
          </Link>

          <nav className="flex flex-col items-center gap-gutter-md w-full">
            {NAV_ITEMS.map((item) => {
              const isActive = activeKey === item.key;
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex flex-col items-center gap-gutter-xs w-full py-gutter-xs"
                >
                  <span
                    className={`w-[56px] h-[32px] rounded-full flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                      isActive
                        ? 'bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container'
                        : 'text-on-surface-variant dark:text-dark-on-surface-variant group-hover:bg-surface-container-high dark:group-hover:bg-dark-surface-container-high group-hover:text-on-surface dark:group-hover:text-dark-on-surface'
                    }`}
                  >
                    <span
                      className={`material-symbols-rounded text-[24px] ${
                        isActive ? 'symbol-filled' : ''
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </span>
                  <span
                    className={`font-label text-label-sm transition-colors duration-state-change ease-state-change ${
                      isActive
                        ? 'text-on-surface dark:text-dark-on-surface'
                        : 'text-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-on-surface dark:group-hover:text-dark-on-surface'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            <GitHubIcon />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            <LinkedInIcon />
          </a>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="flex-1 sm:pl-[88px] pb-[104px] sm:pb-0">
        {children}
      </main>

      {/* Compact (< 600px): M3 Floating Navigation Bar Pill */}
      <nav
        aria-label="Mobile navigation"
        className="sm:hidden fixed bottom-4 left-4 right-4 max-w-[360px] mx-auto z-40 h-[64px] rounded-full bg-surface-container-low dark:bg-dark-surface-container-low px-2 grid grid-cols-4 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <Link
              key={item.key}
              to={item.to}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center gap-0.5"
            >
              <span
                className={`w-[56px] h-[28px] rounded-full flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container'
                    : 'text-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <span
                  className={`material-symbols-rounded text-[20px] ${
                    isActive ? 'symbol-filled' : ''
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </span>
              <span
                className={`font-label text-label-sm ${
                  isActive
                    ? 'text-on-surface dark:text-dark-on-surface'
                    : 'text-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
