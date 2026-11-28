import { WifiOff } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  isConnectivityError?: boolean;
  onReset?: () => void;
  resetLabel?: string;
}

export function EmptyState({
  title,
  description,
  isConnectivityError = false,
  onReset,
  resetLabel = 'Reset filters',
}: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
      {isConnectivityError && (
        <div className="empty-state-icon" aria-hidden="true">
          <WifiOff size={22} />
        </div>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      {onReset && (
        <button type="button" className="secondary-btn" onClick={onReset}>
          {resetLabel}
        </button>
      )}
    </div>
  );
}
