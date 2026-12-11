import { cn } from '../../lib/utils';

/**
 * Adapted from Magic UI's Marquee component.
 * Infinite smooth horizontal marquee with hover pause and reduced-motion safety.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  repeat = 4,
  ...props
}) {
  return (
    <div
      {...props}
      className={cn(
        'group flex overflow-hidden p-1 [--duration:34s] [--gap:0.75rem] gap-[var(--gap)]',
        className,
      )}
    >
      {Array.from({ length: repeat }).map((_, index) => (
        <div
          key={index}
          aria-hidden={index > 0 ? 'true' : undefined}
          className={cn(
            'flex shrink-0 justify-around gap-[var(--gap)] animate-marquee motion-reduce:animate-none flex-row',
            pauseOnHover && 'group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export default Marquee;
