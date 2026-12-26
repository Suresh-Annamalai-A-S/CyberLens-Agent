import {
  ArrowRight,
  Database,
  Eye,
  GitBranch,
  History,
  Radar,
  ShieldCheck,
} from 'lucide-react';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { APP_CONFIG } from '../data/config';
import { CASE_INFO, EVIDENCE_RECORDS } from '../data/caseData';
import {
  CORRELATION_LEADS,
  INDICATOR_REGISTER,
  INTEL_RECORDS,
  OFFICER_PROFILE,
  SECURITY_BOUNDARIES,
} from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';
import type { IntelReviewStatus } from '../types/investigation';

const INTEL_STATUS_LABEL: Record<IntelReviewStatus, { label: string; badge: string }> = {
  pending_review: { label: 'Pending Review', badge: 'badge-hypothesis' },
  flagged_correlation: { label: 'Flagged Lead', badge: 'badge-correlation' },
  linked_to_case: { label: 'Linked to Case', badge: 'badge-validated' },
  hold_insufficient: { label: 'Held (Insufficient)', badge: 'badge-source' },
};

export function OpsDeskScreen() {
  const { state, navigate, selectIntelRecord, setDrawerOpen } = useInvestigation();

  const openIntelItem = (id: string) => {
    selectIntelRecord(id, true);
    navigate('intel_queue');
  };

  const pendingIntelCount = INTEL_RECORDS.filter(
    (r) => state.intelReviews[r.id] === 'pending_review'
  ).length;

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            CP-01 · {APP_CONFIG.themeLabel} · Primary Landing Desk
          </div>
          <h1 className="screen-title">
            Cyber Patrolling & Digital Intelligence Operations Desk
          </h1>
          <p className="screen-subtitle">
            Central workbench for reviewing <strong>approved synthetic intelligence feeds</strong>,
            examining candidate digital indicators, evaluating cross-record leads, and launching
            human-guided adaptive investigations. No unrestricted surveillance or active scanning.
          </p>
        </div>
        <div className="row-wrap">
          <button
            type="button"
            className="btn"
            onClick={() => navigate('intel_queue')}
          >
            <Radar size={14} />
            Open Intelligence Queue
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('intake')}
          >
            Open Active Case ({CASE_INFO.reference})
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Operational summary tiles — factual counts only */}
      <div className="grid-4">
        <div className="stat-tile">
          <div className="stat-label">Approved Intel Records</div>
          <div className="stat-value mono">{INTEL_RECORDS.length} Records</div>
          <div className="stat-note">{pendingIntelCount} pending human triage</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Digital Indicators</div>
          <div className="stat-value mono">{INDICATOR_REGISTER.length} Entries</div>
          <div className="stat-note">URL · Domain · Email · Phone · Acc · Ref</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Correlation Leads</div>
          <div className="stat-value mono" style={{ color: '#f0be6a' }}>
            {CORRELATION_LEADS.length} Reviewed
          </div>
          <div className="stat-note">Leads only — not proof of guilt</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Authorised Active Case</div>
          <div className="stat-value mono" style={{ fontSize: 15.5, color: 'var(--accent)' }}>
            {CASE_INFO.reference}
          </div>
          <div className="stat-note">
            {EVIDENCE_RECORDS.length} evidence records · {OFFICER_PROFILE.officerId}
          </div>
        </div>
      </div>

      {/* A. Intelligence Review Queue */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <Radar size={14} color="var(--accent)" />
            A. Intelligence Review Queue (Approved Synthetic Feeds)
          </h2>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => navigate('intel_queue')}
          >
            Full Queue & Triage <ArrowRight size={12} />
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Intel Ref</th>
                <th>Source Category</th>
                <th>Primary Indicator</th>
                <th>Received</th>
                <th>Priority</th>
                <th>Validation</th>
                <th>Review Status</th>
                <th>Inspect</th>
              </tr>
            </thead>
            <tbody>
              {INTEL_RECORDS.map((rec) => {
                const st = INTEL_STATUS_LABEL[state.intelReviews[rec.id] || rec.defaultStatus];
                return (
                  <tr
                    key={rec.id}
                    className="clickable"
                    onClick={() => openIntelItem(rec.id)}
                  >
                    <td className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                      {rec.id}
                    </td>
                    <td style={{ maxWidth: 220 }}>{rec.sourceCategory}</td>
                    <td className="mono" style={{ color: 'var(--text-primary)' }}>
                      {rec.primaryIndicator}
                    </td>
                    <td className="mono" style={{ fontSize: 11.5 }}>{rec.receivedAt}</td>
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
                    <td>
                      <ReliabilityBadge category={rec.validationCategory} short />
                    </td>
                    <td>
                      <span className={`badge ${st.badge}`}>{st.label}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          openIntelItem(rec.id);
                        }}
                      >
                        <Eye size={12} /> Open
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* B + C side by side */}
      <div className="grid-asymmetric-left">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Database size={14} color="var(--accent)" />
              B. Digital Indicator Register (Snapshot)
            </h2>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => navigate('indicator_register')}
            >
              Inspect All ({INDICATOR_REGISTER.length})
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Indicator Value</th>
                  <th>Linked Refs</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {INDICATOR_REGISTER.slice(0, 5).map((ind) => (
                  <tr
                    key={ind.id}
                    className="clickable"
                    onClick={() => navigate('indicator_register')}
                  >
                    <td>
                      <span className="badge badge-source">{ind.type}</span>
                    </td>
                    <td className="mono" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      {ind.value}
                    </td>
                    <td className="mono" style={{ fontSize: 11 }}>
                      {ind.linkedIntelIds.join(', ')}
                    </td>
                    <td>
                      <ReliabilityBadge category={ind.category} short />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel panel-amber">
          <div className="panel-header">
            <h2 className="panel-title">
              <GitBranch size={14} color="#f0be6a" />
              C. Correlation & Lead Review
            </h2>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => navigate('correlation_review')}
            >
              Open Matrix
            </button>
          </div>
          <div className="panel-body-compact stack-sm">
            {CORRELATION_LEADS.map((lead) => (
              <button
                key={lead.id}
                type="button"
                onClick={() => navigate('correlation_review')}
                style={{
                  textAlign: 'left',
                  padding: '10px 11px',
                  background: 'var(--bg-panel-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                }}
              >
                <div className="row-between" style={{ gap: 6, marginBottom: 3 }}>
                  <span className="mono" style={{ fontSize: 10.5, color: '#f0be6a' }}>
                    {lead.id} · {lead.matchedIndicator}
                  </span>
                  <ReliabilityBadge category={lead.category} short />
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {lead.title}
                </div>
                <div className="muted" style={{ fontSize: 11, marginTop: 2 }}>
                  {lead.verificationStatus}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* D. Active Investigation Workspace + E. Audit and Session Activity */}
      <div className="grid-asymmetric-left">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h2 className="panel-title">
              <ShieldCheck size={14} color="var(--accent)" />
              D. Active Adaptive Investigation — {CASE_INFO.reference}
            </h2>
            <span className="badge badge-validated">Authorised Scope</span>
          </div>
          <div className="panel-body stack-md">
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              {CASE_INFO.summary}
            </div>
            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Linked Intelligence</div>
                <div className="kv-value mono">INT-2026-101 · INT-2026-103 · INT-2026-104</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Adaptive Analysis Status</div>
                <div className="kv-value">
                  {state.txnExecuted
                    ? 'OP-URL-001 & OP-TXN-001 Evaluated'
                    : state.urlExecuted
                      ? 'OP-URL-001 Completed — Pivot Ready'
                      : 'Ready for Intake & Extraction'}
                </div>
              </div>
            </div>
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('intake')}
              >
                Open Case Intake <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => navigate('planning')}
              >
                Jump to Adaptive Planner
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => navigate('dossier')}
              >
                Inspect Draft Dossier
              </button>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <History size={14} color="var(--accent)" />
              E. Audit & Session Activity (Illustrative)
            </h2>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => setDrawerOpen(true)}
            >
              Open Log
            </button>
          </div>
          <div className="panel-body-compact stack-sm">
            {state.operationHistory.slice(0, 4).map((op) => (
              <div
                key={op.id}
                style={{
                  padding: '8px 10px',
                  background: 'var(--bg-panel-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div className="row-between" style={{ gap: 6 }}>
                  <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent)' }}>
                    {op.operationCode} · {op.category}
                  </span>
                  <span className="mono muted" style={{ fontSize: 10 }}>
                    {op.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>
                  {op.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Core Principles strip */}
      <div className="grid-4">
        {SECURITY_BOUNDARIES.map((b) => (
          <div key={b.principle} className="stat-tile" style={{ background: 'var(--bg-panel-subtle)' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>
              {b.principle}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              {b.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
