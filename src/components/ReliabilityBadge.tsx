import { RELIABILITY_META } from '../data/config';
import type { ReliabilityCategory } from '../types/investigation';

interface ReliabilityBadgeProps {
  category: ReliabilityCategory;
  short?: boolean;
}

export function ReliabilityBadge({ category, short = false }: ReliabilityBadgeProps) {
  const meta = RELIABILITY_META[category];
  return (
    <span className={`badge badge-${meta.tone}`} title={meta.description}>
      {short ? meta.shortLabel : meta.label}
    </span>
  );
}

export function ReliabilityLegend() {
  const entries = Object.entries(RELIABILITY_META) as [
    ReliabilityCategory,
    (typeof RELIABILITY_META)[ReliabilityCategory],
  ][];

  return (
    <div className="panel">
      <div className="panel-header">
        <h3 className="panel-title">Analytical Reliability Classification Key</h3>
        <span className="muted mono" style={{ fontSize: 10.5 }}>
          7 DISTINCT CATEGORIES
        </span>
      </div>
      <div className="panel-body-compact">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '8px 16px',
          }}
        >
          {entries.map(([key, meta]) => (
            <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div>
                <ReliabilityBadge category={key} />
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                {meta.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
