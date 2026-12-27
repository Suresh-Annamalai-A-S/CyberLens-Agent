import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  RefreshCw,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { CASE_INFO, FINDINGS_DATA, INITIAL_ASSESSMENT } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function ReassessmentFinalScreen() {
  const { state, navigate, triggerReassessmentLoop } = useInvestigation();

  const urlSummary =
    state.urlStrategyOutcome === 'rejected_by_officer'
      ? `Rejected by officer ("${state.urlRejectionReason}")`
      : state.urlExecuted
        ? 'Completed — 0 exact watchlist match (domain mismatch noted)'
        : 'Not executed in this session';

  const txnSummary = state.txnExecuted
    ? `Completed — potential key match on ${CASE_INFO.beneficiaryAccount} ↔ ${CASE_INFO.suspiciousReferenceId}`
    : 'Not executed in this session';

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 09 · Stage: Reassess · Combined Investigation State
          </div>
          <h1 className="screen-title">Investigation Reassessment</h1>
          <p className="screen-subtitle">
            Synthesised case state incorporating outcomes from both analytical paths while strictly
            separating documented facts, deterministic checks, potential correlations, hypotheses,
            and unresolved gaps.
          </p>
        </div>
        <span className="badge badge-validated">
          <RefreshCw size={11} /> State Updated
        </span>
      </div>

      {/* Operation Outcome Summary */}
      <div className="grid-3">
        <div className="stat-tile">
          <div className="stat-label">Initial Objective</div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)', marginTop: 4 }}>
            Assess & Correlate Indicators
          </div>
          <div className="stat-note">Case {CASE_INFO.reference}</div>
        </div>
        <div className="stat-tile" style={{ borderColor: 'var(--status-amber-border)' }}>
          <div className="stat-label">OP-URL-001 Result</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#f0be6a', marginTop: 4 }}>
            {state.urlStrategyOutcome === 'rejected_by_officer'
              ? 'Rejected by IO'
              : state.urlExecuted
                ? 'No Exact Match'
                : 'Not Run'}
          </div>
          <div className="stat-note">{urlSummary}</div>
        </div>
        <div className="stat-tile" style={{ borderColor: 'var(--status-green-border)' }}>
          <div className="stat-label">OP-TXN-001 Result</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#69cf9f', marginTop: 4 }}>
            {state.txnExecuted ? 'Potential Lead Found' : 'Not Run'}
          </div>
          <div className="stat-note">{txnSummary}</div>
        </div>
      </div>

      {/* Epistemic separation matrix */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Combined Evidence & Reliability Separation</h2>
          <span className="mono muted" style={{ fontSize: 10.5 }}>
            STRICT CATEGORY DISTINCTION
          </span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Summary in Updated Case State</th>
                <th>Primary Records</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <ReliabilityBadge category="source_information" />
                </td>
                <td>
                  Written complaint narrative and screenshot describing ACME Bank impersonation
                  at <span className="mono">{CASE_INFO.candidateUrl}</span>.
                </td>
                <td className="mono">EVD-001, EVD-002</td>
              </tr>
              <tr>
                <td>
                  <ReliabilityBadge category="deterministically_validated" />
                </td>
                <td>
                  {CASE_INFO.reportedAmount} transfer ({CASE_INFO.transactionRef}) consistent across
                  EVD-001 & EVD-003; domain mismatch between {CASE_INFO.candidateUrl} and{' '}
                  {CASE_INFO.legitimateDomain}.
                </td>
                <td className="mono">FND-001, FND-002</td>
              </tr>
              <tr className="highlight-amber">
                <td>
                  <ReliabilityBadge category="potential_correlation" />
                </td>
                <td>
                  {CASE_INFO.beneficiaryAccount} appears in prior synthetic financial record{' '}
                  <span className="mono">{CASE_INFO.suspiciousReferenceId}</span> (09 May 2026).
                  Investigative lead only — not proof of ownership or guilt.
                </td>
                <td className="mono">FND-003, REF-FIN-SET-02</td>
              </tr>
              <tr>
                <td>
                  <ReliabilityBadge category="analytical_hypothesis" />
                </td>
                <td>
                  Unlisted candidate URL may represent a newly deployed lure; beneficiary account
                  reference may warrant cross-case review of {CASE_INFO.priorCaseReference}.
                </td>
                <td className="mono">HYP-1, HYP-2</td>
              </tr>
              <tr>
                <td>
                  <ReliabilityBadge category="unresolved_information" />
                </td>
                <td>
                  Zero watchlist match in REF-URL-SET-01; no confirmed domain operator identity; no
                  KYC establishing control of {CASE_INFO.beneficiaryAccount}; no technical link
                  tying URL operator to recipient.
                </td>
                <td className="mono">FND-004, UNR-1–3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Completion assessment vs real-world caveat */}
      <div className="grid-2">
        <div className="panel panel-green">
          <div className="panel-header">
            <h3 className="panel-title">
              <ClipboardCheck size={14} color="var(--status-green)" />
              Readiness for Officer Review
            </h3>
            <CheckCircle2 size={15} color="var(--status-green)" />
          </div>
          <div className="panel-body stack-sm" style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            <div>
              All currently permitted synthetic analytical operations in this demonstration scope
              have been evaluated. Findings ({FINDINGS_DATA.map((f) => f.id).join(', ')}) are
              traceable to original records and ready to be inspected in the Evidence Relationship
              view and organised into a draft dossier.
            </div>
            <div className="callout callout-amber" style={{ fontSize: 12 }}>
              <AlertTriangle size={14} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Important Distinction:</strong> Readiness for officer review does{' '}
                <em>not</em> mean the real-world cybercrime investigation is complete.
              </span>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Remaining Evidence Gaps</h3>
            <span className="badge badge-unresolved">3 Open Questions</span>
          </div>
          <div className="panel-body stack-sm">
            {INITIAL_ASSESSMENT.unresolved.map((u) => (
              <div
                key={u.id}
                style={{
                  padding: '8px 10px',
                  background: 'var(--bg-panel-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12,
                }}
              >
                <span className="mono" style={{ color: 'var(--status-amber)', marginRight: 6 }}>
                  {u.id}
                </span>
                <span style={{ color: 'var(--text-primary)' }}>{u.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ActionBar
        backLabel="Transaction Analysis"
        onBack={() => navigate('txn_analysis')}
        summaryText="Continue / Reassess loop: return to Stage 4 to evaluate another strategy, inspect Scam Network Map, or advance to Stage 6."
        secondaryAction={{
          label: 'Reassess → Stage 4 Strategy',
          onClick: () => triggerReassessmentLoop('Stage 5'),
          variant: 'amber',
        }}
        primaryLabel="Open Scam Network Map"
        onPrimary={() => navigate('scam_network')}
      />
    </div>
  );
}
