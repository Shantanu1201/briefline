import { ArrowLeft, X } from 'lucide-react';
import { TOPICS } from '../../shared/topics.js';
import type { TopicId } from '../../shared/types.js';

interface TopicSidebarProps {
  activeTopic: TopicId;
  onSelectTopic: (topic: TopicId) => void;
  onGoHome: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function TopicList({
  activeTopic,
  onSelectTopic,
  onGoHome,
}: {
  activeTopic: TopicId;
  onSelectTopic: (topic: TopicId) => void;
  onGoHome: () => void;
}) {
  return (
    <>
      <h2 className="sidebar-heading">Sections</h2>
      <ul className="sidebar-list">
        {TOPICS.map((topic) => {
          const isActive = topic.id === activeTopic;
          return (
            <li key={topic.id}>
              <button
                type="button"
                className="sidebar-item-btn"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTopic(topic.id)}
              >
                <span className="sidebar-code">{topic.sectionCode}</span>
                <span>{topic.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="sidebar-back-home">
        <button type="button" className="text-link-btn" onClick={onGoHome}>
          <ArrowLeft size={15} aria-hidden="true" />
          All topics
        </button>
      </div>
    </>
  );
}

export function TopicSidebar({
  activeTopic,
  onSelectTopic,
  onGoHome,
  mobileOpen,
  onCloseMobile,
}: TopicSidebarProps) {
  return (
    <>
      <aside className="topic-sidebar" aria-label="Topic switcher">
        <div className="sidebar-sticky">
          <TopicList
            activeTopic={activeTopic}
            onSelectTopic={onSelectTopic}
            onGoHome={onGoHome}
          />
        </div>
      </aside>

      {mobileOpen && (
        <>
          <div
            className="drawer-backdrop"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <nav
            className="drawer-panel"
            aria-label="Topic switcher"
          >
            <div className="drawer-header">
              <span className="brand-wordmark" style={{ fontSize: '1.25rem' }}>
                Sections
              </span>
              <button
                type="button"
                className="text-link-btn"
                onClick={onCloseMobile}
                aria-label="Close topic menu"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <TopicList
              activeTopic={activeTopic}
              onSelectTopic={(id) => {
                onSelectTopic(id);
                onCloseMobile();
              }}
              onGoHome={() => {
                onCloseMobile();
                onGoHome();
              }}
            />
          </nav>
        </>
      )}
    </>
  );
}
