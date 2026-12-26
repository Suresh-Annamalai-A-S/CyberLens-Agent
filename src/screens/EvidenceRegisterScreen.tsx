import {
  AlertTriangle,
  Eye,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { CASE_INFO, EVIDENCE_RECORDS } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function EvidenceRegisterScreen() {
  const { navigate, openEvidenceModal } = useInvestigation();

  const getIcon = (type: string) => {
    if (type === 'Screenshot') return ImageIcon;
    if (type === 'Transaction Ledger') return FileSpreadsheet;
    return FileText;
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            EI-01 · Evidence Intelligence · Primary Source Records
          </div>
          <h1 className="screen-title">Primary Evidence Register</h1>
          <p className="screen-subtitle">
            AI-generated analysis never replaces original records. Every finding in{' '}
            <span className="mono">{CASE_INFO.reference}</span> references the registered synthetic
            items below with illustrative provenance metadata.
          </p>
        </div>
        <span className="badge badge-source">3 Registered Synthetic Items</span>
      </div>

      <div className="callout callout-amber">
        <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12 }}>
          <strong>Integrity & Hash Caveat:</strong> A cryptographic hash verifies file consistency
          against a previously recorded value — it does <em>not</em> establish the truth or
          authenticity of the original underlying information. All hash values displayed here are
          clearly marked simulated placeholders.
        </div>
      </div>

      <div className="stack-md">
        {EVIDENCE_RECORDS.map((ev) => {
          const Icon = getIcon(ev.type);
          return (
            <div key={ev.id} className="panel">
              <div className="panel-header">
                <div className="row" style={{ gap: 9 }}>
                  <Icon size={16} color="var(--accent)" />
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {ev.id}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>
                    {ev.title}
                  </span>
                  <span className="badge badge-source">{ev.type}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => openEvidenceModal(ev.id)}
                >
                  <Eye size={12} /> Inspect Source Record
                </button>
              </div>
              <div className="panel-body stack-sm">
                <div className="kv-grid">
                  <div className="kv-item">
                    <div className="kv-label">Filename</div>
                    <div className="kv-value mono">{ev.filename}</div>
                  </div>
                  <div className="kv-item">
                    <div className="kv-label">Source & Receipt</div>
                    <div className="kv-value">
                      {ev.source} · <span className="mono">{ev.receivedAt}</span>
                    </div>
                  </div>
                  <div className="kv-item">
                    <div className="kv-label">Illustrative Hash (Simulated Placeholder)</div>
                    <div className="kv-value mono" style={{ fontSize: 11.5 }}>
                      {ev.illustrativeHash}
                    </div>
                  </div>
                  <div className="kv-item">
                    <div className="kv-label">Linked Findings</div>
                    <div className="kv-value mono">{ev.relevantFindingIds.join(', ')}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{ev.summary}</div>
                <div className="row" style={{ gap: 8, paddingTop: 4, fontSize: 11.5, color: 'var(--text-muted)' }}>
                  <ShieldCheck size={13} color="var(--status-green)" />
                  <span>Processing status: {ev.processingStatus}</span>
                  <span>·</span>
                  <span>{ev.accessHistory.length} illustrative handling log event(s)</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ActionBar
        backLabel="Investigation Reassessment"
        onBack={() => navigate('reassessment_final')}
        summaryText="Explore how findings trace explicitly to these primary records."
        primaryLabel="Open Relationship Analysis"
        onPrimary={() => navigate('relationships')}
      />
    </div>
  );
}
