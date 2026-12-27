import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  HelpCircle,
  PauseCircle,
  Radar,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { INITIAL_ASSESSMENT, TIMELINE_EVENTS } from '../data/caseData';
import { INTEL_RECORDS } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';

export function AssessmentScreen() {
  const {
    state,
    navigate,
    openEvidenceModal,
    openReferenceModal,
    setInfoGapFlagged,
    submitAdditionalOfficerInfo,
    toggleAssessmentPaused,
  } = useInvestigation();
  const [officerInfoDraft, setOfficerInfoDraft] = useState(state.additionalOfficerInfo || '');
  const [selectedInfo, setSelectedInfo] = useState<{
    id: string;
    text: string;
    sourceRef: string;
    category: 'source_information' | 'deterministically_validated' | 'analytical_hypothesis' | 'candidate_indicator' | 'unresolved_information';
  } | null>(INITIAL_ASSESSMENT.established[0]);

  // Only show TL-1 (09 May prior reference) once Transaction Correlation has run
  const visibleTimeline = TIMELINE_EVENTS.filter(
    (ev) => state.txnExecuted || ev.id !== 'TL-1'
  );

  const openRef = (sourceRef: string) => {
    if (sourceRef.includes('EVD-003')) openEvidenceModal('EVD-003');
    else if (sourceRef.includes('EVD-002')) openEvidenceModal('EVD-002');
    else if (sourceRef.includes('EVD-001')) openEvidenceModal('EVD-001');
    else if (sourceRef.includes('REF-ENT-SET-03')) openReferenceModal('REF-ENT-SET-03');
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">Screen 04 · Stage: Evaluate · Pre-Analysis State</div>
          <h1 className="screen-title">Case Understanding & Assessment</h1>
          <p className="screen-subtitle">
            Before selecting any analytical operation, the system separates directly established
            record facts from candidate hypotheses and open investigative questions.
          </p>
        </div>
        <span className="badge badge-hypothesis">Pre-Analysis Evaluation</span>
      </div>

      {/* Three structured assessment columns */}
      <div className="grid-3">
        {/* A: Established */}
        <div className="panel panel-green">
          <div className="panel-header">
            <h2 className="panel-title">
              <CheckCircle2 size={14} color="var(--status-green)" />
              A. Established from Records
            </h2>
          </div>
          <div className="panel-body-compact stack-sm">
            {INITIAL_ASSESSMENT.established.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInfo(item)}
                style={{
                  textAlign: 'left',
                  padding: '10px 11px',
                  background:
                    selectedInfo?.id === item.id
                      ? 'var(--status-green-soft)'
                      : 'var(--bg-panel-subtle)',
                  border: `1px solid ${
                    selectedInfo?.id === item.id
                      ? 'var(--status-green-border)'
                      : 'var(--border-subtle)'
                  }`,
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                }}
              >
                <div className="row-between" style={{ marginBottom: 4 }}>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--status-green)' }}>
                    {item.id}
                  </span>
                  <ReliabilityBadge category={item.category} short />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-primary)' }}>{item.text}</div>
                <div className="mono muted" style={{ fontSize: 10.5, marginTop: 5 }}>
                  Source: {item.sourceRef}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* B: Hypotheses & Candidate Indicators */}
        <div className="panel panel-accent">
          <div className="panel-header">
            <h2 className="panel-title">
              <AlertCircle size={14} color="var(--accent)" />
              B. Hypotheses & Candidates
            </h2>
          </div>
          <div className="panel-body-compact stack-sm">
            {INITIAL_ASSESSMENT.hypotheses.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInfo(item)}
                style={{
                  textAlign: 'left',
                  padding: '10px 11px',
                  background:
                    selectedInfo?.id === item.id ? 'var(--accent-soft)' : 'var(--bg-panel-subtle)',
                  border: `1px solid ${
                    selectedInfo?.id === item.id ? 'var(--accent-border)' : 'var(--border-subtle)'
                  }`,
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                }}
              >
                <div className="row-between" style={{ marginBottom: 4 }}>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--accent)' }}>
                    {item.id}
                  </span>
                  <ReliabilityBadge category={item.category} short />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-primary)' }}>{item.text}</div>
                <div className="mono muted" style={{ fontSize: 10.5, marginTop: 5 }}>
                  Basis: {item.sourceRef}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* C: Unresolved Questions */}
        <div className="panel panel-amber">
          <div className="panel-header">
            <h2 className="panel-title">
              <HelpCircle size={14} color="var(--status-amber)" />
              C. Unresolved Questions
            </h2>
          </div>
          <div className="panel-body-compact stack-sm">
            {INITIAL_ASSESSMENT.unresolved.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInfo(item)}
                style={{
                  textAlign: 'left',
                  padding: '10px 11px',
                  background:
                    selectedInfo?.id === item.id
                      ? 'var(--status-amber-soft)'
                      : 'var(--bg-panel-subtle)',
                  border: `1px solid ${
                    selectedInfo?.id === item.id
                      ? 'var(--status-amber-border)'
                      : 'var(--border-subtle)'
                  }`,
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                }}
              >
                <div className="row-between" style={{ marginBottom: 4 }}>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--status-amber)' }}>
                    {item.id}
                  </span>
                  <ReliabilityBadge category={item.category} short />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-primary)' }}>{item.text}</div>
                <div className="mono muted" style={{ fontSize: 10.5, marginTop: 5 }}>
                  {item.sourceRef}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Item Inspector + Incident Timeline */}
      <div className="grid-asymmetric-right">
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Selected Item Inspector</h3>
            {selectedInfo && <ReliabilityBadge category={selectedInfo.category} short />}
          </div>
          <div className="panel-body stack-sm">
            {selectedInfo ? (
              <>
                <div className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
                  {selectedInfo.id} · {selectedInfo.sourceRef}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                  {selectedInfo.text}
                </div>
                {(selectedInfo.sourceRef.includes('EVD-') ||
                  selectedInfo.sourceRef.includes('REF-')) && (
                  <div className="row-wrap" style={{ paddingTop: 4 }}>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openRef(selectedInfo.sourceRef)}
                    >
                      <Eye size={12} />
                      Inspect Cited Source
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="muted">Select any assessment item above to inspect its basis.</div>
            )}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              <Clock size={14} color="var(--accent)" />
              Concise Incident Timeline
            </h3>
            <span className="mono muted" style={{ fontSize: 10.5 }}>
              {state.txnExecuted ? 'UPDATED POST-CORRELATION' : 'PRE-CORRELATION VIEW'}
            </span>
          </div>
          <div className="panel-body">
            <div className="timeline">
              {visibleTimeline.map((ev, idx) => (
                <div key={ev.id} className="timeline-item">
                  <div className="timeline-time">{ev.timestamp}</div>
                  <div className="timeline-rail">
                    <span
                      className={`timeline-dot ${
                        ev.category === 'potential_correlation'
                          ? 'amber'
                          : ev.category === 'deterministically_validated'
                            ? 'green'
                            : ''
                      }`}
                    />
                    {idx < visibleTimeline.length - 1 && <span className="timeline-line" />}
                  </div>
                  <div className="timeline-content">
                    <div className="row-between" style={{ gap: 8, marginBottom: 3 }}>
                      <strong style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
                        {ev.title}
                      </strong>
                      <ReliabilityBadge category={ev.category} short />
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      {ev.description}
                    </div>
                    <div className="mono muted" style={{ fontSize: 10.5, marginTop: 4 }}>
                      Ref: {ev.sourceRef}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Stage 3 Capability: Cyber Patrolling Intelligence */}
      <div className="panel panel-accent">
        <div className="panel-header">
          <h3 className="panel-title">
            <Radar size={14} color="var(--accent)" />
            Stage 3 Integrated Feed — Cyber Patrolling Intelligence Context
          </h3>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => navigate('intel_queue')}
          >
            Inspect Patrol Queue ({INTEL_RECORDS.length})
          </button>
        </div>
        <div className="panel-body-compact" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
          Approved synthetic feeds linked to this case: <span className="mono" style={{ color: 'var(--text-primary)' }}>INT-2026-101</span> (advisory citing{' '}
          <span className="mono">acme-bank-support.test</span>), <span className="mono" style={{ color: 'var(--text-primary)' }}>INT-2026-104</span> (official baseline{' '}
          <span className="mono">acme-bank.test</span>), and <span className="mono" style={{ color: 'var(--text-primary)' }}>INT-2026-103</span> (prior financial alert{' '}
          <span className="mono">PRIOR-SYN-089</span>). External live threat feeds are simulated only.
        </div>
      </div>

      {/* Mandatory Decision Loop: Is there enough information to proceed? */}
      <div className={`panel ${state.infoGapFlagged || state.assessmentPaused ? 'panel-amber' : ''}`}>
        <div className="panel-header">
          <h3 className="panel-title">
            <HelpCircle size={14} color="#f0be6a" />
            Decision Gate — Is There Sufficient Information to Proceed?
          </h3>
          <div className="row" style={{ gap: 6 }}>
            <button
              type="button"
              className={`btn btn-sm ${state.infoGapFlagged ? 'btn-amber' : ''}`}
              onClick={() => setInfoGapFlagged(!state.infoGapFlagged)}
            >
              {state.infoGapFlagged ? 'Hide Info Request' : 'Flag Insufficient Info'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${state.assessmentPaused ? 'btn-green' : ''}`}
              onClick={() =>
                toggleAssessmentPaused(
                  !state.assessmentPaused,
                  'Stage 3 pause — awaiting additional officer information or hosting records.'
                )
              }
            >
              <PauseCircle size={12} />
              {state.assessmentPaused ? 'Resume Assessment' : 'Pause Assessment'}
            </button>
          </div>
        </div>
        <div className="panel-body stack-sm" style={{ fontSize: 12 }}>
          {state.infoGapFlagged ? (
            <>
              <div style={{ color: '#f0be6a' }}>
                <strong>Loop Triggered — Additional Officer Input Requested:</strong> Supply any
                missing complainant context, hosting detail, or note below, or keep the assessment
                paused until external records arrive lawfully.
              </div>
              <textarea
                rows={2}
                className="textarea"
                placeholder="e.g. Complainant confirmed message arrived via SMS; bank KYC request drafted separately."
                value={officerInfoDraft}
                onChange={(e) => setOfficerInfoDraft(e.target.value)}
              />
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={!officerInfoDraft.trim()}
                  onClick={() => submitAdditionalOfficerInfo(officerInfoDraft)}
                >
                  Save Officer Context &amp; Clear Gap
                </button>
                <span className="muted" style={{ fontSize: 11 }}>
                  Logged to Audit History — does not fabricate missing technical records.
                </span>
              </div>
            </>
          ) : (
            <div style={{ color: 'var(--text-secondary)' }}>
              {state.additionalOfficerInfo ? (
                <>
                  <strong style={{ color: '#69cf9f' }}>Officer Context Added:</strong>{' '}
                  {state.additionalOfficerInfo}
                </>
              ) : (
                'Sufficient submitted information exists to evaluate a bounded Stage 4 analysis strategy — though missing registrar/KYC gaps remain documented.'
              )}
            </div>
          )}
        </div>
      </div>

      <ActionBar
        backLabel="Information Extraction"
        onBack={() => navigate('extraction')}
        summaryText="Case context evaluated. Proceed to adaptive strategy selection where the officer controls execution."
        primaryLabel="Proceed to Adaptive Planning"
        onPrimary={() => navigate('planning')}
      />
    </div>
  );
}
