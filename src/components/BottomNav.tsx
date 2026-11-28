import { Bookmark, Layers, Newspaper, Search } from 'lucide-react';

export type NavTab = 'brief' | 'desks' | 'saved' | 'search';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  const items: Array<{ id: NavTab; label: string; Icon: typeof Newspaper }> = [
    { id: 'brief', label: 'Brief', Icon: Newspaper },
    { id: 'desks', label: 'Desks', Icon: Layers },
    { id: 'saved', label: 'Saved', Icon: Bookmark },
    { id: 'search', label: 'Search', Icon: Search },
  ];

  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      <div className="bottom-nav-inner">
        {items.map(({ id, label, Icon }) => {
          const isCurrent = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              className="bottom-nav-btn"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onSelectTab(id)}
            >
              <Icon size={18} strokeWidth={isCurrent ? 2.25 : 1.75} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
