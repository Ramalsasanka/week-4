import { useId, useState, type ReactNode } from 'react';

interface DisclosureProps {
  title: string;
  children: ReactNode;
}

export function AccessibleDisclosure({ title, children }: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const buttonId = useId();
  const panelId = useId();

  return (
    <section className="section-card disclosure-card">
      <div className="section-heading">
        <h2>Expandable details</h2>
        <p>Reveal and hide supporting content without losing your place in the page.</p>
      </div>
      <div>
        <button
          id={buttonId}
          type="button"
          className="disclosure-button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? 'Hide' : 'Show'}</span>
          <span>{title}</span>
        </button>
        {open ? (
          <div id={panelId} className="disclosure-panel" role="region" aria-labelledby={buttonId}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
