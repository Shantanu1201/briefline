import React from 'react';

interface HeaderProps {
  mode?: 'live' | 'demo';
  onGoHome: () => void;
  rightSlot?: React.ReactNode;
}

export function Header({ mode, onGoHome, rightSlot }: HeaderProps) {
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <button
          type="button"
          className="brand-button"
          onClick={onGoHome}
          aria-label="Briefline home"
        >
          <span className="brand-wordmark">Briefline</span>
          <span className="brand-edition">MBA Briefing</span>
        </button>

        <div className="masthead-actions">
          {rightSlot}
          {mode === 'demo' && (
            <span className="status-pill status-pill--demo" title="Showing sample stories because live feeds are disabled or unavailable">
              <span className="status-dot" aria-hidden="true" />
              Demo data
            </span>
          )}
          {mode === 'live' && (
            <span className="status-pill status-pill--live" title="Connected to configured publisher feeds">
              <span className="status-dot" aria-hidden="true" />
              Live feeds
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
