import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  default: 'bg-surfaceMuted text-inkMuted border border-line',
  accent: 'bg-accentSoft text-accent border border-accent/20',
  mono: 'bg-surfaceMuted/80 text-inkMuted border border-line font-mono text-xs tabular-nums',
  solid: 'bg-btnPrimary text-btnPrimaryFg border border-transparent',
};

export function Badge({ variant = 'default', className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium leading-5 whitespace-nowrap',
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
