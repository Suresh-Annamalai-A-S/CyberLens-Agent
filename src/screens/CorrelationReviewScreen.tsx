import { AlertTriangle, ArrowRight, Eye, GitBranch } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { CASE_INFO } from '../data/caseData';
import { CORRELATION_LEADS } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';

export function CorrelationReviewScreen() {
  const { navigate, openEvidenceModal, openReferenceModal } = useInvestigation();

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            DI-01 · Digital Intelligence Analysis · Lead Evaluation
          </div>
          <h1 className="screen-title">Correlation & Lead Review</h1>
          <p className="screen-subtitle">
            Cross-record relationships evaluated across approved intelligence and submitted records.
            No confidence score is used to imply guilt, identity, or legal responsibility.
          </p>
        </div>
        <span className="badge badge-correlation">Leads Require Verification</span>
      </div>

      <div className="callout callout-amber">
        <AlertTriangle size={16} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12.5 }}>
          <strong>Neutrality Standard:</strong> A repeated identifier across two records indicates a{' '}
          <em>potential investigative lead</em> — never proof of ownership, common authorship,
          intent, or guilt. Thematic wording similarity alone is explicitly marked insufficiently
          supported below.
        </div>
      </div>

      <div className="stack-md">
        {CORRELATION_LEADS.map((lead) => (
          <div
            key={lead.id}
            className={`panel ${
              lead.category === 'potential_correlation'
                ? 'panel-amber'
                : lead.category === 'deterministically_validated'
                  ? 'panel-green'
                  : ''
            }`}
          >
            <div className="panel-header">
              <div className="row-wrap" style={{ gap: 8 }}>
                <GitBranch size={14} color="var(--accent)" />
                <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  {lead.id}
                </span>
                <span style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>
                  {lead.title}
                </span>
              </div>
              <ReliabilityBadge category={lead.category} />
            </div>
            <div className="panel-body stack-md">
              <div className="kv-grid">
                <div className="kv-item">
                  <div className="kv-label">Source Record</div>
                  <div className="kv-value mono">{lead.sourceRecord}</div>
                </div>
                <div className="kv-item">
                  <div className="kv-label">Matched / Compared Record</div>
                  <div className="kv-value mono">{lead.targetRecord}</div>
                </div>
                <div className="kv-item">
                  <div className="kv-label">Matched Indicator</div>
                  <div className="kv-value mono" style={{ color: '#f0be6a', fontWeight: 600 }}>
                    {lead.matchedIndicator}
                  </div>
                </div>
                <div className="kv-item">
                  <div className="kv-label">Matching Method</div>
                  <div className="kv-value">{lead.matchingMethod}</div>
                </div>
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                <div
                  style={{
                    padding: '10px 12px',
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div className="mono muted" style={{ fontSize: 10, marginBottom: 4 }}>
                    CORRELATION CONTEXT
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
                    {lead.correlationContext}
                  </div>
                </div>
                <div
                  style={{
                    padding: '10px 12px',
                    background: 'rgba(212, 155, 62, 0.06)',
                    border: '1px solid var(--status-amber-border)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div className="mono" style={{ fontSize: 10, color: '#f0be6a', marginBottom: 4 }}>
                    LIMITATIONS & NON-GUILT NOTE
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    {lead.limitations}
                  </div>
                </div>
              </div>

              <div className="row-between">
                <div className="row-wrap" style={{ gap: 8 }}>
                  <span className="muted" style={{ fontSize: 11.5 }}>
                    Status: <strong style={{ color: 'var(--text-primary)' }}>{lead.verificationStatus}</strong>
                  </span>
                  <span className="mono muted" style={{ fontSize: 11 }}>
                    Refs: {lead.supportingRefs.join(', ')}
                  </span>
                </div>
                <div className="row-wrap" style={{ gap: 6 }}>
                  {lead.supportingRefs.includes('EVD-003') && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openEvidenceModal('EVD-003')}
                    >
                      <Eye size={12} /> EVD-003
                    </button>
                  )}
                  {lead.supportingRefs.includes('REF-FIN-SET-02') && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openReferenceModal('REF-FIN-SET-02')}
                    >
                      REF-FIN-SET-02
                    </button>
                  )}
                  {lead.supportingRefs.includes('REF-ENT-SET-03') && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openReferenceModal('REF-ENT-SET-03')}
                    >
                      REF-ENT-SET-03
                    </button>
                  )}
                  {lead.linkedCaseId && (
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => navigate('intake')}
                    >
                      Open {CASE_INFO.reference} <ArrowRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ActionBar
        backLabel="Indicator Register"
        onBack={() => navigate('indicator_register')}
        summaryText="Launch the full end-to-end adaptive investigation workflow for TNCCW-DEMO-001."
        primaryLabel="Open Case Intake (TNCCW-DEMO-001)"
        onPrimary={() => navigate('intake')}
      />
    </div>
  );
}
