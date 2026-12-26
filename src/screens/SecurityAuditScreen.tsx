import { useState } from 'react';
import {
  AlertTriangle,
  Clock,
  LogOut,
  Shield,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { APP_CONFIG, DEMO_AUTH_CONFIG } from '../data/config';
import { ACCESS_CASE_LIST, OFFICER_PROFILE } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';
import type { OperationHistoryEntry } from '../types/investigation';

const CATEGORIES: ('All' | OperationHistoryEntry['category'])[] = [
  'All',
  'Access',
  'Security',
  'Patrolling',
  'Analysis',
  'Dossier',
  'Review',
];

export function SecurityAuditScreen() {
  const {
    state,
    simulateSessionExpiry,
    returnToAuthStage,
    logout,
    resetDemo,
  } = useInvestigation();

  const [catFilter, setCatFilter] = useState<'All' | OperationHistoryEntry['category']>('All');

  const filteredLog = state.operationHistory.filter(
    (entry) => catFilter === 'All' || entry.category === catFilter
  );

  const statusTone = (status: OperationHistoryEntry['status']) => {
    if (status === 'Access Denied' || status === 'Verification Failed') return 'badge-unresolved';
    if (status === 'Rejected by Officer' || status === 'Completed — Potential Correlation')
      return 'badge-correlation';
    if (status === 'Completed — No Exact Match') return 'badge-unresolved';
    if (status === 'Officer Review Updated') return 'badge-reviewed';
    return 'badge-validated';
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            SA-01 · Security and Audit · Illustrative Session Governance
          </div>
          <h1 className="screen-title">Session Security, Access History & Audit Log</h1>
          <p className="screen-subtitle">
            Displays current simulated officer session identity, role-based access boundaries,
            access-control denials, and the complete operational audit trail.
          </p>
        </div>
        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-amber btn-sm"
            onClick={simulateSessionExpiry}
          >
            <Clock size={13} />
            Simulate Session Expiry
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => returnToAuthStage('auth_access')}
          >
            <Shield size={13} />
            Re-inspect Policy Gate
          </button>
          <button type="button" className="btn btn-red btn-sm" onClick={logout}>
            <LogOut size={13} />
            Logout Session
          </button>
        </div>
      </div>

      <div className="callout callout-amber" style={{ fontSize: 12 }}>
        <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Simulated Security Controls:</strong> All authentication, MFA, session timeout,
          RBAC policy checks, and audit records shown here operate purely in client-side React
          state to demonstrate target architecture concepts.
        </div>
      </div>

      {/* Session & RBAC summary */}
      <div className="grid-2">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h2 className="panel-title">
              <UserCheck size={14} color="var(--accent)" />
              Active Simulated Session
            </h2>
            <span className="badge badge-validated">
              {state.sessionExpired ? 'Expired (Sim)' : 'Active (Sim)'}
            </span>
          </div>
          <div className="panel-body">
            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Officer ID</div>
                <div className="kv-value mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {state.authenticatedOfficerId || OFFICER_PROFILE.officerId}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Role</div>
                <div className="kv-value mono" style={{ fontSize: 11.5 }}>
                  {OFFICER_PROFILE.role}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Assigned Unit</div>
                <div className="kv-value">{OFFICER_PROFILE.assignedUnit}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Session Started</div>
                <div className="kv-value mono" style={{ fontSize: 11.5 }}>
                  {state.sessionStartedAt || 'Simulated Demo Entry'}
                </div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Timeout Window</div>
                <div className="kv-value">{DEMO_AUTH_CONFIG.sessionDurationLabel}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Failed Auth / MFA Events</div>
                <div className="kv-value mono">
                  {state.authFailureCount} login · {state.mfaFailureCount} MFA
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <ShieldAlert size={14} color="var(--status-amber)" />
              Case-Level Isolation Policies
            </h2>
          </div>
          <div className="panel-body-compact stack-sm">
            {ACCESS_CASE_LIST.map((c) => (
              <div
                key={c.caseId}
                className={`policy-row ${c.authorised ? 'allowed' : 'denied'}`}
              >
                <div className="row-between" style={{ marginBottom: 3 }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                    {c.caseId}
                  </span>
                  <span
                    className={`badge ${c.authorised ? 'badge-validated' : 'badge-unresolved'}`}
                    style={{ fontSize: 9.5 }}
                  >
                    {c.authorised ? 'Allowed' : 'Denied'} ({c.policyCode})
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                  {c.policyReason}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Unified Audit Log */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            Unified Access & Operation Audit Log ({filteredLog.length})
          </h2>
          <div className="filter-pill-bar">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-pill ${catFilter === c ? 'active' : ''}`}
                onClick={() => setCatFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Code</th>
                <th>Category</th>
                <th>Actor</th>
                <th>Status</th>
                <th>Event & Summary</th>
              </tr>
            </thead>
            <tbody>
              {filteredLog.map((entry) => (
                <tr key={entry.id}>
                  <td className="mono" style={{ fontSize: 11, whiteSpace: 'nowrap' }}>
                    {entry.timestamp}
                  </td>
                  <td className="mono" style={{ color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                    {entry.operationCode}
                  </td>
                  <td>
                    <span className="badge badge-source" style={{ fontSize: 9.5 }}>
                      {entry.category}
                    </span>
                  </td>
                  <td className="mono" style={{ fontSize: 11 }}>{entry.actor}</td>
                  <td>
                    <span className={`badge ${statusTone(entry.status)}`} style={{ fontSize: 9.5 }}>
                      {entry.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      {entry.title}
                    </div>
                    <div className="muted" style={{ fontSize: 11.5 }}>{entry.summary}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="row-between muted" style={{ fontSize: 11.5 }}>
        <span>{APP_CONFIG.closingPrinciple}</span>
        <button type="button" className="btn btn-sm btn-ghost" onClick={resetDemo}>
          Full Prototype Reset
        </button>
      </div>
    </div>
  );
}
