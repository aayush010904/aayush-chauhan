import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  default: 'bg-[#F4F3EF] text-inkMuted border border-line',
  accent: 'bg-accent/10 text-accent border border-accent/25',
  mono: 'bg-[#F4F3EF] text-inkMuted border border-line font-mono text-xs tabular-nums',
  solid: 'bg-ink text-canvas border border-transparent',
  dark: 'bg-white/10 text-[#FBFBF9] border border-white/15',
};

export function Badge({ variant = 'default', className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium leading-5 whitespace-normal text-center max-w-full',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.default,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
