import { useId, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from 'react';

interface TabItem {
  id: string;
  label: string;
  content: string;
}

interface TabsProps {
  items: TabItem[];
}

export function AccessibleTabs({ items }: TabsProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.id ?? '');
  const tabListId = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activateTab = (id: string) => {
    setActiveTab(id);
    requestAnimationFrame(() => {
      tabRefs.current[id]?.focus();
    });
  };

  const moveToTab = (nextIndex: number) => {
    const nextItem = items[nextIndex];
    if (nextItem) {
      setActiveTab(nextItem.id);
      requestAnimationFrame(() => {
        tabRefs.current[nextItem.id]?.focus();
      });
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const currentIndex = items.findIndex((item) => item.id === activeTab);
    const count = items.length;
    if (count === 0) {
      return;
    }

    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      nextIndex = event.key === 'ArrowRight'
        ? (currentIndex + 1) % count
        : (currentIndex - 1 + count) % count;
    } else if (event.key === 'Home') {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      nextIndex = count - 1;
    } else {
      return;
    }

    moveToTab(nextIndex);
  };

  const handleTablistMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      tabRefs.current[activeTab]?.focus();
    }
  };

  const handleTablistFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      tabRefs.current[activeTab]?.focus();
    }
  };

  const activeContent = items.find((item) => item.id === activeTab)?.content ?? items[0]?.content ?? '';

  return (
    <section className="section-card" aria-labelledby={`${tabListId}-heading`}>
      <div className="section-heading">
        <h2 id={`${tabListId}-heading`}>Keyboard tabs</h2>
        <p>Use arrow keys, Home, and End to move through the tabs while keeping focus on the active tab.</p>
      </div>
      <div
        role="tablist"
        className="tablist"
        aria-label="Example tabs"
        id={tabListId}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onFocus={handleTablistFocus}
        onMouseDown={handleTablistMouseDown}
      >
        {items.map((item) => {
          const selected = item.id === activeTab;
          return (
            <button
              key={item.id}
              id={`${tabListId}-${item.id}`}
              role="tab"
              type="button"
              className="tab"
              aria-selected={selected}
              aria-controls={`${tabListId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              ref={(node) => {
                tabRefs.current[item.id] = node;
              }}
              onClick={() => activateTab(item.id)}
              onKeyDown={handleKeyDown}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div
        id={`${tabListId}-panel-${activeTab}`}
        role="tabpanel"
        className="tabpanel"
        aria-labelledby={`${tabListId}-${activeTab}`}
      >
        {activeContent}
      </div>
    </section>
  );
}
