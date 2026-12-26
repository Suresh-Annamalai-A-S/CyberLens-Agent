import { AlertTriangle, CopyCheck, Eye } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { CASE_INFO } from '../data/caseData';
import { DUPLICATE_CANDIDATES } from '../data/cyberlensData';
import { useInvestigation } from '../state/InvestigationContext';
import type { DuplicateReviewStatus } from '../types/investigation';

const DUP_META: Record<DuplicateReviewStatus, { label: string; cls: string }> = {
  pending_review: { label: 'Pending Review', cls: 'badge-hypothesis' },
  related_lead: { label: 'Related Lead (Not Merged)', cls: 'badge-correlation' },
  keep_separate: { label: 'Kept Separate', cls: 'badge-source' },
  needs_more_info: { label: 'Needs More Info', cls: 'badge-unresolved' },
};

export function DuplicateDetectionScreen() {
  const { state, navigate, updateDuplicateReview, openReferenceModal } = useInvestigation();

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            DI-02 · Digital Intelligence Analysis · Human-Verified Comparison
          </div>
          <h1 className="screen-title">Automatic Duplicate Complaint Detection</h1>
          <p className="screen-subtitle">
            Compares incoming complaint <span className="mono">{CASE_INFO.reference}</span>{' '}
            against authorised previously recorded synthetic complaints across URLs, phones, UPI,
            emails, and transaction references. Never auto-merges cases.
          </p>
        </div>
        <span className="badge badge-hypothesis">
          <CopyCheck size={12} /> 3 Prior Records Compared
        </span>
      </div>

      <div className="callout callout-amber">
        <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12 }}>
          <strong>Human Verification Required:</strong> CyberLens AI never automatically merges
          complaints or declares two incidents share the same perpetrator. Every disposition below
          is recorded by the authorised officer in the Audit Log.
        </div>
      </div>

      <div className="stack-md">
        {DUPLICATE_CANDIDATES.map((cand) => {
          const stKey = state.duplicateReviews[cand.id] || cand.defaultStatus;
          const st = DUP_META[stKey];
          const hasExact = cand.matchingFields.some((f) => f.matchType === 'Exact Match');

          return (
            <div key={cand.id} className={`panel ${hasExact ? 'panel-amber' : ''}`}>
              <div className="panel-header">
                <div className="row-wrap" style={{ gap: 8 }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {cand.referenceId}
                  </span>
                  <span className="mono muted" style={{ fontSize: 11 }}>
                    ({cand.date})
                  </span>
                  <span className={`badge ${st.cls}`}>{st.label}</span>
                </div>
                {cand.sourceRef.includes('REF-FIN-SET-02') && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => openReferenceModal('REF-FIN-SET-02')}
                  >
                    <Eye size={12} /> Inspect Source Ref
                  </button>
                )}
              </div>
              <div className="panel-body stack-md">
                <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>{cand.summary}</div>

                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Comparison Field</th>
                        <th>Value / Comparison</th>
                        <th>Match Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cand.matchingFields.map((mf) => (
                        <tr
                          key={mf.field}
                          className={mf.matchType === 'Exact Match' ? 'highlight-amber' : ''}
                        >
                          <td style={{ color: 'var(--text-primary)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                            {mf.field}
                          </td>
                          <td className="mono" style={{ fontSize: 12 }}>{mf.value}</td>
                          <td>
                            <span
                              className={`badge ${
                                mf.matchType === 'Exact Match'
                                  ? 'badge-correlation'
                                  : mf.matchType === 'Thematic Only'
                                    ? 'badge-hypothesis'
                                    : 'badge-source'
                              }`}
                              style={{ fontSize: 9.5 }}
                            >
                              {mf.matchType}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid-2" style={{ gap: 12 }}>
                  <div
                    style={{
                      padding: '10px 12px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 12,
                    }}
                  >
                    <div className="mono muted" style={{ fontSize: 10, marginBottom: 4 }}>
                      RELATIONSHIP EXPLANATION
                    </div>
                    <div style={{ color: 'var(--text-secondary)' }}>{cand.similarityNote}</div>
                  </div>
                  <div
                    style={{
                      padding: '10px 12px',
                      background: 'rgba(212, 155, 62, 0.06)',
                      border: '1px solid var(--status-amber-border)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 12,
                    }}
                  >
                    <div className="mono" style={{ fontSize: 10, color: '#f0be6a', marginBottom: 4 }}>
                      CONTRADICTORY / MISSING INFORMATION
                    </div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      {cand.contradictionsOrMissing}
                    </div>
                  </div>
                </div>

                <div className="row-between" style={{ paddingTop: 4, borderTop: '1px solid var(--border-subtle)' }}>
                  <span className="mono muted" style={{ fontSize: 11 }}>
                    Source: {cand.sourceRef}
                  </span>
                  <div className="row-wrap" style={{ gap: 6 }}>
                    {(
                      [
                        ['related_lead', 'Flag as Related Lead'],
                        ['keep_separate', 'Keep Separate'],
                        ['needs_more_info', 'Needs More Info'],
                      ] as [DuplicateReviewStatus, string][]
                    ).map(([statusKey, label]) => (
                      <button
                        key={statusKey}
                        type="button"
                        className={`btn btn-sm ${stKey === statusKey ? 'btn-primary' : ''}`}
                        onClick={() => updateDuplicateReview(cand.id, cand.referenceId, statusKey)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ActionBar
        backLabel="Scam Network Map"
        onBack={() => navigate('scam_network')}
        summaryText="Proceed through correlation review into the adaptive investigation of TNCCW-DEMO-001."
        primaryLabel="Open Correlation & Lead Review"
        onPrimary={() => navigate('correlation_review')}
      />
    </div>
  );
}
