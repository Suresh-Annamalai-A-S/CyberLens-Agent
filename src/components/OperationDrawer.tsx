import { History, X } from 'lucide-react';
import { useInvestigation } from '../state/InvestigationContext';

export function OperationDrawer() {
  const { state, drawerOpen, setDrawerOpen, navigate } = useInvestigation();

  if (!drawerOpen) return null;

  const statusTone = (status: string) => {
    if (status === 'Access Denied' || status === 'Verification Failed') return 'badge-unresolved';
    if (status.includes('Rejected') || status.includes('Potential')) return 'badge-correlation';
    if (status.includes('No Exact Match')) return 'badge-unresolved';
    if (status.includes('Officer Review')) return 'badge-reviewed';
    return 'badge-validated';
  };

  return (
    <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Operation Audit Log">
        <div className="modal-header">
          <div className="row" style={{ gap: 8 }}>
            <History size={16} color="var(--accent)" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>Session &amp; Operation Audit Log</div>
              <div className="mono muted" style={{ fontSize: 10.5 }}>
                {state.operationHistory.length} illustrative records · Client-side only
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close audit log"
          >
            <X size={16} />
          </button>
        </div>
        <div style={{ padding: 14, overflowY: 'auto', flex: 1 }} className="stack-sm">
          {state.operationHistory.map((entry) => (
            <div
              key={entry.id}
              style={{
                padding: '10px 12px',
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div className="row-between" style={{ gap: 6, marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent)' }}>
                  {entry.operationCode} · {entry.category}
                </span>
                <span className={`badge ${statusTone(entry.status)}`} style={{ fontSize: 9.5 }}>
                  {entry.status}
                </span>
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                {entry.title}
              </div>
              <p style={{ margin: '4px 0 6px', fontSize: 11.5, color: 'var(--text-secondary)' }}>
                {entry.summary}
              </p>
              <div className="row-between mono muted" style={{ fontSize: 10 }}>
                <span>{entry.actor}</span>
                <span>{entry.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setDrawerOpen(false);
              navigate('security_audit');
            }}
          >
            Open Full Audit View
          </button>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => setDrawerOpen(false)}>
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}
