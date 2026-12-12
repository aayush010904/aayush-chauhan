import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

const PANEL_VARIANTS = {
  light: 'bg-[#FFFFFF]/88 backdrop-blur-2xl text-[#1D1D1F]',
  dark: 'bg-[#0B1024]/80 backdrop-blur-2xl text-[#FBFBF9]',
};

const CLOSE_BTN_VARIANTS = {
  light: 'bg-[#1D1D1F]/8 text-[#1D1D1F] hover:bg-[#1D1D1F]/15',
  dark: 'bg-white/12 text-[#FBFBF9] hover:bg-white/20',
};

export function Dialog({
  open,
  onClose,
  title,
  variant = 'light',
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
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (typeof document === 'undefined' || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close dialog backdrop"
        onClick={onClose}
        tabIndex={-1}
        className={cn('fixed inset-0 bg-[#070B1C]/75 backdrop-blur-sm cursor-default', backdropClassName)}
      />

      <div
        className={cn(
          'relative z-10 w-full max-w-4xl max-h-[85svh] flex flex-col overflow-hidden rounded-3xl shadow-2xl',
          PANEL_VARIANTS[variant] || PANEL_VARIANTS.light,
          className,
        )}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className={cn(
            'absolute right-3.5 top-3.5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer',
            CLOSE_BTN_VARIANTS[variant] || CLOSE_BTN_VARIANTS.light,
            closeButtonClassName,
          )}
        >
          <X size={16} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}

export default Dialog;
