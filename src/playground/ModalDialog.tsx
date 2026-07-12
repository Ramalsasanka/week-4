import { createPortal } from 'react-dom';
import { useEffect, useId, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';

interface ModalDialogProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function AccessibleModalDialog({ title, description, children }: ModalDialogProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const handlePanelMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')) {
      return;
    }

    dialogRef.current?.focus();
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    document.body.classList.add('modal-open');
    previouslyFocusedRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) ?? []);

    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

    firstFocusable?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        if (focusable.length <= 1) {
          return;
        }

        event.preventDefault();
        const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
        const nextIndex = currentIndex === -1
          ? 0
          : event.key === 'ArrowRight' || event.key === 'ArrowDown'
            ? (currentIndex + 1) % focusable.length
            : (currentIndex - 1 + focusable.length) % focusable.length;
        focusable[nextIndex]?.focus();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === firstFocusable) {
        event.preventDefault();
        lastFocusable?.focus();
      } else if (!event.shiftKey && document.activeElement === lastFocusable) {
        event.preventDefault();
        firstFocusable?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);
      const restoreTarget = previouslyFocusedRef.current ?? triggerRef.current;
      if (restoreTarget && typeof restoreTarget.focus === 'function') {
        restoreTarget.focus();
      }
    };
  }, [open]);

  const dialogContent = open && typeof document !== 'undefined'
    ? createPortal(
        <div className="dialog-overlay" role="presentation">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            className="dialog-panel"
            onMouseDown={handlePanelMouseDown}
          >
            <div className="dialog-header">
              <div>
                <h3 id={titleId}>{title}</h3>
                <p id={descriptionId}>{description}</p>
              </div>
            </div>
            <div className="dialog-body">{children}</div>
            <div className="modal-actions">
              <button className="btn btn-primary" type="button" onClick={() => setOpen(false)}>
                Close dialog
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <section className="section-card" aria-labelledby={`${titleId}-heading`}>
      <div className="section-heading">
        <h2 id={`${titleId}-heading`}>Preferences dialog</h2>
        <p>{description}</p>
      </div>
      <button className="btn btn-primary" ref={triggerRef} type="button" onClick={() => setOpen(true)}>
        Open preferences
      </button>
      {dialogContent}
    </section>
  );
}
