import { cn } from '../../lib/utils';

export function Tabs({
  items,
  value,
  onChange,
  ariaLabel = 'Filter options',
  className,
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-2 max-w-full',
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
              'inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs sm:text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap',
              isActive
                ? 'bg-ink text-canvas border-ink shadow-sm'
                : 'bg-card text-inkMuted border-line hover:border-ink/30 hover:text-ink',
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span
                className={cn(
                  'font-mono text-[11px] tabular-nums',
                  isActive ? 'text-canvas/75' : 'text-inkMuted',
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
