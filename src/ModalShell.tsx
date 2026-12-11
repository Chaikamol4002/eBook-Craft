import type { ReactNode } from 'react';
import { yn as loadReact } from './react-Be2hsI1Y.js';

const { useEffect, useRef } = loadReact();

interface ModalShellProps {
  isOpen: boolean;
  maxWidth: string;
  zIndex?: string;
  panelClassName?: string;
  onDismiss?: () => void;
  children?: ReactNode;
}

export function ModalShell({
  isOpen,
  maxWidth,
  zIndex = 'z-50',
  panelClassName = 'bg-slate-900 border-slate-700',
  onDismiss,
  children,
}: ModalShellProps) {
  const overlay = useRef<HTMLDivElement>(null);
  const dismiss = useRef(onDismiss);
  dismiss.current = onDismiss;

  useEffect(() => {
    if (isOpen && dismiss.current) overlay.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlay}
      tabIndex={onDismiss ? -1 : undefined}
      onKeyDown={onDismiss ? event => {
        if (event.key === 'Escape') dismiss.current?.();
      } : undefined}
      onClick={onDismiss ? event => {
        if (event.target === event.currentTarget) dismiss.current?.();
      } : undefined}
      className={`fixed inset-0 ${zIndex} bg-black/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 outline-none`}
    >
      <div
        className={`${panelClassName} border shadow-2xl w-full h-full sm:h-auto sm:max-h-[90vh] rounded-none sm:rounded-xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:pt-0 sm:pb-0 ${maxWidth}`}
      >
        {children}
      </div>
    </div>
  );
}

export { ModalShell as t };
