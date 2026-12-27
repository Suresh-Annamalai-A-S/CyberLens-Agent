import { useState } from 'react';
import {
  AlertTriangle,
  Eye,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Play,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ProcessingView } from '../components/ProcessingView';
import { CASE_INFO, COMPLAINT_SEGMENTS, EVIDENCE_RECORDS } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function IntakeScreen() {
  const { state, navigate, markIntakeProcessed, openEvidenceModal } = useInvestigation();
  const [processing, setProcessing] = useState(false);

  const handleStartProcessing = () => {
    setProcessing(true);
  };

  const handleProcessingDone = () => {
    markIntakeProcessed();
    setProcessing(false);
    navigate('extraction');
  };

  const getIcon = (type: string) => {
    if (type === 'Screenshot') return ImageIcon;
    if (type === 'Transaction Ledger') return FileSpreadsheet;
    return FileText;
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">Screen 02 · Stage: Understand · Case Registration</div>
          <h1 className="screen-title">Case Intake</h1>
          <p className="screen-subtitle">
            Initial case metadata, complaint submission, and synthetic source records provided by
            the Investigating Officer prior to structured indicator extraction.
          </p>
        </div>
        <span className="badge badge-source">3 Source Records Registered</span>
      </div>

      {processing ? (
        <ProcessingView
          operationCode="OP-EXT-001"
          title="Processing Submitted Records for Structured Extraction"
          steps={[
            'Registering synthetic evidence identifiers EVD-001, EVD-002, EVD-003…',
            'Segmenting complaint narrative text in EVD-001 (§1–§5)…',
            'Parsing structured CSV ledger fields from EVD-003 (TXN-DEMO-88412)…',
            'Mapping candidate indicators back to exact source anchors…',
          ]}
          onComplete={handleProcessingDone}
        />
      ) : (
        <>
          <div className="grid-asymmetric-left">
            <div className="stack-md">
              <div className="panel">
                <div className="panel-header">
                  <h2 className="panel-title">Case Metadata & Incident Summary</h2>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
                    {CASE_INFO.reference}
                  </span>
                </div>
                <div className="panel-body stack-md">
                  <div className="kv-grid">
                    <div className="kv-item">
                      <div className="kv-label">Incident Classification</div>
                      <div className="kv-value">{CASE_INFO.classification}</div>
                    </div>
                    <div className="kv-item">
                      <div className="kv-label">Complainant (Fictional)</div>
                      <div className="kv-value">{CASE_INFO.complainantName}</div>
                    </div>
                    <div className="kv-item">
                      <div className="kv-label">Contact Reference</div>
                      <div className="kv-value mono muted">{CASE_INFO.complainantContact}</div>
                    </div>
                    <div className="kv-item">
                      <div className="kv-label">Reported Incident Date</div>
                      <div className="kv-value mono">{CASE_INFO.incidentDate}</div>
                    </div>
                    <div className="kv-item">
                      <div className="kv-label">Reported Transfer</div>
                      <div className="kv-value mono" style={{ color: '#f0be6a', fontWeight: 600 }}>
                        {CASE_INFO.reportedAmount} ({CASE_INFO.transactionRef})
                      </div>
                    </div>
                    <div className="kv-item">
                      <div className="kv-label">Intake Recorded</div>
                      <div className="kv-value mono">{CASE_INFO.receivedAt}</div>
                    </div>
                  </div>
                  <div>
                    <div className="kv-label" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>
                      Initial Officer Observations
                    </div>
                    <div
                      style={{
                        padding: '10px 12px',
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 12.5,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {CASE_INFO.officerObservations}
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="panel-header">
                  <h2 className="panel-title">Complaint Narrative Excerpt (EVD-001)</h2>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => openEvidenceModal('EVD-001')}
                  >
                    <Eye size={12} />
                    Open Full Record
                  </button>
                </div>
                <div className="panel-body stack-sm">
                  {COMPLAINT_SEGMENTS.map((seg) => (
                    <div key={seg.id} style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      <span
                        className="mono"
                        style={{ fontSize: 10.5, color: 'var(--accent)', marginRight: 8 }}
                      >
                        [{seg.paragraphLabel}]
                      </span>
                      {seg.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="stack-md">
              <div className="panel panel-accent">
                <div className="panel-header">
                  <h2 className="panel-title">Submitted Evidence Records</h2>
                  <span className="badge badge-source">Intake Complete</span>
                </div>
                <div className="panel-body stack-sm">
                  {EVIDENCE_RECORDS.map((ev) => {
                    const Icon = getIcon(ev.type);
                    return (
                      <div
                        key={ev.id}
                        style={{
                          padding: '12px',
                          background: 'var(--bg-panel-subtle)',
                          border: '1px solid var(--border-default)',
                          borderRadius: 'var(--radius-sm)',
                        }}
                      >
                        <div className="row-between" style={{ marginBottom: 6 }}>
                          <div className="row" style={{ gap: 8 }}>
                            <Icon size={15} color="var(--accent)" />
                            <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                              {ev.id}
                            </span>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                              {ev.title}
                            </span>
                          </div>
                          <span className="muted mono" style={{ fontSize: 10.5 }}>
                            {ev.type}
                          </span>
                        </div>
                        <div className="mono muted" style={{ fontSize: 11, marginBottom: 6 }}>
                          {ev.filename} · {ev.sizeLabel}
                        </div>
                        <p style={{ margin: '0 0 8px', fontSize: 12, color: 'var(--text-secondary)' }}>
                          {ev.summary}
                        </p>
                        <div className="row-between">
                          <span className="mono muted" style={{ fontSize: 10.5 }}>
                            Hash (Sim): {ev.illustrativeHash.slice(0, 22)}…
                          </span>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => openEvidenceModal(ev.id)}
                          >
                            <Eye size={12} />
                            Inspect Record
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="callout callout-green">
                <div style={{ fontSize: 12 }}>
                  <strong>Stage 1 Mandatory Info Check:</strong> Case Ref, Incident Classification,
                  Complainant Account (<span className="mono">EVD-001</span>), Screenshot (
                  <span className="mono">EVD-002</span>), and Transaction Extract (
                  <span className="mono">EVD-003</span>) are present. Ready for Stage 2 extraction
                  &amp; duplicate detection.
                </div>
              </div>

              <div className="callout callout-amber">
                <AlertTriangle
                  size={15}
                  color="var(--status-amber)"
                  style={{ flexShrink: 0, marginTop: 2 }}
                />
                <div style={{ fontSize: 12 }}>
                  <strong>Boundary Note:</strong> All three submitted records are fictional
                  synthetic placeholders. Opening or inspecting them triggers no file uploads,
                  external network requests, or live forensic hashing.
                </div>
              </div>
            </div>
          </div>

          <ActionBar
            backLabel="Operations Desk"
            onBack={() => navigate('ops_desk')}
            summaryText={
              state.intakeProcessed
                ? 'Initial records processed. You may revisit or continue to Information Extraction.'
                : 'Inspect each synthetic record, then initiate structured document processing.'
            }
            secondaryAction={
              state.intakeProcessed
                ? {
                    label: 'View Extraction Results',
                    onClick: () => navigate('extraction'),
                  }
                : undefined
            }
            primaryLabel={
              state.intakeProcessed ? 'Re-run Processing (Sim)' : 'Begin Document Processing'
            }
            onPrimary={handleStartProcessing}
          />
          <div style={{ display: 'none' }}>
            <Play size={12} />
          </div>
        </>
      )}
    </div>
  );
}
