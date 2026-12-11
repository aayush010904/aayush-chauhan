import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Adapted from Magic UI's NumberTicker.
 * Smooth spring counter with tabular numerals and reduced-motion safety.
 */
export function NumberTicker({
  value,
  startValue = 0,
  decimalPlaces = 0,
  prefix = '',
  suffix = '',
  delay = 0,
  className,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const motionValue = useMotionValue(prefersReduced ? value : startValue);
  const springValue = useSpring(motionValue, { damping: 52, stiffness: 120 });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  useEffect(() => {
    if (prefersReduced) {
      motionValue.set(value);
      return;
    }
    if (!isInView) return;
    const timer = window.setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay, isInView, motionValue, prefersReduced, value]);

  useEffect(() => {
    return springValue.on('change', (latest) => {
      if (!ref.current) return;
      const formatted = Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }).format(Number(latest.toFixed(decimalPlaces)));
      ref.current.textContent = `${prefix}${formatted}${suffix}`;
    });
  }, [decimalPlaces, prefix, springValue, suffix]);

  const initialText = `${prefix}${Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(prefersReduced ? value : startValue)}${suffix}`;

  return (
    <span ref={ref} className={cn('inline-block tabular-nums', className)}>
      {initialText}
    </span>
  );
}

export default NumberTicker;
