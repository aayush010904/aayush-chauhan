import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal({
  threshold = 0.08,
  rootMargin = '0px 0px -36px 0px',
  once = true,
  immediate = false,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => Boolean(immediate) || prefersReducedMotion(),
  );

  useEffect(() => {
    if (isVisible && once) return;
    if (prefersReducedMotion()) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, isVisible]);

  return { ref, isVisible };
}

export default useReveal;
