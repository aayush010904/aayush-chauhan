import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Clean shadcn-pattern Tabs bar with Framer Motion sliding active pill.
 */
export function Tabs({
  items,
  value,
  onChange,
  layoutId = 'tabs-active-pill',
  ariaLabel = 'Filter options',
  className,
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-1 rounded-xl liquid-glass-pill p-1 max-w-full overflow-x-auto no-scrollbar',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.value)}
            className={cn(
              'relative shrink-0 rounded-lg px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors duration-200 cursor-pointer',
              isActive ? 'text-ink' : 'text-inkMuted hover:text-ink',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-surface shadow-sm"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span
                  className={cn(
                    'font-mono text-xs tabular-nums',
                    isActive ? 'text-accent' : 'text-inkSubtle',
                  )}
                >
                  {item.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
