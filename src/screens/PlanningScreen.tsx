import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Gauge,
  GitBranch,
  Lock,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { CASE_INFO, REJECTION_REASONS } from '../data/caseData';
import { WEBSITE_RISK_ASSESSMENTS } from '../data/cyberlensData';
import { useInvestigation } from '../state/InvestigationContext';

export function PlanningScreen() {
  const {
    state,
    navigate,
    approveUrlAnalysis,
    rejectUrlAnalysis,
    openEvidenceModal,
    openReferenceModal,
  } = useInvestigation();

  const [showRejectBox, setShowRejectBox] = useState(false);
  const [selectedReason, setSelectedReason] = useState(REJECTION_REASONS[0]);

  const handleApprove = () => {
    approveUrlAnalysis();
    navigate('url_analysis');
  };

  const handleConfirmReject = () => {
    rejectUrlAnalysis(selectedReason);
    setShowRejectBox(false);
    navigate('reassessment_alt');
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 05 · Stage: Decide · Adaptive Investigation Core
          </div>
          <h1 className="screen-title">Adaptive Investigation Planning</h1>
          <p className="screen-subtitle">
            CyberLens AI does not execute a fixed script. Based on the current case state, it
            proposes the highest-context analytical step for Investigating Officer approval — and
            reassesses if rejected or inconclusive.
          </p>
        </div>
        <span className="badge badge-hypothesis">Human-in-the-Loop Gate</span>
      </div>

      {/* Live Adaptive Reasoning State Strip */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <GitBranch size={14} color="var(--accent)" />
            Adaptive Investigation Decision Tree (Current State)
          </h2>
          <span className="mono muted" style={{ fontSize: 10.5 }}>
            AUDITABLE RATIONALE · NOT HIDDEN CHAIN-OF-THOUGHT
          </span>
        </div>
        <div className="panel-body">
          <div className="grid-3">
            <div className="adaptive-node">
              <div className="mono muted" style={{ fontSize: 10, marginBottom: 3 }}>
                CURRENT OBJECTIVE
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                Correlate Reported Digital Indicators
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                Determine whether available synthetic reference records contain matches linked to{' '}
                {CASE_INFO.candidateUrl} or {CASE_INFO.beneficiaryAccount}.
              </div>
            </div>

            <div
              className={`adaptive-node ${
                state.urlStrategyOutcome === 'rejected_by_officer'
                  ? 'rejected'
                  : state.urlExecuted
                    ? 'rejected'
                    : 'active-alt'
              }`}
            >
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 3 }}>
                PRIMARY PROPOSAL · OP-URL-001
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                URL Correlation Analysis
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                {state.urlStrategyOutcome === 'rejected_by_officer'
                  ? 'Rejected by IO — adaptive pivot recorded.'
                  : state.urlExecuted
                    ? 'Executed — 0 exact match in REF-URL-SET-01.'
                    : 'Pending officer approval or rejection.'}
              </div>
            </div>

            <div
              className={`adaptive-node ${state.txnExecuted ? 'matched' : ''}`}
            >
              <div className="mono muted" style={{ fontSize: 10, marginBottom: 3 }}>
                CONTINGENCY PIVOT · OP-TXN-001
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                Transaction Relationship Analysis
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                {state.txnExecuted
                  ? 'Executed — potential match SYN-REF-204 identified.'
                  : 'Standby alternative using EVD-003 if URL check is rejected or inconclusive.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Proposal Card */}
      <div className="grid-asymmetric-left">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h2 className="panel-title">
              <ShieldCheck size={15} color="var(--accent)" />
              Proposed Next Operation: URL Correlation Analysis
            </h2>
            <span className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
              OP-URL-001
            </span>
          </div>
          <div className="panel-body stack-md">
            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Target Candidate Indicator</div>
                <div className="kv-value mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {CASE_INFO.candidateUrl}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Target Reference Dataset</div>
                <div className="kv-value mono">REF-URL-SET-01 + REF-ENT-SET-03</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Source Evidence Anchor</div>
                <div className="kv-value mono">EVD-001 §2 · EVD-002</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Permission Requirement</div>
                <div className="kv-value">Authorised Officer Approval (Simulated)</div>
              </div>
            </div>

            <div className="stack-sm">
              <div
                style={{
                  padding: '10px 12px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div className="mono muted" style={{ fontSize: 10, marginBottom: 4 }}>
                  REASON FOR SELECTION
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
                  The complaint identifies an impersonated banking entity ({CASE_INFO.impersonatedEntity})
                  and supplies a candidate external URL ({CASE_INFO.candidateUrl}). Checking this
                  indicator against authorised synthetic reference lists is a low-cost, bounded
                  first test before pursuing financial record correlation.
                </div>
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div
                  style={{
                    padding: '10px 12px',
                    background: 'var(--bg-panel-subtle)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div className="mono" style={{ fontSize: 10, color: 'var(--status-green)', marginBottom: 4 }}>
                    EXPECTED ANALYTICAL VALUE
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Could detect a prior reported phishing lure match and verifies domain alignment
                    against official synthetic domain {CASE_INFO.legitimateDomain}.
                  </div>
                </div>
                <div
                  style={{
                    padding: '10px 12px',
                    background: 'var(--bg-panel-subtle)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div className="mono" style={{ fontSize: 10, color: 'var(--status-amber)', marginBottom: 4 }}>
                    RELEVANT LIMITATIONS
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Watchlists are bounded. Newly registered or unlisted domains often produce zero
                    exact matches; absence of a match never proves safety.
                  </div>
                </div>
              </div>
            </div>

            {!showRejectBox ? (
              <div className="row-wrap" style={{ paddingTop: 4 }}>
                <button type="button" className="btn btn-primary" onClick={handleApprove}>
                  <CheckCircle2 size={14} />
                  Approve Proposed Analysis (Run OP-URL-001)
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-amber"
                  onClick={() => setShowRejectBox(true)}
                >
                  <XCircle size={14} />
                  Reject / Request Alternative Strategy
                </button>
              </div>
            ) : (
              <div
                className="stack-sm"
                style={{
                  padding: 14,
                  background: 'rgba(212, 155, 62, 0.07)',
                  border: '1px solid var(--status-amber-border)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 12.5, color: '#f0be6a' }}>
                  Record Officer Rejection Rationale (Triggers Adaptive Replanning)
                </div>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
                  Rejecting OP-URL-001 will not terminate the investigation. The adaptive planner
                  will reassess remaining evidence (EVD-003) and propose an alternative operation.
                </p>
                <label className="mono muted" htmlFor="reject-reason" style={{ fontSize: 10 }}>
                  SELECT AUDITABLE REASON
                </label>
                <select
                  id="reject-reason"
                  className="select-input"
                  value={selectedReason}
                  onChange={(e) => setSelectedReason(e.target.value)}
                >
                  {REJECTION_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <div className="row-wrap" style={{ paddingTop: 4 }}>
                  <button
                    type="button"
                    className="btn btn-amber"
                    onClick={handleConfirmReject}
                  >
                    Confirm Rejection & Reassess Strategy
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShowRejectBox(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Side Context Panel */}
        <div className="stack-md">
          <div className="panel">
            <div className="panel-header">
              <h3 className="panel-title">Available Candidate Indicators</h3>
              <span className="muted mono" style={{ fontSize: 10.5 }}>
                FROM EXTRACTION
              </span>
            </div>
            <div className="panel-body-compact stack-sm">
              <div
                style={{
                  padding: '9px 11px',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div className="row-between">
                  <span className="mono" style={{ fontWeight: 600, color: 'var(--accent)' }}>
                    {CASE_INFO.candidateUrl}
                  </span>
                  <ReliabilityBadge category="candidate_indicator" short />
                </div>
                <div className="muted" style={{ fontSize: 11, marginTop: 3 }}>
                  Selected for primary URL check (OP-URL-001)
                </div>
              </div>
              <div
                style={{
                  padding: '9px 11px',
                  background: 'var(--bg-panel-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div className="row-between">
                  <span className="mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {CASE_INFO.beneficiaryAccount}
                  </span>
                  <ReliabilityBadge category="candidate_indicator" short />
                </div>
                <div className="muted" style={{ fontSize: 11, marginTop: 3 }}>
                  Available financial lead from EVD-003 ({CASE_INFO.reportedAmount})
                </div>
              </div>
              <div className="row-wrap" style={{ paddingTop: 4 }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openReferenceModal('REF-URL-SET-01')}
                >
                  Preview REF-URL-SET-01
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openEvidenceModal('EVD-003')}
                >
                  Inspect EVD-003
                </button>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3 className="panel-title">Previous Analytical Operations</h3>
            </div>
            <div className="panel-body-compact stack-sm">
              {state.operationHistory.slice(0, 3).map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    paddingBottom: 8,
                    borderBottom: '1px solid var(--border-subtle)',
                    fontSize: 12,
                  }}
                >
                  <div className="row-between">
                    <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent)' }}>
                      {entry.operationCode}
                    </span>
                    <span className="muted" style={{ fontSize: 10.5 }}>
                      {entry.status}
                    </span>
                  </div>
                  <div style={{ color: 'var(--text-primary)', marginTop: 2 }}>{entry.title}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="callout callout-amber">
            <AlertTriangle
              size={15}
              color="var(--status-amber)"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <div style={{ fontSize: 12 }}>
              <strong>Two Ways to See Adaptation:</strong> Either <em>Approve</em> OP-URL-001 to
              observe an inconclusive result trigger replanning, or <em>Reject</em> it directly to
              see the planner immediately pivot to Transaction Relationship Analysis.
            </div>
          </div>
        </div>
      </div>

      {/* Stage 4 Integrated Capability: Risk Scoring + Explicit Permission Policy Check */}
      <div className="grid-2">
        <div className="panel panel-amber">
          <div className="panel-header">
            <h3 className="panel-title">
              <Gauge size={14} color="#f0be6a" />
              Stage 4 Input — Intelligent Website Risk Scoring
            </h3>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => navigate('risk_scoring')}
            >
              Inspect Factors
            </button>
          </div>
          <div className="panel-body-compact stack-sm" style={{ fontSize: 12 }}>
            <div className="row-between">
              <span className="mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                {WEBSITE_RISK_ASSESSMENTS[0].domain}
              </span>
              <span className="badge badge-correlation">
                {WEBSITE_RISK_ASSESSMENTS[0].computedScore} / {WEBSITE_RISK_ASSESSMENTS[0].availableMaxScore} avail pts
              </span>
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              20 pts unavailable (offline WHOIS). Access restriction logged:{' '}
              <strong>CAPTCHA / Cloudflare challenge — not bypassed</strong>. Score prioritises
              review only; never proof of crime.
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              <Lock size={14} color="var(--accent)" />
              Policy &amp; Permission Gate (Agent Cannot Self-Grant)
            </h3>
          </div>
          <div className="panel-body-compact stack-sm" style={{ fontSize: 11.5 }}>
            <div className="row-between">
              <span>OP-URL-001 (Passive Synthetic Watchlist Check)</span>
              <span className="badge badge-validated" style={{ fontSize: 9.5 }}>PERMITTED</span>
            </div>
            <div className="row-between">
              <span>OP-TXN-001 (Authorised Synthetic Ledger Correlation)</span>
              <span className="badge badge-validated" style={{ fontSize: 9.5 }}>PERMITTED</span>
            </div>
            <div className="row-between">
              <span>CAPTCHA / Cloudflare / Login Bypass</span>
              <span className="badge badge-unresolved" style={{ fontSize: 9.5 }}>BLOCKED</span>
            </div>
            <div className="row-between">
              <span>Automated Website Takedown / Blocking</span>
              <span className="badge badge-unresolved" style={{ fontSize: 9.5 }}>BLOCKED</span>
            </div>
          </div>
        </div>
      </div>

      <ActionBar
        backLabel="Case Assessment"
        onBack={() => navigate('assessment')}
        summaryText="Officer decision required above before any simulated correlation executes."
      />
    </div>
  );
}
