import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const VARIANT_CLASSES = {
  primary:
    'bg-btnPrimary text-btnPrimaryFg hover:opacity-90 border border-transparent shadow-sm',
  accent:
    'bg-accent text-white hover:bg-accentHover border border-transparent shadow-sm',
  secondary:
    'bg-surface text-ink border border-line hover:border-lineStrong hover:bg-surfaceMuted',
  ghost:
    'bg-transparent text-inkMuted border border-transparent hover:text-ink hover:bg-surfaceMuted',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-5 text-sm rounded-xl gap-2',
  icon: 'h-9 w-9 rounded-lg justify-center p-0',
};

export const Button = forwardRef(function Button(
  {
    as: Component = 'button',
    variant = 'primary',
    size = 'md',
    className,
    type,
    children,
    ...props
  },
  ref,
) {
  const resolvedType = Component === 'button' ? (type ?? 'button') : undefined;
  return (
    <Component
      ref={ref}
      type={resolvedType}
      className={cn(
        'inline-flex items-center justify-center font-medium cursor-pointer select-none transition-[background-color,border-color,color,opacity,transform] duration-200 ease-out-expo disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
});

export default Button;
