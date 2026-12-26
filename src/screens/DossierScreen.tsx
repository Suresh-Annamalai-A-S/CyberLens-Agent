import { useState } from 'react';
import {
  AlertTriangle,
  Download,
  Eye,
  FileText,
  Printer,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { APP_CONFIG } from '../data/config';
import {
  CASE_INFO,
  EVIDENCE_RECORDS,
  FINDINGS_DATA,
  FURTHER_RECOMMENDATIONS,
  INITIAL_ASSESSMENT,
  TIMELINE_EVENTS,
} from '../data/caseData';
import {
  DUPLICATE_CANDIDATES,
  WEBSITE_RISK_ASSESSMENTS,
} from '../data/cyberlensData';
import { CORRELATION_LEADS, INDICATOR_REGISTER } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';
import { exportDraftDossier } from '../utils/exportDossier';

export function DossierScreen() {
  const { state, navigate, openEvidenceModal, openReferenceModal } = useInvestigation();
  const [takedownDraft, setTakedownDraft] = useState(
    `DRAFT ONLY — NOT SUBMITTED\nSubject: Proposed review request for suspected impersonation domain ${CASE_INFO.candidateUrl}\nCase Reference: ${CASE_INFO.reference}\nObserved Basis: Domain mismatch vs official baseline ${CASE_INFO.legitimateDomain} (EVD-002, REF-ENT-SET-03); approved advisory INT-2026-101.\nAccess Restriction: Challenge interstitial (CAPTCHA/Cloudflare-style) recorded — not bypassed.\nRequired Action: Authorised officer review and lawful statutory process prior to any external submission.`
  );

  const reviewBadge = (findingId: string) => {
    const rev = state.findingReviews[findingId]?.status || 'pending_review';
    if (rev === 'accepted')
      return <span className="badge badge-reviewed">Accepted (IO Review)</span>;
    if (rev === 'needs_verification')
      return <span className="badge badge-correlation">Further Verification</span>;
    if (rev === 'rejected')
      return <span className="badge badge-unresolved">Rejected by IO</span>;
    return <span className="badge badge-source">Pending IO Review</span>;
  };

  const timelineRows = TIMELINE_EVENTS.filter(
    (ev) => state.txnExecuted || ev.id !== 'TL-1'
  );

  return (
    <div className="stack-lg">
      <div className="screen-header no-print">
        <div>
          <div className="screen-kicker">
            EI-03 · Evidence Intelligence &amp; Legal Dossier Engine (12 Sections)
          </div>
          <h1 className="screen-title">Evidence-Linked Investigation Dossier</h1>
          <p className="screen-subtitle">
            Structured officer-review dossier linking Cyber Patrolling indicators, adaptive
            analysis results, and original evidence records. Not automatically court-ready,
            legally admissible, or sufficient to establish guilt.
          </p>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-sm" onClick={() => window.print()}>
            <Printer size={13} />
            Print Dossier
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => exportDraftDossier(state)}
          >
            <Download size={13} />
            Export Draft (.txt)
          </button>
        </div>
      </div>

      <article className="dossier-sheet">
        <div className="dossier-banner">
          <span>{APP_CONFIG.dossierDisclaimer}</span>
          <span>
            {CASE_INFO.reference} · {APP_CONFIG.version}
          </span>
        </div>

        <div className="dossier-section">
          <div className="row-between" style={{ alignItems: 'flex-start', gap: 16 }}>
            <div>
              <div className="mono muted" style={{ fontSize: 10.5, letterSpacing: '0.08em' }}>
                {APP_CONFIG.projectName} · {APP_CONFIG.themeLabel}
              </div>
              <h2 style={{ margin: '4px 0 4px', fontSize: 19, color: 'var(--text-primary)' }}>
                Draft Investigation Dossier — {CASE_INFO.title}
              </h2>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Prepared for authorised review by {APP_CONFIG.officerRole} (
                <span className="mono">{state.authenticatedOfficerId || APP_CONFIG.officerBadgeId}</span>
                ). Not a court order, charge sheet, or statutory certificate.
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
                {CASE_INFO.reference}
              </div>
              <div className="mono muted" style={{ fontSize: 11 }}>
                Generated: {CASE_INFO.dossierDate}
              </div>
            </div>
          </div>
        </div>

        {/* 1. Investigation Summary */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">
            <FileText size={14} /> 1. Investigation Summary
          </h3>
          <div className="kv-grid" style={{ marginBottom: 12 }}>
            <div className="kv-item">
              <div className="kv-label">Case Reference</div>
              <div className="kv-value mono">{CASE_INFO.reference}</div>
            </div>
            <div className="kv-item">
              <div className="kv-label">Classification</div>
              <div className="kv-value">{CASE_INFO.classification}</div>
            </div>
            <div className="kv-item">
              <div className="kv-label">Complainant (Fictional)</div>
              <div className="kv-value">{CASE_INFO.complainantName}</div>
            </div>
            <div className="kv-item">
              <div className="kv-label">Adaptive Path Executed</div>
              <div className="kv-value">
                {state.urlStrategyOutcome === 'rejected_by_officer'
                  ? 'OP-URL-001 Rejected by IO → Pivoted to OP-TXN-001'
                  : state.urlExecuted
                    ? 'OP-URL-001 (0 Match) → Reassessed → OP-TXN-001'
                    : 'Pending full adaptive execution'}
              </div>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            {CASE_INFO.summary} Objective: integrate approved cyber patrolling records with
            submitted evidence, execute bounded correlations with officer approval, preserve full
            provenance, and document limitations for lawful follow-up.
          </p>
        </section>

        {/* 2. Incident Chronology */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">2. Incident Chronology</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Event</th>
                  <th>Description</th>
                  <th>Source Ref</th>
                </tr>
              </thead>
              <tbody>
                {timelineRows.map((ev) => (
                  <tr key={ev.id}>
                    <td className="mono" style={{ whiteSpace: 'nowrap' }}>{ev.timestamp}</td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{ev.title}</td>
                    <td>{ev.description}</td>
                    <td className="mono" style={{ fontSize: 11.5 }}>{ev.sourceRef}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Primary Evidence Register */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">3. Primary Evidence Register (Synthetic)</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Filename / Record</th>
                  <th>Description</th>
                  <th>Received</th>
                  <th>Findings</th>
                  <th className="no-print">Inspect</th>
                </tr>
              </thead>
              <tbody>
                {EVIDENCE_RECORDS.map((ev) => (
                  <tr key={ev.id}>
                    <td className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                      {ev.id}
                    </td>
                    <td>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{ev.title}</div>
                      <div className="mono muted" style={{ fontSize: 11 }}>{ev.filename}</div>
                    </td>
                    <td>{ev.summary}</td>
                    <td className="mono" style={{ fontSize: 11.5 }}>{ev.receivedAt}</td>
                    <td className="mono">{ev.relevantFindingIds.join(', ')}</td>
                    <td className="no-print">
                      <button type="button" className="btn btn-sm" onClick={() => openEvidenceModal(ev.id)}>
                        <Eye size={12} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Digital Indicator Register */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">4. Digital Indicator Register</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Value</th>
                  <th>Source Records</th>
                  <th>Validation Status</th>
                </tr>
              </thead>
              <tbody>
                {INDICATOR_REGISTER.filter((i) => i.linkedCaseId === CASE_INFO.reference).map((ind) => (
                  <tr key={ind.id}>
                    <td className="mono" style={{ color: 'var(--accent)' }}>{ind.id}</td>
                    <td><span className="badge badge-source">{ind.type}</span></td>
                    <td className="mono" style={{ color: 'var(--text-primary)' }}>{ind.value}</td>
                    <td className="mono" style={{ fontSize: 11 }}>{ind.sourceRecord}</td>
                    <td>{ind.validationStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Evidence-Linked Findings (CER) */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">
            5. Evidence-Linked Findings (Claim → Evidence → Reasoning → Limitations)
          </h3>
          <div className="stack-md">
            {FINDINGS_DATA.map((f) => {
              const officerNote = state.findingReviews[f.id]?.note;
              return (
                <div key={f.id} className="cer-card">
                  <div className="cer-head">
                    <div className="row-wrap" style={{ gap: 8 }}>
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                        {f.id}
                      </span>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{f.title}</span>
                    </div>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      <ReliabilityBadge category={f.category} short />
                      {reviewBadge(f.id)}
                    </div>
                  </div>
                  <div className="cer-grid">
                    <div>
                      <div className="cer-block-label">Claim</div>
                      <p className="cer-block-text" style={{ color: 'var(--text-primary)' }}>{f.claim}</p>
                    </div>
                    <div>
                      <div className="cer-block-label">Evidence &amp; Source Locations</div>
                      <p className="cer-block-text">
                        <span className="mono" style={{ color: 'var(--accent)' }}>
                          {[...f.evidenceIds, ...f.referenceIds].join(', ')}
                        </span>{' '}
                        · Op: <span className="mono">{f.operationCode}</span>
                        <br />
                        {f.sourceLocations.join('; ')}
                      </p>
                    </div>
                    <div>
                      <div className="cer-block-label">Reasoning</div>
                      <p className="cer-block-text">{f.reasoning}</p>
                    </div>
                    <div>
                      <div className="cer-block-label">Limitations &amp; Alternative Explanations</div>
                      <p className="cer-block-text" style={{ color: '#e6c280' }}>
                        {f.limitations}
                        <br />
                        <strong>Alternative:</strong> {f.alternativeExplanations}
                      </p>
                    </div>
                  </div>
                  {officerNote && (
                    <div
                      style={{
                        padding: '8px 14px',
                        borderTop: '1px solid var(--border-subtle)',
                        background: 'var(--accent-soft)',
                        fontSize: 12,
                      }}
                    >
                      <strong style={{ color: 'var(--accent)' }}>Officer Review Note:</strong>{' '}
                      {officerNote}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Evidence Relationship Summary */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">6. Evidence Relationship Summary</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Lead ID</th>
                  <th>Relationship</th>
                  <th>Matched Indicator</th>
                  <th>Verification Status</th>
                </tr>
              </thead>
              <tbody>
                {CORRELATION_LEADS.map((lead) => (
                  <tr key={lead.id}>
                    <td className="mono" style={{ color: 'var(--accent)' }}>{lead.id}</td>
                    <td>{lead.title}</td>
                    <td className="mono">{lead.matchedIndicator}</td>
                    <td>{lead.verificationStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Analytical Methods & Validation Status */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">7. Analytical Methods &amp; Validation Status</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Method (Simulated)</th>
                  <th>Validation Status</th>
                  <th>Dataset / Source</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono">OP-EXT-001</td>
                  <td>Structured narrative &amp; CSV field parsing</td>
                  <td>Cross-field consistent within submitted files</td>
                  <td className="mono">EVD-001, EVD-003</td>
                </tr>
                <tr>
                  <td className="mono">OP-URL-001</td>
                  <td>Exact-string watchlist lookup &amp; domain baseline check</td>
                  <td>{state.urlStrategyOutcome === 'rejected_by_officer' ? 'Rejected by IO' : '0 watchlist match; mismatch confirmed'}</td>
                  <td className="mono">REF-URL-SET-01, REF-ENT-SET-03</td>
                </tr>
                <tr>
                  <td className="mono">OP-TXN-001</td>
                  <td>Exact account-reference match &amp; temporal alignment</td>
                  <td>Potential lead (not proof of ownership or guilt)</td>
                  <td className="mono">EVD-003, REF-FIN-SET-02</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. Contradictions & Limitations */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">8. Contradictions, Non-Corroboration &amp; Limitations</h3>
          <div className="callout callout-amber" style={{ marginBottom: 10, fontSize: 12 }}>
            <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Independent Corroboration Rule:</strong> Multiple copies or restatements from
              the same complainant submission (e.g. EVD-001 reciting details from EVD-003) reflect
              internal consistency only — they are <strong>not</strong> independent corroboration.
            </span>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            {INITIAL_ASSESSMENT.unresolved.map((u) => (
              <li key={u.id} style={{ marginBottom: 6 }}>
                <strong className="mono" style={{ color: 'var(--status-amber)' }}>{u.id}:</strong>{' '}
                {u.text} <span className="muted">({u.sourceRef})</span>
              </li>
            ))}
            <li>
              <strong className="mono" style={{ color: 'var(--status-amber)' }}>GAP-4:</strong>{' '}
              No direct technical link connects <span className="mono">{CASE_INFO.candidateUrl}</span>{' '}
              operator infrastructure to <span className="mono">{CASE_INFO.beneficiaryAccount}</span>.
            </li>
          </ul>
        </section>

        {/* 9. Electronic Evidence Integrity Records */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">
            <ShieldCheck size={14} /> 9. Electronic Evidence Integrity Records (Simulated)
          </h3>
          <p style={{ margin: '0 0 10px', fontSize: 12, color: 'var(--text-secondary)' }}>
            A hash demonstrates file consistency against a previously recorded value — it does{' '}
            <strong>not</strong> establish the truth or authenticity of the original information.
            Values below are illustrative placeholders only.
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Filename</th>
                  <th>Illustrative Hash (Simulated)</th>
                  <th>Source</th>
                  <th>Handling Events</th>
                </tr>
              </thead>
              <tbody>
                {EVIDENCE_RECORDS.map((ev) => (
                  <tr key={ev.id}>
                    <td className="mono" style={{ color: 'var(--accent)' }}>{ev.id}</td>
                    <td className="mono">{ev.filename}</td>
                    <td className="mono" style={{ fontSize: 11 }}>{ev.illustrativeHash}</td>
                    <td>{ev.source}</td>
                    <td className="mono">{ev.accessHistory.length} logged</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 10. Relevant Legal Reference Mapping */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">
            <Scale size={14} /> 10. Relevant Legal Reference Mapping
          </h3>
          <div className="grid-3" style={{ fontSize: 12 }}>
            <div className="adaptive-node">
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 4 }}>
                BNSS 2023 · SECTION 193
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                Supports officer preparation of police report details. Does <strong>not</strong>{' '}
                file, sign, or submit a charge sheet or court filing.
              </div>
            </div>
            <div className="adaptive-node">
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 4 }}>
                BSA 2023 · SECTIONS 61–63
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                Flags electronic-record provenance and custodian certificate requirements (Sec. 63(4)).
                Never fabricates or signs statutory certificates.
              </div>
            </div>
            <div className="adaptive-node">
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 4 }}>
                AUTHORITY &amp; TAKEDOWN
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                No website blocking, guilt determination, or arrest decision is executed. Blocking
                requires lawful orders (e.g. Sec. 69A IT Act process where applicable).
              </div>
            </div>
          </div>
        </section>

        {/* 11. Further Investigation Requirements */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">11. Further Investigation Requirements</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Priority</th>
                  <th>Requirement</th>
                  <th>Rationale</th>
                  <th>Legal / Scope Boundary</th>
                </tr>
              </thead>
              <tbody>
                {FURTHER_RECOMMENDATIONS.map((rec) => (
                  <tr key={rec.id}>
                    <td>
                      <span
                        className={`badge ${
                          rec.priority === 'High'
                            ? 'badge-correlation'
                            : rec.priority === 'Medium'
                              ? 'badge-hypothesis'
                              : 'badge-source'
                        }`}
                      >
                        {rec.priority}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{rec.title}</td>
                    <td>{rec.rationale}</td>
                    <td style={{ fontSize: 11.5 }}>{rec.legalBoundary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 12. Supporting Evidence References */}
        <section className="dossier-section">
          <h3 className="dossier-section-title">12. Supporting Evidence &amp; Reference Index</h3>
          <div className="grid-2" style={{ marginBottom: 14, gap: 12 }}>
            <div className="adaptive-node">
              <div className="mono" style={{ fontSize: 10, color: '#f0be6a', marginBottom: 4 }}>
                WEBSITE RISK ASSESSMENT &amp; ACCESS RESTRICTIONS
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>{WEBSITE_RISK_ASSESSMENTS[0].domain}</strong>:{' '}
                {WEBSITE_RISK_ASSESSMENTS[0].computedScore}/{WEBSITE_RISK_ASSESSMENTS[0].availableMaxScore} evaluable pts ({WEBSITE_RISK_ASSESSMENTS[0].priorityTier}).{' '}
                Access status: <em>{WEBSITE_RISK_ASSESSMENTS[0].accessRestriction.status}</em>. Risk score prioritises review only — not proof of crime.
              </div>
            </div>
            <div className="adaptive-node">
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 4 }}>
                DUPLICATE COMPLAINT DETECTION (OFFICER DISPOSITION)
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {DUPLICATE_CANDIDATES.map((d) => (
                  <div key={d.id}>
                    <span className="mono" style={{ color: 'var(--text-primary)' }}>{d.referenceId}</span>:{' '}
                    {(state.duplicateReviews[d.id] || d.defaultStatus).replace(/_/g, ' ')}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label htmlFor="takedown-draft" className="field-label">
              Editable Proposed Takedown Documentation Note (Draft Only — Not Submitted Automatically)
            </label>
            <textarea
              id="takedown-draft"
              rows={7}
              className="textarea mono"
              style={{ fontSize: 11.5 }}
              value={takedownDraft}
              onChange={(e) => setTakedownDraft(e.target.value)}
            />
          </div>

          <div className="row-wrap" style={{ gap: 8 }}>
            {EVIDENCE_RECORDS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                className="btn btn-sm"
                onClick={() => openEvidenceModal(ev.id)}
              >
                <Eye size={12} /> {ev.id} ({ev.title})
              </button>
            ))}
            {(['REF-URL-SET-01', 'REF-FIN-SET-02', 'REF-ENT-SET-03'] as const).map((refId) => (
              <button
                key={refId}
                type="button"
                className="btn btn-sm"
                onClick={() => openReferenceModal(refId)}
              >
                {refId}
              </button>
            ))}
          </div>
        </section>

        <div className="dossier-banner" style={{ borderTop: '1px solid var(--status-amber-border)', borderBottom: 'none' }}>
          <span>{APP_CONFIG.dossierDisclaimer}</span>
          <span>{APP_CONFIG.closingPrinciple}</span>
        </div>
      </article>

      <ActionBar
        backLabel="Relationship Analysis"
        onBack={() => navigate('relationships')}
        summaryText="Review individual findings and record officer disposition on the final screen."
        primaryLabel="Proceed to Officer Review"
        onPrimary={() => navigate('officer_review')}
      />
    </div>
  );
}
