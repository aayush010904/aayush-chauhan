import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Masked line reveal for headings.
 * Observes the outer non-transformed heading element with useInView(amount: 'some')
 * so inner overflow-hidden masks can never block IntersectionObserver from firing.
 */
export function MaskedText({
  as: Tag = 'h2',
  lines,
  children,
  className,
  delay = 0,
  immediate = false,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 'some' });
  const isVisible = immediate || inView;
  const lineItems = lines ?? (Array.isArray(children) ? children : [children]);

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lineItems.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {lineItems.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: '100%', opacity: 0 }}
            animate={isVisible ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.06,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export default MaskedText;
