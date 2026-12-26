import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ActionBarProps {
  backLabel?: string;
  onBack?: () => void;
  summaryText?: string;
  primaryLabel?: string;
  onPrimary?: () => void;
  primaryDisabled?: boolean;
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'amber' | 'green';
  };
}

export function ActionBar({
  backLabel,
  onBack,
  summaryText,
  primaryLabel,
  onPrimary,
  primaryDisabled,
  secondaryAction,
}: ActionBarProps) {
  return (
    <div className="action-bar no-print">
      <div className="row-wrap" style={{ gap: 12 }}>
        {onBack && backLabel && (
          <button type="button" className="btn btn-sm" onClick={onBack}>
            <ArrowLeft size={14} />
            {backLabel}
          </button>
        )}
        {summaryText && (
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{summaryText}</span>
        )}
      </div>
      <div className="row-wrap" style={{ gap: 10 }}>
        {secondaryAction && (
          <button
            type="button"
            className={`btn ${
              secondaryAction.variant === 'amber'
                ? 'btn-amber'
                : secondaryAction.variant === 'green'
                  ? 'btn-green'
                  : ''
            }`}
            onClick={secondaryAction.onClick}
          >
            {secondaryAction.label}
          </button>
        )}
        {onPrimary && primaryLabel && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onPrimary}
            disabled={primaryDisabled}
          >
            {primaryLabel}
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
