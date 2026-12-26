import { useState } from 'react';
import {
  AlertTriangle,
  Database,
  Eye,
  MinusCircle,
  ShieldAlert,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ProcessingView } from '../components/ProcessingView';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { CASE_INFO, REFERENCE_DATASETS } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function UrlAnalysisScreen() {
  const {
    state,
    navigate,
    completeUrlAnalysis,
    openEvidenceModal,
    openReferenceModal,
  } = useInvestigation();

  const [running, setRunning] = useState(!state.urlExecuted);

  const handleDone = () => {
    completeUrlAnalysis();
    setRunning(false);
  };

  const urlDataset = REFERENCE_DATASETS['REF-URL-SET-01'];

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 06 · Stage: Execute · Operation OP-URL-001 (Simulated Lookup)
          </div>
          <h1 className="screen-title">URL Correlation Analysis</h1>
          <p className="screen-subtitle">
            Deterministic comparison of extracted candidate URL{' '}
            <span className="mono">{CASE_INFO.candidateUrl}</span> against local synthetic reference
            datasets (REF-URL-SET-01 and REF-ENT-SET-03).
          </p>
        </div>
        {!running && (
          <span className="badge badge-unresolved">
            <MinusCircle size={12} /> No Exact Watchlist Match
          </span>
        )}
      </div>

      {running ? (
        <ProcessingView
          operationCode="OP-URL-001"
          title={`Correlating ${CASE_INFO.candidateUrl} Against Synthetic Datasets`}
          steps={[
            'Confirming Officer Approval token (IO-DEMO-041)…',
            'Checking exact string matches in REF-URL-SET-01 (4 entries)…',
            'Comparing candidate URL against official registry REF-ENT-SET-03…',
            'Recording result and unresolved status in session audit log…',
          ]}
          onComplete={handleDone}
        />
      ) : (
        <>
          {/* Operation Summary Strip */}
          <div className="grid-4">
            <div className="stat-tile">
              <div className="stat-label">Operation ID</div>
              <div className="stat-value mono" style={{ fontSize: 16, color: 'var(--accent)' }}>
                OP-URL-001
              </div>
              <div className="stat-note">Approved by IO-DEMO-041</div>
            </div>
            <div className="stat-tile">
              <div className="stat-label">Candidate URL</div>
              <div className="stat-value mono" style={{ fontSize: 13.5 }}>
                {CASE_INFO.candidateUrl}
              </div>
              <div className="stat-note">Source: EVD-001 §2, EVD-002</div>
            </div>
            <div className="stat-tile">
              <div className="stat-label">REF-URL-SET-01</div>
              <div className="stat-value mono" style={{ fontSize: 16, color: '#e69292' }}>
                0 Matches
              </div>
              <div className="stat-note">4 entries compared (exact)</div>
            </div>
            <div className="stat-tile">
              <div className="stat-label">REF-ENT-SET-03</div>
              <div className="stat-value mono" style={{ fontSize: 15, color: '#f0be6a' }}>
                Domain Mismatch
              </div>
              <div className="stat-note">Official: {CASE_INFO.legitimateDomain}</div>
            </div>
          </div>

          <div className="callout callout-amber">
            <ShieldAlert
              size={18}
              color="var(--status-amber)"
              style={{ flexShrink: 0, marginTop: 1 }}
            />
            <div>
              <strong>Inconclusive Result — Not Proof of Safety:</strong> No exact match was found
              for <span className="mono">{CASE_INFO.candidateUrl}</span> in configured synthetic
              dataset <span className="mono">REF-URL-SET-01</span>.{' '}
              <strong>
                Absence of a match does NOT establish that the URL is legitimate or harmless.
              </strong>{' '}
              The primary investigative question remains unresolved, triggering adaptive reassessment.
            </div>
          </div>

          <div className="grid-asymmetric-left">
            <div className="panel">
              <div className="panel-header">
                <h2 className="panel-title">
                  <Database size={14} color="var(--accent)" />
                  Simulated Comparison Table — REF-URL-SET-01
                </h2>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openReferenceModal('REF-URL-SET-01')}
                >
                  Open Dataset
                </button>
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Dataset Entry</th>
                      <th>Category</th>
                      <th>Recorded Date</th>
                      <th>Comparison Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {urlDataset.entries.map((entry) => (
                      <tr key={entry.key}>
                        <td className="mono" style={{ color: 'var(--text-primary)' }}>
                          {entry.key}
                        </td>
                        <td>{entry.value}</td>
                        <td className="mono">{entry.date}</td>
                        <td>
                          <span className="badge badge-source">No Exact Match</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="stack-md">
              <div className="panel panel-amber">
                <div className="panel-header">
                  <h3 className="panel-title">Domain Registry Check (REF-ENT-SET-03)</h3>
                  <ReliabilityBadge category="deterministically_validated" short />
                </div>
                <div className="panel-body stack-sm">
                  <div className="kv-grid">
                    <div className="kv-item">
                      <div className="kv-label">Submitted Candidate</div>
                      <div className="kv-value mono" style={{ color: '#f0be6a' }}>
                        {CASE_INFO.candidateUrl}
                      </div>
                    </div>
                    <div className="kv-item">
                      <div className="kv-label">Official Synthetic Domain</div>
                      <div className="kv-value mono" style={{ color: '#69cf9f' }}>
                        {CASE_INFO.legitimateDomain}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    While absent from the threat watchlist, the candidate URL does not match the
                    registered synthetic domain for {CASE_INFO.impersonatedEntity}. Ownership and
                    hosting operator remain unknown.
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openEvidenceModal('EVD-002')}
                    >
                      <Eye size={12} />
                      Inspect EVD-002
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openReferenceModal('REF-ENT-SET-03')}
                    >
                      View REF-ENT-SET-03
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="panel-header">
                  <h3 className="panel-title">Operation Record</h3>
                  <span className="badge badge-unresolved">Lead Unresolved</span>
                </div>
                <div className="panel-body-compact stack-sm" style={{ fontSize: 12 }}>
                  <div className="row-between">
                    <span className="muted">Status</span>
                    <span style={{ color: 'var(--text-primary)' }}>
                      Completed — No Exact Match
                    </span>
                  </div>
                  <div className="row-between">
                    <span className="muted">Key Finding</span>
                    <span className="mono">FND-004 (Unresolved) / FND-001 (Mismatch)</span>
                  </div>
                  <div className="row-between">
                    <span className="muted">Recommended Next Phase</span>
                    <span style={{ color: 'var(--accent)' }}>Adaptive Reassessment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="callout">
            <AlertTriangle size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12 }}>
              <strong>Indicator Note:</strong> Even a positive URL match would remain an
              investigative lead, not proof of operator identity. Here, the inconclusive URL check
              prompts CyberLens AI to re-evaluate the remaining submitted record (EVD-003). Direct access to <span className="mono">{CASE_INFO.candidateUrl}</span> previously encountered a challenge gate (CAPTCHA / Cloudflare-style interstitial) — recorded as restricted and <strong>never bypassed</strong>.
            </div>
          </div>

          <ActionBar
            backLabel="Adaptive Planning"
            onBack={() => navigate('planning')}
            summaryText="URL correlation completed without a watchlist match. Proceed to evaluate result and pivot strategy."
            primaryLabel="Continue to Adaptive Reassessment"
            onPrimary={() => navigate('reassessment_alt')}
          />
        </>
      )}
    </div>
  );
}
