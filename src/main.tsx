import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import { AccessibleModalDialog } from './playground/ModalDialog';
import { AccessibleTabs } from './playground/Tabs';
import { AccessibleDisclosure } from './playground/Disclosure';

function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Accessible UI patterns</p>
        <h1>Keyboard-first interfaces, polished for a complete demo.</h1>
        <p className="lead">
          Three ARIA-compliant components built by hand and styled to feel like a finished product experience.
        </p>
      </section>

      <div className="component-block">
        <AccessibleModalDialog title="Preferences" description="Fine-tune your workspace experience.">
          <p className="dialog-copy">Use Tab or arrow keys to move through the controls, then press Escape to dismiss.</p>
          <div className="modal-actions">
            <button className="btn btn-primary" type="button">
              Apply changes
            </button>
            <button className="btn btn-secondary" type="button">
              View details
            </button>
          </div>
        </AccessibleModalDialog>
      </div>

      <div className="component-block">
        <AccessibleTabs
          items={[
            { id: 'overview', label: 'Overview', content: 'The overview tab gives a concise summary of how the experience works and how each pattern behaves.' },
            { id: 'details', label: 'Details', content: 'The details tab explains the keyboard flow, focus management, and the reasoning behind the ARIA structure.' },
            { id: 'notes', label: 'Notes', content: 'The notes tab captures follow-up ideas, design refinements, and the main lessons from the implementation.' },
          ]}
        />
      </div>

      <div className="component-block">
        <AccessibleDisclosure title="accessibility details">
          <p>This expandable panel reveals supporting context without taking you out of your place in the page, while keeping the interaction lightweight and clear.</p>
        </AccessibleDisclosure>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('app')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
