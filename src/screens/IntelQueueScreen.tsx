import { useState } from 'react';
import { AlertTriangle, ArrowRight, Eye, Radar } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { CASE_INFO } from '../data/caseData';
import { INTEL_RECORDS } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';
import type { IntelReviewStatus } from '../types/investigation';

const STATUS_META: Record<IntelReviewStatus, { label: string; cls: string }> = {
  pending_review: { label: 'Pending Review', cls: 'badge-hypothesis' },
  flagged_correlation: { label: 'Flagged for Correlation', cls: 'badge-correlation' },
  linked_to_case: { label: 'Linked to TNCCW-DEMO-001', cls: 'badge-validated' },
  hold_insufficient: { label: 'Held — Insufficient Support', cls: 'badge-source' },
};

export function IntelQueueScreen() {
  const {
    state,
    navigate,
    selectIntelRecord,
    updateIntelReview,
    openEvidenceModal,
    openReferenceModal,
  } = useInvestigation();

  const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');

  const filtered = INTEL_RECORDS.filter(
    (r) => priorityFilter === 'All' || r.priority === priorityFilter
  );

  const selected =
    INTEL_RECORDS.find((r) => r.id === state.selectedIntelId) ||
    filtered[0] ||
    INTEL_RECORDS[0];

  const selectedStatus = state.intelReviews[selected.id] || selected.defaultStatus;

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            CP-02 · Cyber Patrolling Intelligence · Approved Sources Only
          </div>
          <h1 className="screen-title">Intelligence Review Queue</h1>
          <p className="screen-subtitle">
            Structured triage of approved synthetic advisories, digests, and inter-unit financial
            alerts. Inspect each record, review caveats, and assign human triage dispositions.
          </p>
        </div>
        <div className="filter-pill-bar" aria-label="Filter by priority">
          {(['All', 'High', 'Medium', 'Low'] as const).map((p) => (
            <button
              key={p}
              type="button"
              className={`filter-pill ${priorityFilter === p ? 'active' : ''}`}
              onClick={() => setPriorityFilter(p)}
            >
              {p} Priority
            </button>
          ))}
        </div>
      </div>

      <div className="callout">
        <Radar size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12 }}>
          <strong>Approved Source Scope:</strong> All records below originate from simulated
          approved feeds (banking advisories, anonymised citizen digests, baseline registries, and
          inter-unit alerts). No open-web scraping, active scanning, or private communication
          monitoring is performed.
        </div>
      </div>

      <div className="grid-asymmetric-right">
        {/* Queue list */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Intelligence Records ({filtered.length})</h2>
          </div>
          <div className="panel-body-compact stack-sm">
            {filtered.map((rec) => {
              const st = STATUS_META[state.intelReviews[rec.id] || rec.defaultStatus];
              const isSelected = rec.id === selected.id;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => selectIntelRecord(rec.id, true)}
                  style={{
                    textAlign: 'left',
                    padding: '11px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${
                      isSelected ? 'var(--accent-border)' : 'var(--border-subtle)'
                    }`,
                    background: isSelected ? 'var(--accent-soft)' : 'var(--bg-panel-subtle)',
                    cursor: 'pointer',
                  }}
                >
                  <div className="row-between" style={{ gap: 6, marginBottom: 4 }}>
                    <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)' }}>
                      {rec.id}
                    </span>
                    <span className={`badge ${st.cls}`} style={{ fontSize: 9.5 }}>
                      {st.label}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                    {rec.classification}
                  </div>
                  <div className="mono muted" style={{ fontSize: 11, marginTop: 2 }}>
                    {rec.primaryIndicator} · {rec.priority} Priority
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Record detail panel */}
        <div className="panel panel-accent">
          <div className="panel-header">
            <div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
                {selected.id} · RECEIVED {selected.receivedAt}
              </div>
              <h2 style={{ margin: '2px 0 0', fontSize: 15, color: 'var(--text-primary)' }}>
                {selected.classification}
              </h2>
            </div>
            <ReliabilityBadge category={selected.validationCategory} />
          </div>
          <div className="panel-body stack-md">
            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Approved Source Category</div>
                <div className="kv-value">{selected.sourceCategory}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Primary Indicator</div>
                <div className="kv-value mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {selected.primaryIndicator}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Indicator Types</div>
                <div className="kv-value">{selected.indicatorTypes.join(' · ')}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Linked Incident Reference</div>
                <div className="kv-value mono">{selected.linkedIncidentRef}</div>
              </div>
            </div>

            <div
              style={{
                padding: '10px 12px',
                background: 'var(--bg-panel-subtle)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 12,
                color: 'var(--text-secondary)',
              }}
            >
              <div className="mono muted" style={{ fontSize: 10, marginBottom: 4 }}>
                COLLECTION CONTEXT
              </div>
              {selected.collectionContext}
            </div>

            <div
              style={{
                padding: '11px 13px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 12.5,
                color: 'var(--text-primary)',
              }}
            >
              <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 5 }}>
                INTELLIGENCE RECORD EXCERPT (SYNTHETIC)
              </div>
              {selected.detailedExcerpt}
            </div>

            <div className="callout callout-amber" style={{ fontSize: 12 }}>
              <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Analytical Caveat:</strong> {selected.caveat}
              </div>
            </div>

            {/* Officer Triage Actions */}
            <div>
              <div className="mono muted" style={{ fontSize: 10, marginBottom: 6 }}>
                OFFICER TRIAGE DISPOSITION (LOGGED TO AUDIT HISTORY)
              </div>
              <div className="row-wrap" style={{ gap: 8 }}>
                {(
                  [
                    ['pending_review', 'Pending Review'],
                    ['flagged_correlation', 'Flag for Correlation'],
                    ['linked_to_case', `Link to ${CASE_INFO.reference}`],
                    ['hold_insufficient', 'Hold — Insufficient Support'],
                  ] as [IntelReviewStatus, string][]
                ).map(([stKey, label]) => (
                  <button
                    key={stKey}
                    type="button"
                    className={`btn btn-sm ${selectedStatus === stKey ? 'btn-primary' : ''}`}
                    onClick={() => updateIntelReview(selected.id, stKey)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Supporting jumps */}
            <div className="row-wrap" style={{ paddingTop: 4, borderTop: '1px solid var(--border-subtle)' }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => navigate('indicator_register')}
              >
                <Eye size={12} /> View Indicator Register
              </button>
              {selected.id === 'INT-2026-101' && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openEvidenceModal('EVD-002')}
                >
                  Inspect EVD-002
                </button>
              )}
              {selected.id === 'INT-2026-103' && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openReferenceModal('REF-FIN-SET-02')}
                >
                  Inspect REF-FIN-SET-02
                </button>
              )}
              {selected.id === 'INT-2026-104' && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openReferenceModal('REF-ENT-SET-03')}
                >
                  Inspect REF-ENT-SET-03
                </button>
              )}
              {selected.linkedCaseId && (
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => navigate('intake')}
                >
                  Open Case {selected.linkedCaseId} <ArrowRight size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <ActionBar
        backLabel="Operations Desk"
        onBack={() => navigate('ops_desk')}
        summaryText="Review extracted cross-record indicators in the Digital Indicator Register."
        primaryLabel="Open Digital Indicator Register"
        onPrimary={() => navigate('indicator_register')}
      />
    </div>
  );
}
