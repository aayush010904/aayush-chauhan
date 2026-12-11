import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only global interactive cursor aura + smart hover ring.
 * Tracks pointer smoothly with spring physics, subtly illuminating Liquid Glass
 * surfaces and scaling smoothly over links, buttons, and interactive cards.
 */
export function CursorAura() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const glowX = useSpring(rawX, { stiffness: 190, damping: 28, mass: 0.55 });
  const glowY = useSpring(rawY, { stiffness: 190, damping: 28, mass: 0.55 });

  const ringX = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.25 });
  const ringY = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.25 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = target.closest(
          'a, button, input, textarea, [role="tab"], [role="button"], .cursor-pointer',
        );
        setHoverInteractive(Boolean(interactive));
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <>
      {/* Large soft liquid-glass ambient illumination following cursor */}
      <motion.div
        aria-hidden="true"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (hoverInteractive ? 0.85 : 0.55) : 0,
          scale: hoverInteractive ? 1.15 : 1,
        }}
        transition={{ duration: 0.22 }}
        className="pointer-events-none fixed left-0 top-0 z-[5] h-[340px] w-[340px] rounded-full studio-floor-glow blur-2xl"
      />

      {/* Crisp minimal pointer ring that blooms subtly on interactive controls */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (hoverInteractive ? 0.72 : 0.28) : 0,
          scale: hoverInteractive ? 1.75 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[70] h-7 w-7 rounded-full border border-accent/60 bg-accent/5 backdrop-blur-[1px]"
      />
    </>
  );
}

export default CursorAura;
