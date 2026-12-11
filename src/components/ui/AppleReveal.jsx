import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Apple-inspired scroll reveal primitives:
 * - mode="blur": Keynote-style crisp blur-to-sharp entrance (adapted from Magic UI BlurFade).
 * - mode="scrub": Scroll-linked Apple product-page scale + vertical elevation reveal via useScroll.
 */
export function AppleReveal({
  children,
  className,
  mode = 'blur',
  delay = 0,
  duration = 0.55,
  yOffset = 18,
  immediate = false,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.94', 'start 0.52'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.5,
  });

  const scrubY = useTransform(smoothProgress, [0, 1], [yOffset, 0]);
  const scrubScale = useTransform(smoothProgress, [0, 1], [0.975, 1]);
  const scrubOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.25, 0.85, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (mode === 'scrub') {
    return (
      <motion.div
        ref={ref}
        style={{
          y: scrubY,
          scale: scrubScale,
          opacity: scrubOpacity,
          willChange: 'transform, opacity',
        }}
        className={cn('origin-top', className)}
      >
        {children}
      </motion.div>
    );
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration, delay, ease: EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default AppleReveal;
