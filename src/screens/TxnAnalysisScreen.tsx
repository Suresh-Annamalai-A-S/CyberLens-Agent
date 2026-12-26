import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Database,
  Eye,
  Link2,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ProcessingView } from '../components/ProcessingView';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { CASE_INFO } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function TxnAnalysisScreen() {
  const {
    state,
    navigate,
    completeTxnAnalysis,
    openEvidenceModal,
    openReferenceModal,
  } = useInvestigation();

  const [running, setRunning] = useState(!state.txnExecuted);
  const [showBasis, setShowBasis] = useState(true);

  const handleDone = () => {
    completeTxnAnalysis();
    setRunning(false);
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 08 · Stage: Execute · Operation OP-TXN-001 (Alternative Strategy)
          </div>
          <h1 className="screen-title">Transaction Correlation Analysis</h1>
          <p className="screen-subtitle">
            Cross-referencing beneficiary account reference{' '}
            <span className="mono">{CASE_INFO.beneficiaryAccount}</span> from EVD-003 against the
            authorised synthetic financial reference dataset (REF-FIN-SET-02).
          </p>
        </div>
        {!running && (
          <span className="badge badge-correlation">
            <Link2 size={12} /> Potential Correlation Identified
          </span>
        )}
      </div>

      {running ? (
        <ProcessingView
          operationCode="OP-TXN-001"
          title={`Correlating ${CASE_INFO.beneficiaryAccount} Against REF-FIN-SET-02`}
          steps={[
            'Validating Officer Approval for alternative strategy OP-TXN-001…',
            'Extracting transfer fields for TXN-DEMO-88412 from EVD-003…',
            'Comparing ACC-DEMO-002 against synthetic financial records (REF-FIN-SET-02)…',
            'Verifying temporal ordering against SYN-REF-204 (09 May 2026)…',
          ]}
          onComplete={handleDone}
        />
      ) : (
        <>
          {/* Strong Neutrality Banner */}
          <div className="callout callout-amber">
            <AlertTriangle
              size={18}
              color="var(--status-amber)"
              style={{ flexShrink: 0, marginTop: 1 }}
            />
            <div>
              <strong>Potential Lead — Not Proof of Guilt or Ownership:</strong> Exact key matching
              identified reference <span className="mono">{CASE_INFO.suspiciousReferenceId}</span>{' '}
              associating <span className="mono">{CASE_INFO.beneficiaryAccount}</span> with a prior
              reported suspicious transaction.{' '}
              <strong>
                This correlation does NOT independently establish account ownership, identity,
                intent, guilt, or responsibility for the phishing incident.
              </strong>
            </div>
          </div>

          {/* Transfer flow banner */}
          <div className="panel panel-amber">
            <div className="panel-header">
              <h2 className="panel-title">Identified Synthetic Financial Relationship</h2>
              <ReliabilityBadge category="potential_correlation" />
            </div>
            <div className="panel-body">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: 12,
                  alignItems: 'stretch',
                }}
              >
                <div className="adaptive-node">
                  <div className="mono muted" style={{ fontSize: 10 }}>
                    SOURCE ACCOUNT REF
                  </div>
                  <div
                    className="mono"
                    style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}
                  >
                    {CASE_INFO.sourceAccount}
                  </div>
                  <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>
                    Complainant reference (EVD-001, EVD-003)
                  </div>
                </div>

                <div
                  className="adaptive-node"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    borderColor: 'var(--accent-border)',
                    background: 'var(--accent-soft)',
                  }}
                >
                  <div className="mono" style={{ fontSize: 10, color: 'var(--accent)' }}>
                    {CASE_INFO.transactionRef} · IMPS-DEMO
                  </div>
                  <div
                    className="mono row"
                    style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', margin: '4px 0' }}
                  >
                    {CASE_INFO.reportedAmount} <ArrowRight size={15} color="var(--accent)" />
                  </div>
                  <div className="mono muted" style={{ fontSize: 10.5 }}>
                    {CASE_INFO.transactionTimestamp}
                  </div>
                </div>

                <div className="adaptive-node rejected">
                  <div className="mono" style={{ fontSize: 10, color: '#f0be6a' }}>
                    BENEFICIARY ACCOUNT REF
                  </div>
                  <div
                    className="mono"
                    style={{ fontSize: 16, fontWeight: 700, color: '#f0be6a', marginTop: 4 }}
                  >
                    {CASE_INFO.beneficiaryAccount}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                    Shared key with {CASE_INFO.suspiciousReferenceId}
                  </div>
                </div>

                <div className="adaptive-node rejected">
                  <div className="mono" style={{ fontSize: 10, color: '#f0be6a' }}>
                    PRIOR SYNTHETIC REFERENCE
                  </div>
                  <div
                    className="mono"
                    style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}
                  >
                    {CASE_INFO.suspiciousReferenceId}
                  </div>
                  <div className="mono muted" style={{ fontSize: 11, marginTop: 2 }}>
                    {CASE_INFO.priorReferenceDate} · {CASE_INFO.priorCaseReference}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid-asymmetric-left">
            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">
                  <Database size={14} color="var(--accent)" />
                  Correlation Record Matrix
                </h3>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setShowBasis((v) => !v)}
                >
                  {showBasis ? 'Hide Basis' : 'Inspect Correlation Basis'}
                </button>
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Attribute</th>
                      <th>Submitted Case (EVD-003)</th>
                      <th>Reference Record ({CASE_INFO.suspiciousReferenceId})</th>
                      <th>Alignment</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="highlight-amber">
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                        Account Reference
                      </td>
                      <td className="mono">{CASE_INFO.beneficiaryAccount}</td>
                      <td className="mono">{CASE_INFO.beneficiaryAccount}</td>
                      <td>
                        <span className="badge badge-correlation">Exact Key Match</span>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                        Record Timestamp
                      </td>
                      <td className="mono">{CASE_INFO.transactionTimestamp}</td>
                      <td className="mono">{CASE_INFO.priorReferenceDate}</td>
                      <td>
                        <span className="badge badge-validated">Prior (−5 Days)</span>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                        Reference Identifier
                      </td>
                      <td className="mono">{CASE_INFO.transactionRef}</td>
                      <td className="mono">{CASE_INFO.priorCaseReference}</td>
                      <td>
                        <span className="badge badge-source">Separate Records</span>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                        Account Holder Identity
                      </td>
                      <td className="muted">Not present in EVD-003</td>
                      <td className="muted">Not established in REF-FIN-SET-02</td>
                      <td>
                        <span className="badge badge-unresolved">Unresolved</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {showBasis && (
                <div
                  className="panel-body-compact"
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    background: 'var(--bg-input)',
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--text-primary)' }}>Correlation Basis:</strong>{' '}
                  Deterministic equality check on synthetic identifier{' '}
                  <span className="mono">{CASE_INFO.beneficiaryAccount}</span> across two distinct
                  records (EVD-003 and REF-FIN-SET-02 / {CASE_INFO.suspiciousReferenceId}). Note
                  that no attribution to any individual or link to{' '}
                  <span className="mono">{CASE_INFO.candidateUrl}</span> is asserted.
                </div>
              )}
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Inspect Source & Reference Records</h3>
              </div>
              <div className="panel-body stack-sm">
                <button
                  type="button"
                  className="btn btn-full"
                  style={{ justifyContent: 'space-between' }}
                  onClick={() => openEvidenceModal('EVD-003')}
                >
                  <span className="row">
                    <Eye size={14} color="var(--accent)" />
                    View Transaction Evidence (EVD-003)
                  </span>
                  <span className="mono muted" style={{ fontSize: 10.5 }}>CSV</span>
                </button>
                <button
                  type="button"
                  className="btn btn-full"
                  style={{ justifyContent: 'space-between' }}
                  onClick={() => openReferenceModal('REF-FIN-SET-02')}
                >
                  <span className="row">
                    <Database size={14} color="#f0be6a" />
                    View Reference Record (REF-FIN-SET-02)
                  </span>
                  <span className="mono muted" style={{ fontSize: 10.5 }}>SYN</span>
                </button>
                <button
                  type="button"
                  className="btn btn-full"
                  style={{ justifyContent: 'space-between' }}
                  onClick={() => openEvidenceModal('EVD-001')}
                >
                  <span className="row">
                    <Eye size={14} color="var(--text-secondary)" />
                    View Source Complaint (EVD-001)
                  </span>
                  <span className="mono muted" style={{ fontSize: 10.5 }}>TXT</span>
                </button>
                <div
                  style={{
                    marginTop: 6,
                    padding: '10px 12px',
                    background: 'var(--bg-panel-subtle)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--text-primary)' }}>Analytical Conclusion:</strong>{' '}
                  A potential financial relationship has been identified for further authorised
                  investigation. Formal bank KYC and statement requests are required to establish
                  who controls <span className="mono">{CASE_INFO.beneficiaryAccount}</span>.
                </div>
              </div>
            </div>
          </div>

          <ActionBar
            backLabel="Adaptive Reassessment"
            onBack={() => navigate('reassessment_alt')}
            summaryText="Both analytical paths evaluated. Continue to combine results into an updated case state."
            primaryLabel="Continue to Investigation Reassessment"
            onPrimary={() => navigate('reassessment_final')}
          />
        </>
      )}
    </div>
  );
}
