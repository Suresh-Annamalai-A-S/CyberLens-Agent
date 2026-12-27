import { useState } from 'react';
import { CheckCircle2, CopyCheck, Eye, FileSearch, Link2 } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge, ReliabilityLegend } from '../components/ReliabilityBadge';
import { COMPLAINT_SEGMENTS, EXTRACTED_INDICATORS } from '../data/caseData';
import { DUPLICATE_CANDIDATES } from '../data/cyberlensData';
import { useInvestigation } from '../state/InvestigationContext';

export function ExtractionScreen() {
  const { state, navigate, confirmExtraction, openEvidenceModal } = useInvestigation();
  const [selectedId, setSelectedId] = useState<string>(EXTRACTED_INDICATORS[0].id);

  const selected =
    EXTRACTED_INDICATORS.find((i) => i.id === selectedId) || EXTRACTED_INDICATORS[0];

  const handleConfirm = () => {
    confirmExtraction();
    navigate('assessment');
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 03 · Stage: Understand · OP-EXT-001 (Simulated Extraction)
          </div>
          <h1 className="screen-title">Information Extraction</h1>
          <p className="screen-subtitle">
            Unstructured complaint text from EVD-001 and structured fields from EVD-003 converted
            into traceable candidate indicators and cross-checked record entries. Click any item to
            inspect its source anchor.
          </p>
        </div>
        <div className="row">
          {state.extractionConfirmed ? (
            <span className="badge badge-validated">
              <CheckCircle2 size={12} /> Officer Confirmed
            </span>
          ) : (
            <span className="badge badge-candidate">Review Required</span>
          )}
        </div>
      </div>

      <div className="grid-asymmetric-right">
        {/* Left: Source Document */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <FileSearch size={14} color="var(--accent)" />
              A. Original Source Material (EVD-001)
            </h2>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => openEvidenceModal('EVD-001')}
            >
              <Eye size={12} />
              View Record
            </button>
          </div>
          <div className="panel-body stack-sm">
            {COMPLAINT_SEGMENTS.map((seg) => {
              const isLinked = selected.relatedSegmentId === seg.id;
              return (
                <div
                  key={seg.id}
                  className={`doc-segment ${isLinked ? 'active' : ''}`}
                  onClick={() => {
                    const match = EXTRACTED_INDICATORS.find(
                      (i) => i.relatedSegmentId === seg.id
                    );
                    if (match) setSelectedId(match.id);
                  }}
                >
                  <div className="row-between">
                    <div className="doc-anchor">{seg.paragraphLabel}</div>
                    {isLinked && (
                      <span className="badge badge-hypothesis" style={{ fontSize: 9.5 }}>
                        Source Anchor
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>{seg.text}</div>
                </div>
              );
            })}
            <div className="row-between" style={{ paddingTop: 6 }}>
              <span className="muted" style={{ fontSize: 11.5 }}>
                Structured ledger fields cross-referenced from EVD-003.
              </span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => openEvidenceModal('EVD-003')}
              >
                <Eye size={12} />
                Open EVD-003
              </button>
            </div>
          </div>
        </div>

        {/* Right: Extracted Structured Items */}
        <div className="stack-md">
          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">B. Extracted Structured Information</h2>
              <span className="mono muted" style={{ fontSize: 10.5 }}>
                {EXTRACTED_INDICATORS.length} ITEMS
              </span>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Extracted Value</th>
                    <th>Classification</th>
                    <th>Source Anchor</th>
                  </tr>
                </thead>
                <tbody>
                  {EXTRACTED_INDICATORS.map((ind) => (
                    <tr
                      key={ind.id}
                      className={`clickable ${ind.id === selected.id ? 'selected-row' : ''}`}
                      onClick={() => setSelectedId(ind.id)}
                    >
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                        {ind.label}
                      </td>
                      <td className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                        {ind.value}
                      </td>
                      <td>
                        <ReliabilityBadge category={ind.category} short />
                      </td>
                      <td className="mono" style={{ fontSize: 11 }}>
                        {ind.sourceEvidenceId}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel panel-accent">
            <div className="panel-header">
              <h3 className="panel-title">
                <Link2 size={14} color="var(--accent)" />
                Extraction Detail Inspector — {selected.id}
              </h3>
              <ReliabilityBadge category={selected.category} />
            </div>
            <div className="panel-body stack-sm">
              <div className="kv-grid">
                <div className="kv-item">
                  <div className="kv-label">Extracted Value</div>
                  <div className="kv-value mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    {selected.value}
                  </div>
                </div>
                <div className="kv-item">
                  <div className="kv-label">Field Type</div>
                  <div className="kv-value">{selected.fieldType}</div>
                </div>
                <div className="kv-item">
                  <div className="kv-label">Source Anchor</div>
                  <div className="kv-value mono" style={{ fontSize: 12 }}>
                    {selected.sourceAnchor}
                  </div>
                </div>
                <div className="kv-item">
                  <div className="kv-label">Extraction Method</div>
                  <div className="kv-value">{selected.extractionMethod}</div>
                </div>
              </div>
              <div
                style={{
                  padding: '9px 11px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                }}
              >
                {selected.note}
              </div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openEvidenceModal(selected.sourceEvidenceId)}
                >
                  <Eye size={12} />
                  Open {selected.sourceEvidenceId}
                </button>
                {selected.id === 'IND-URL' && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => openEvidenceModal('EVD-002')}
                  >
                    <Eye size={12} />
                    Inspect Screenshot EVD-002
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Stage 2 Capability: Automatic Duplicate Complaint Detection */}
      <div className="panel panel-amber">
        <div className="panel-header">
          <h3 className="panel-title">
            <CopyCheck size={14} color="#f0be6a" />
            Stage 2 Integrated Check — Automatic Duplicate Complaint Detection
          </h3>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => navigate('duplicate_detection')}
          >
            Open Full Comparison ({DUPLICATE_CANDIDATES.length})
          </button>
        </div>
        <div className="panel-body-compact row-between" style={{ gap: 12, fontSize: 12 }}>
          <div style={{ color: 'var(--text-secondary)' }}>
            Compared extracted indicators against <strong style={{ color: 'var(--text-primary)' }}>{DUPLICATE_CANDIDATES.length} prior synthetic complaints</strong>.{' '}
            <span className="mono" style={{ color: '#f0be6a' }}>PRIOR-SYN-089</span> shows an exact match on{' '}
            <span className="mono">ACC-DEMO-002</span> (status:{' '}
            <strong>{(state.duplicateReviews['DUP-001'] || 'related_lead').replace(/_/g, ' ')}</strong>
            ). Never auto-merged or treated as proof of same perpetrator.
          </div>
          <span className="badge badge-correlation">1 Exact Ref Lead</span>
        </div>
      </div>

      <ReliabilityLegend />

      <ActionBar
        backLabel="Case Intake"
        onBack={() => navigate('intake')}
        summaryText="Candidate indicators remain unverified leads until correlated and reviewed by the Investigating Officer."
        primaryLabel={
          state.extractionConfirmed
            ? 'Continue to Case Assessment'
            : 'Confirm Extraction & Continue'
        }
        onPrimary={handleConfirm}
      />
    </div>
  );
}
