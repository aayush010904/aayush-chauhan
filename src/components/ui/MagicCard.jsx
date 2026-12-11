import { useCallback, useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Borderless Liquid Glass spotlight card.
 * Uses translucent frost, specular top edge highlight, and pointer-tracked
 * luminous cobalt glare without heavy dark borders.
 */
export function MagicCard({
  children,
  className,
  contentClassName,
  gradientSize = 280,
  ...props
}) {
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handlePointerMove = useCallback(
    (e) => {
      if (reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY, reducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [gradientSize, mouseX, mouseY]);

  const innerSheen = useMotionTemplate`
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      var(--magic-glow),
      transparent 72%
    )
  `;

  const specularRim = useMotionTemplate`
    radial-gradient(${gradientSize * 0.85}px circle at ${mouseX}px ${mouseY}px,
      var(--magic-border-from),
      transparent 70%
    )
  `;

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'group relative rounded-2xl liquid-glass overflow-hidden',
        'hover:shadow-[var(--glass-specular-hover)]',
        className,
      )}
      {...props}
    >
      {/* Subtle luminous rim glare tracking pointer */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            padding: '1px',
            background: specularRim,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            borderRadius: 'inherit',
          }}
        />
      )}

      {/* Soft optical frost sheen tracking pointer */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: innerSheen }}
        />
      )}

      <div className={cn('relative z-10 h-full w-full', contentClassName)}>{children}</div>
    </div>
  );
}

export default MagicCard;
