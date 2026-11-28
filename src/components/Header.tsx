import { Bell, BellOff, Bookmark } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  alertsEnabled: boolean;
  onToggleAlerts: () => void;
  onGoHome: () => void;
  onOpenSaved: () => void;
}

export function Header({
  savedCount,
  alertsEnabled,
  onToggleAlerts,
  onGoHome,
  onOpenSaved,
}: HeaderProps) {
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <button
          type="button"
          className="brand-button"
          onClick={onGoHome}
          aria-label="Briefline home"
        >
          <span className="brand-monogram" aria-hidden="true">
            B
          </span>
          <span className="brand-text-group">
            <span className="brand-wordmark">Briefline</span>
            <span className="brand-edition">Today · 10 Desks</span>
          </span>
        </button>

        <div className="masthead-actions">
          <button
            type="button"
            className={`masthead-bell-btn${alertsEnabled ? ' masthead-bell-btn--active' : ''}`}
            onClick={onToggleAlerts}
            aria-pressed={alertsEnabled}
            aria-label={
              alertsEnabled
                ? 'Disable 4-minute news notifications'
                : 'Enable 4-minute news notifications'
            }
            title={
              alertsEnabled
                ? 'Notifications on (every 4 min)'
                : 'Enable news notifications (every 4 min)'
            }
          >
            {alertsEnabled ? (
              <Bell size={16} aria-hidden="true" />
            ) : (
              <BellOff size={16} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="masthead-icon-btn"
            onClick={onOpenSaved}
            aria-label={`Saved briefs (${savedCount})`}
            title="Saved briefs"
          >
            <Bookmark size={17} aria-hidden="true" />
            {savedCount > 0 && (
              <span className="saved-count-dot">{savedCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
