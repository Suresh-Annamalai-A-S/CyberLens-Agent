import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Lock,
  RefreshCw,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { ALTERNATIVE_STRATEGY_OPTIONS, CASE_INFO } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function ReassessmentAltScreen() {
  const {
    state,
    navigate,
    approveTxnAnalysis,
    setAlternateOptionInspected,
    openEvidenceModal,
    openReferenceModal,
  } = useInvestigation();

  const wasRejected = state.urlStrategyOutcome === 'rejected_by_officer';

  const handleApproveAlt = () => {
    approveTxnAnalysis();
    navigate('txn_analysis');
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 07 · Stage: Reassess → Decide · Adaptive Pivot Demonstration
          </div>
          <h1 className="screen-title">Adaptive Reassessment & Alternative Strategy</h1>
          <p className="screen-subtitle">
            {wasRejected
              ? 'Because the Investigating Officer rejected the initial URL correlation proposal, CyberLens AI reassessed the remaining case evidence and formulated an alternative analytical path.'
              : 'Because URL correlation returned no exact watchlist match, CyberLens AI reassessed the unresolved information gap and pivoted to an independently assessable financial lead.'}
          </p>
        </div>
        <span className="badge badge-correlation">
          <RefreshCw size={11} /> Strategy Replanned
        </span>
      </div>

      {/* Visual Pivot Sequence */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <GitBranch size={14} color="var(--accent)" />
            Adaptive Strategy Pivot Summary
          </h2>
          <span className="mono muted" style={{ fontSize: 10.5 }}>
            {wasRejected ? 'TRIGGER: OFFICER REJECTION' : 'TRIGGER: INCONCLUSIVE OP-URL-001'}
          </span>
        </div>
        <div className="panel-body">
          <div className="grid-3">
            <div className="adaptive-node rejected">
              <div className="mono" style={{ fontSize: 10, color: '#f0be6a', marginBottom: 4 }}>
                1 · PREVIOUS STRATEGY (OP-URL-001)
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                URL Correlation Analysis
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                {wasRejected
                  ? `Rejected by IO-DEMO-041. Recorded rationale: "${state.urlRejectionReason}".`
                  : `Completed with 0 exact matches for ${CASE_INFO.candidateUrl} in REF-URL-SET-01.`}
              </div>
            </div>

            <div className="adaptive-node">
              <div className="mono muted" style={{ fontSize: 10, marginBottom: 4 }}>
                2 · REASSESSMENT OF REMAINING EVIDENCE
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                Unexplored Financial Lead Identified
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                EVD-003 documents a structured {CASE_INFO.reportedAmount} transfer (
                <span className="mono">{CASE_INFO.sourceAccount}</span> →{' '}
                <span className="mono">{CASE_INFO.beneficiaryAccount}</span>) not yet correlated.
              </div>
            </div>

            <div className="adaptive-node active-alt">
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 4 }}>
                3 · PROPOSED ALTERNATIVE (OP-TXN-001)
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                Transaction Relationship Analysis
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                Cross-reference <span className="mono">{CASE_INFO.beneficiaryAccount}</span> against
                authorised synthetic financial dataset REF-FIN-SET-02.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Alternative Strategy Proposal */}
      <div className="grid-asymmetric-left">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h2 className="panel-title">Recommended Alternative: Transaction Relationship Analysis</h2>
            <span className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
              OP-TXN-001
            </span>
          </div>
          <div className="panel-body stack-md">
            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Source Record</div>
                <div className="kv-value mono">EVD-003 ({CASE_INFO.transactionRef})</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Transaction Path</div>
                <div className="kv-value mono">
                  {CASE_INFO.sourceAccount} → {CASE_INFO.beneficiaryAccount}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Reported Amount</div>
                <div className="kv-value mono" style={{ color: '#f0be6a', fontWeight: 600 }}>
                  {CASE_INFO.reportedAmount}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Reference Dataset</div>
                <div className="kv-value mono">REF-FIN-SET-02</div>
              </div>
            </div>

            <div
              style={{
                padding: '11px 13px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 12.5,
                color: 'var(--text-secondary)',
              }}
            >
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 4 }}>
                WHY THIS ALTERNATIVE WAS SELECTED
              </div>
              Rejecting or exhausting one analytical approach does not end the investigation. The
              submitted transaction record (EVD-003) provides an independently assessable financial
              identifier (<span className="mono">{CASE_INFO.beneficiaryAccount}</span>). Checking it
              against synthetic financial reference records may uncover prior reported incidents even
              while the URL remains unresolved.
            </div>

            <div className="row-wrap">
              <button type="button" className="btn btn-primary" onClick={handleApproveAlt}>
                <CheckCircle2 size={14} />
                Approve Alternative Strategy (Run OP-TXN-001)
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => openEvidenceModal('EVD-003')}
              >
                Inspect EVD-003
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => openReferenceModal('REF-FIN-SET-02')}
              >
                Preview REF-FIN-SET-02
              </button>
            </div>
          </div>
        </div>

        {/* Bounded Options Comparison */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Candidate Strategy Options Evaluated</h3>
            <span className="muted mono" style={{ fontSize: 10 }}>
              PERMISSION-BOUNDED
            </span>
          </div>
          <div className="panel-body-compact stack-sm">
            {ALTERNATIVE_STRATEGY_OPTIONS.map((opt) => {
              const expanded = state.alternateOptionInspected === opt.id || opt.recommended;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setAlternateOptionInspected(
                      state.alternateOptionInspected === opt.id ? null : opt.id
                    )
                  }
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${
                      opt.recommended ? 'var(--accent-border)' : 'var(--border-subtle)'
                    }`,
                    background: opt.recommended
                      ? 'var(--accent-soft)'
                      : 'var(--bg-panel-subtle)',
                    cursor: 'pointer',
                  }}
                >
                  <div className="row-between" style={{ gap: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--text-primary)' }}>
                      {opt.title}
                    </span>
                    {opt.recommended ? (
                      <ReliabilityBadge category="analytical_hypothesis" short />
                    ) : (
                      <span className="badge badge-source" style={{ fontSize: 9.5 }}>
                        <Lock size={10} /> {opt.status}
                      </span>
                    )}
                  </div>
                  {expanded && (
                    <div
                      style={{
                        fontSize: 11.5,
                        color: 'var(--text-secondary)',
                        marginTop: 6,
                      }}
                    >
                      {opt.rationale}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="callout callout-amber">
        <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12 }}>
          <strong>Legal Boundary:</strong> Notice that website blocking/takedown is intentionally
          marked <em>Not Permitted in Tool</em>. Such measures require authorised statutory orders
          (e.g. Section 69A IT Act process where applicable) — never autonomous AI action.
        </div>
      </div>

      <ActionBar
        backLabel="Return to Assessment"
        onBack={() => navigate('assessment')}
        summaryText="Approve OP-TXN-001 to execute the simulated transaction correlation, or return to prior stages."
        secondaryAction={{
          label: 'Back to Planning (OP-URL-001)',
          onClick: () => navigate('planning'),
        }}
      />
    </div>
  );
}
