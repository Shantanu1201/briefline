interface EmptyStateProps {
  title: string;
  description: string;
  onReset?: () => void;
  resetLabel?: string;
}

export function EmptyState({
  title,
  description,
  onReset,
  resetLabel = 'Reset filters',
}: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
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
