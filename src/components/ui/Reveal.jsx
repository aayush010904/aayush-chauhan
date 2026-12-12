import { cn } from '../../lib/utils';
import { useReveal } from '../../hooks/useReveal';

export function Reveal({
  as: Component = 'div',
  delay = 0,
  immediate = false,
  threshold = 0.08,
  rootMargin = '0px 0px -36px 0px',
  once = true,
  className,
  style,
  children,
  ...props
}) {
  const { ref, isVisible } = useReveal({
    threshold,
    rootMargin,
    once,
    immediate,
  });

  const mergedStyle =
    delay > 0
      ? { transitionDelay: `${delay}ms`, ...style }
      : style;

  return (
    <Component
      ref={ref}
      style={mergedStyle}
      className={cn('reveal', isVisible && 'reveal-visible', className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Reveal;
