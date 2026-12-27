import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'm3-theme';

function getSavedTheme() {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

function getSystemPrefersDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [hasOverride, setHasOverride] = useState(() => getSavedTheme() !== null);
  const [isDark, setIsDark] = useState(() => {
    const saved = getSavedTheme();
    return saved !== null ? saved === 'dark' : getSystemPrefersDark();
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#131316' : '#F9F9FC');
    }
  }, [isDark]);

  useEffect(() => {
    if (hasOverride || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setIsDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [hasOverride]);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      setHasOverride(true);
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
