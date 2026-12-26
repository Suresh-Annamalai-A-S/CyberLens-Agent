import {
  ArrowRight,
  CopyCheck,
  Database,
  Eye,
  Gauge,
  GitBranch,
  History,
  Info,
  Network,
  Radar,
  ShieldCheck,
} from 'lucide-react';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { APP_CONFIG } from '../data/config';
import { CASE_INFO } from '../data/caseData';
import {
  DUPLICATE_CANDIDATES,
  FOUR_PRINCIPLES,
  WEBSITE_RISK_ASSESSMENTS,
  WORKFLOW_CHAIN,
} from '../data/cyberlensData';
import {
  CORRELATION_LEADS,
  INDICATOR_REGISTER,
  INTEL_RECORDS,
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
            CP-01 · {APP_CONFIG.projectName} · {APP_CONFIG.themeLabel}
          </div>
          <h1 className="screen-title">
            {APP_CONFIG.projectName} Operations Desk
          </h1>
          <p className="screen-subtitle">
            Connected workspace uniting complaint intake, approved cyber-patrolling intelligence,
            explainable website risk scoring, scam network mapping, duplicate complaint detection,
            and human-reviewed dossier reporting.
          </p>
        </div>
        <div className="row-wrap">
          <button
            type="button"
            className="btn"
            onClick={() => navigate('concept_overview')}
          >
            <Info size={14} />
            About {APP_CONFIG.projectName}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('risk_scoring')}
          >
            <Gauge size={14} />
            Website Risk Scoring
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Connected 10-Stage CyberLens AI Workflow Chain */}
      <div className="panel panel-accent">
        <div className="panel-header">
          <h2 className="panel-title">Connected End-to-End Investigation Workflow</h2>
          <span className="mono muted" style={{ fontSize: 10 }}>CLICK ANY STAGE TO OPEN</span>
        </div>
        <div className="panel-body-compact">
          <div className="row-wrap" style={{ gap: 6 }}>
            {WORKFLOW_CHAIN.map((step, idx) => (
              <div key={step.label} className="row" style={{ gap: 6 }}>
                <button
                  type="button"
                  className="filter-pill"
                  style={{
                    fontSize: 11,
                    borderColor: step.screenId === 'ops_desk' ? 'var(--accent-border)' : undefined,
                    color: step.screenId === 'ops_desk' ? 'var(--accent)' : undefined,
                    fontWeight: step.screenId === 'ops_desk' ? 600 : 500,
                  }}
                  onClick={() => navigate(step.screenId)}
                >
                  <span className="mono muted" style={{ marginRight: 5, fontSize: 9.5 }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {step.label}
                </button>
                {idx < WORKFLOW_CHAIN.length - 1 && (
                  <span className="muted" style={{ fontSize: 10 }}>→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operational summary tiles — core CyberLens AI capabilities */}
      <div className="grid-4">
        <button
          type="button"
          className="stat-tile"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => navigate('intel_queue')}
        >
          <div className="stat-label">Approved Intel Queue</div>
          <div className="stat-value mono">{INTEL_RECORDS.length} Records</div>
          <div className="stat-note">{pendingIntelCount} pending human triage</div>
        </button>
        <button
          type="button"
          className="stat-tile"
          style={{ textAlign: 'left', cursor: 'pointer', borderColor: 'var(--status-amber-border)' }}
          onClick={() => navigate('risk_scoring')}
        >
          <div className="stat-label">Top Site Risk Review</div>
          <div className="stat-value mono" style={{ color: '#f0be6a' }}>
            {WEBSITE_RISK_ASSESSMENTS[0].computedScore} / {WEBSITE_RISK_ASSESSMENTS[0].availableMaxScore}
          </div>
          <div className="stat-note">acme-bank-support.test (20 pts N/A)</div>
        </button>
        <button
          type="button"
          className="stat-tile"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => navigate('scam_network')}
        >
          <div className="stat-label">Scam Network Map</div>
          <div className="stat-value mono" style={{ fontSize: 15.5, color: 'var(--accent)' }}>
            Evidence-Driven
          </div>
          <div className="stat-note">Exact links vs. unlinked records</div>
        </button>
        <button
          type="button"
          className="stat-tile"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => navigate('duplicate_detection')}
        >
          <div className="stat-label">Duplicate Detection</div>
          <div className="stat-value mono">{DUPLICATE_CANDIDATES.length} Compared</div>
          <div className="stat-note">1 exact ref lead (not auto-merged)</div>
        </button>
      </div>

      {/* Quick Feature Strip for new CyberLens AI capabilities */}
      <div className="grid-3">
        <button
          type="button"
          className="adaptive-node"
          style={{ textAlign: 'left', cursor: 'pointer', borderColor: 'var(--status-amber-border)' }}
          onClick={() => navigate('risk_scoring')}
        >
          <div className="row" style={{ gap: 7, marginBottom: 4 }}>
            <Gauge size={14} color="#f0be6a" />
            <strong style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>Intelligent Risk Scoring</strong>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
            Inspect observed vs. inferred factors, unavailable WHOIS data, and logged CAPTCHA/Cloudflare restrictions.
          </div>
        </button>
        <button
          type="button"
          className="adaptive-node"
          style={{ textAlign: 'left', cursor: 'pointer', borderColor: 'var(--accent-border)' }}
          onClick={() => navigate('scam_network')}
        >
          <div className="row" style={{ gap: 7, marginBottom: 4 }}>
            <Network size={14} color="var(--accent)" />
            <strong style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>Scam Network Mapping</strong>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
            Explore evidence-backed links across TNCCW-DEMO-001, PRIOR-SYN-089, and official baselines.
          </div>
        </button>
        <button
          type="button"
          className="adaptive-node"
          style={{ textAlign: 'left', cursor: 'pointer', borderColor: 'var(--status-green-border)' }}
          onClick={() => navigate('duplicate_detection')}
        >
          <div className="row" style={{ gap: 7, marginBottom: 4 }}>
            <CopyCheck size={14} color="var(--status-green)" />
            <strong style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>Duplicate Complaint Detection</strong>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
            Compare exact matching fields across prior complaints with human-controlled verification status.
          </div>
        </button>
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

      {/* 4 Core Principles integrated directly into the workflow */}
      <div className="grid-4">
        {FOUR_PRINCIPLES.map((b) => (
          <div key={b.name} className="stat-tile" style={{ background: 'var(--bg-panel-subtle)' }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
              {b.name}
            </div>
            <div className="mono" style={{ fontSize: 9.5, color: 'var(--accent)', marginTop: 2 }}>
              {b.where}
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
