import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Adapted from Magic UI's ScrollProgress.
 * Crisp 2px cobalt hairline indicator tracking reading progress across the page.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent pointer-events-none"
      style={{ scaleX }}
    />
  );
}

export default ScrollProgress;
