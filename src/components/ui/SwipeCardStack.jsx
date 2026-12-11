import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const SWIPE_THRESHOLD = 75;
const VELOCITY_THRESHOLD = 450;

/**
 * Tactile iOS/Apple-style swiping card stack for mobile multi-card layouts.
 * Supports horizontal drag-to-swipe with spring tilt, stacked depth cards behind,
 * tap arrows, and live progress indicator.
 */
export function SwipeCardStack({
  items,
  renderCard,
  resetKey,
  ariaLabel = 'Swipeable card deck',
  className,
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setIndex(0);
  }, [resetKey, items.length]);

  const count = items.length;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  if (!count) return null;

  const currentItem = items[index % count];
  const nextItem = count > 1 ? items[(index + 1) % count] : null;
  const thirdItem = count > 2 ? items[(index + 2) % count] : null;

  return (
    <div aria-label={ariaLabel} className={cn('relative select-none overflow-x-clip', className)}>
      {/* Stacked Deck Stage */}
      <div className="relative pb-6 px-0.5">
        {/* Third card peek */}
        {thirdItem && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-1 top-5 rounded-2xl border border-line bg-surface/65 scale-[0.94] opacity-50 transition-transform duration-300"
          />
        )}

        {/* Second card peek */}
        {nextItem && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 bottom-3 top-2.5 rounded-2xl border border-line bg-surface/85 scale-[0.97] opacity-75 shadow-sm transition-transform duration-300"
          />
        )}

        {/* Active Draggable Top Card */}
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={`${resetKey ?? 'deck'}-${index}`}
            custom={direction}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.65}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -VELOCITY_THRESHOLD) {
                goNext();
              } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > VELOCITY_THRESHOLD) {
                goPrev();
              }
            }}
            initial={{ opacity: 0, scale: 0.96, x: direction > 0 ? 32 : -32 }}
            animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
            exit={{
              opacity: 0,
              x: direction > 0 ? -180 : 180,
              rotate: direction > 0 ? -7 : 7,
              transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
            }}
            whileDrag={{ cursor: 'grabbing', scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 touch-pan-y cursor-grab"
          >
            {renderCard(currentItem, index)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls & Progress Indicator */}
      {count > 1 && (
        <div className="mt-1 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {items.map((item, i) => (
              <button
                key={item.id ?? item.year ?? i}
                type="button"
                onClick={() => {
                  setDirection(i >= index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to card ${i + 1} of ${count}`}
                className={cn(
                  'h-2 rounded-full transition-colors duration-200 cursor-pointer',
                  i === index ? 'w-5 bg-accent' : 'w-2 bg-lineStrong hover:bg-inkSubtle',
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-inkSubtle tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous card"
                className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:border-lineStrong grid place-items-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next card"
                className="h-8 w-8 rounded-lg border border-line bg-surface text-inkMuted hover:text-ink hover:border-lineStrong grid place-items-center transition-colors cursor-pointer"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SwipeCardStack;
