import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Accessible modal / lightbox dialog following shadcn/Radix conventions:
 * Escape close, backdrop close, body scroll lock, focus restoration,
 * and rich frosted backdrop blur.
 */
export function Dialog({
  open,
  onClose,
  title,
  className,
  backdropClassName,
  closeButtonClassName,
  children,
}) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className={cn(
              'fixed inset-0 bg-ink/45 dark:bg-black/75 backdrop-blur-xl',
              backdropClassName,
            )}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'relative z-10 w-full max-w-4xl max-h-[90svh] rounded-3xl bg-surface/95 dark:bg-surface/95 shadow-2xl ring-1 ring-lineStrong/60 overflow-hidden flex flex-col',
              className,
            )}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className={cn(
                'absolute right-3.5 top-3.5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-ink ring-1 ring-lineStrong hover:bg-surfaceMuted transition-colors cursor-pointer shadow-sm',
                closeButtonClassName,
              )}
            >
              <X size={16} />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default Dialog;
