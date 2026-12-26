import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { APP_CONFIG } from '../data/config';
import {
  CAPABILITY_MATURITY_MATRIX,
  FOUR_PRINCIPLES,
  HOW_IT_WORKS_STEPS,
} from '../data/cyberlensData';
import { useInvestigation } from '../state/InvestigationContext';

export function ConceptOverviewScreen() {
  const { navigate } = useInvestigation();

  const statusBadge = (status: string) => {
    if (status.startsWith('Implemented')) return 'badge-validated';
    if (status === 'Simulated') return 'badge-correlation';
    if (status === 'Proposed Future') return 'badge-hypothesis';
    return 'badge-unresolved';
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            CP-05 · {APP_CONFIG.projectName} · Concept Architecture &amp; Scope Honesty
          </div>
          <h1 className="screen-title">{APP_CONFIG.fullDescription}</h1>
          <p className="screen-subtitle">
            Concise overview explaining the operational concept, four guiding principles,
            and exact separation between implemented UI, simulated operations, and proposed future
            production capabilities.
          </p>
        </div>
        <span className="badge badge-hypothesis">{APP_CONFIG.version}</span>
      </div>

      {/* Abstract */}
      <div className="panel panel-accent">
        <div className="panel-header">
          <h2 className="panel-title">
            <Info size={14} color="var(--accent)" />
            Project Abstract
          </h2>
        </div>
        <div className="panel-body stack-sm" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          <p style={{ margin: 0, color: 'var(--text-primary)' }}>
            Cybercrime complaints involving fraudulent websites and digital platforms are
            increasing. Investigating officers must examine complaints, identify suspicious digital
            indicators, assess associated websites and platforms, discover connections between
            incidents, and preserve relevant information — work that consumes considerable time
            when performed manually.
          </p>
          <p style={{ margin: 0 }}>{APP_CONFIG.abstractSummary}</p>
          <div className="callout callout-amber" style={{ fontSize: 12, marginTop: 4 }}>
            <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Deployment Honesty:</strong> The long-term architecture may support
              controlled local deployment to protect confidential case information. This currently
              hosted web prototype is <strong>not</strong> entirely local and makes no claim of
              zero data leakage; it contains synthetic demonstration records only.
            </div>
          </div>
        </div>
      </div>

      {/* How the System Works (6 steps) */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">How CyberLens AI Works (6-Step Operational Flow)</h2>
        </div>
        <div className="panel-body">
          <div className="grid-3">
            {HOW_IT_WORKS_STEPS.map((s) => (
              <div key={s.step} className="adaptive-node">
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--accent)', marginBottom: 4 }}>
                  STEP {s.step}
                </div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', marginBottom: 4 }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Four Product Principles */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Four Core Principles Integrated in the Workflow</h2>
        </div>
        <div className="panel-body">
          <div className="grid-2">
            {FOUR_PRINCIPLES.map((p) => (
              <div key={p.name} className="adaptive-node" style={{ borderColor: 'var(--border-default)' }}>
                <div className="row-between" style={{ marginBottom: 4 }}>
                  <strong style={{ color: 'var(--text-primary)', fontSize: 13.5 }}>{p.name}</strong>
                  <span className="badge badge-hypothesis" style={{ fontSize: 9.5 }}>{p.role}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  {p.detail}
                </div>
                <div className="mono muted" style={{ fontSize: 10.5 }}>
                  Active in: {p.where}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Implemented vs Simulated vs Proposed Matrix */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <CheckCircle2 size={14} color="var(--status-green)" />
            Implemented vs. Simulated vs. Proposed Capabilities
          </h2>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>Prototype Status</th>
                <th>Scope &amp; Honest Boundary</th>
              </tr>
            </thead>
            <tbody>
              {CAPABILITY_MATURITY_MATRIX.map((row) => (
                <tr key={row.capability}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    {row.capability}
                  </td>
                  <td>
                    <span className={`badge ${statusBadge(row.status)}`} style={{ fontSize: 9.5 }}>
                      {row.status}
                    </span>
                  </td>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Non-goals / Excluded */}
      <div className="callout callout-red">
        <ShieldAlert size={16} color="var(--status-red)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12 }}>
          <strong>Explicit Operational Prohibitions:</strong> No CAPTCHA / Cloudflare / login
          bypassing, no intrusive website scanning, no private account access, no automated
          takedown execution, no fabricated threat-intelligence results, and no fake police or
          government endorsements.
        </div>
      </div>

      <ActionBar
        backLabel="Operations Desk"
        onBack={() => navigate('ops_desk')}
        summaryText="Return to the operational workflow to inspect the live synthetic investigation."
        primaryLabel="Open Website Risk Scoring"
        onPrimary={() => navigate('risk_scoring')}
      />
    </div>
  );
}
