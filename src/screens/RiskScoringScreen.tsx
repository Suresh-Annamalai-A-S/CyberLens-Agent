import { useState } from 'react';
import {
  AlertTriangle,
  Eye,
  Gauge,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { WEBSITE_RISK_ASSESSMENTS } from '../data/cyberlensData';
import { useInvestigation } from '../state/InvestigationContext';

export function RiskScoringScreen() {
  const { navigate, openEvidenceModal, openReferenceModal } = useInvestigation();
  const [selectedId, setSelectedId] = useState(WEBSITE_RISK_ASSESSMENTS[0].id);

  const selected =
    WEBSITE_RISK_ASSESSMENTS.find((r) => r.id === selectedId) ||
    WEBSITE_RISK_ASSESSMENTS[0];

  const evidenceTone = (kind: string) => {
    if (kind === 'Observed Fact') return 'badge-validated';
    if (kind === 'Inferred Risk Signal') return 'badge-correlation';
    return 'badge-source';
  };

  const inspectSource = (src: string) => {
    if (src.includes('EVD-002')) openEvidenceModal('EVD-002');
    else if (src.includes('EVD-001')) openEvidenceModal('EVD-001');
    else if (src.includes('REF-URL-SET-01')) openReferenceModal('REF-URL-SET-01');
    else if (src.includes('REF-ENT-SET-03')) openReferenceModal('REF-ENT-SET-03');
  };

  const pct =
    selected.computedScore !== null
      ? Math.round((selected.computedScore / 100) * 100)
      : 0;

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            CP-04 · Cyber Patrolling Intelligence · Explainable Assessment (Simulated)
          </div>
          <h1 className="screen-title">Intelligent Website Risk Scoring</h1>
          <p className="screen-subtitle">
            Transparent, factor-by-factor assessment helping officers prioritise candidate websites
            for human review. Separates <strong>observed facts</strong> from{' '}
            <strong>inferred risk signals</strong> and explicitly marks unavailable data.
          </p>
        </div>
        <span className="badge badge-correlation">Prioritisation Only — Not Proof of Crime</span>
      </div>

      {/* Site selector strip */}
      <div className="grid-2">
        {WEBSITE_RISK_ASSESSMENTS.map((site) => {
          const active = site.id === selected.id;
          return (
            <button
              key={site.id}
              type="button"
              onClick={() => setSelectedId(site.id)}
              style={{
                textAlign: 'left',
                padding: '13px 15px',
                background: active ? 'var(--accent-soft)' : 'var(--bg-panel)',
                border: `1px solid ${active ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              <div className="row-between" style={{ gap: 10 }}>
                <div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--accent)' }}>
                    {site.id} · {site.linkedIncidentRef}
                  </div>
                  <div className="mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>
                    {site.domain}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div
                    className="mono"
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color:
                        site.priorityTier === 'High Review Priority' ? '#f0be6a' : 'var(--text-secondary)',
                    }}
                  >
                    {site.computedScore}
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      /{site.availableMaxScore} avail
                    </span>
                  </div>
                  <span
                    className={`badge ${
                      site.priorityTier === 'High Review Priority'
                        ? 'badge-correlation'
                        : 'badge-source'
                    }`}
                    style={{ fontSize: 9.5 }}
                  >
                    {site.priorityTier}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main score breakdown card */}
      <div className="grid-asymmetric-left">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h2 className="panel-title">
              <Gauge size={14} color="var(--accent)" />
              Assessment Summary — {selected.domain}
            </h2>
            <span className="mono muted" style={{ fontSize: 10.5 }}>
              SIMULATED PASSIVE DATA
            </span>
          </div>
          <div className="panel-body stack-md">
            <div
              style={{
                padding: '12px 14px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div className="row-between" style={{ marginBottom: 6 }}>
                <span className="mono muted" style={{ fontSize: 10.5 }}>
                  OBSERVED + INFERRED SCORE ({selected.computedScore} OF {selected.availableMaxScore} EVALUABLE PTS; {100 - selected.availableMaxScore} PTS UNAVAILABLE)
                </span>
                <span className="mono" style={{ fontWeight: 700, color: '#f0be6a' }}>
                  {selected.computedScore} / 100 scale
                </span>
              </div>
              <div
                style={{
                  height: 8,
                  background: '#172235',
                  borderRadius: 3,
                  overflow: 'hidden',
                  display: 'flex',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    background:
                      selected.priorityTier === 'High Review Priority' ? '#d49b3e' : '#5e7390',
                  }}
                />
                <div
                  style={{
                    width: `${100 - selected.availableMaxScore}%`,
                    marginLeft: 'auto',
                    background:
                      'repeating-linear-gradient(45deg, #27364e, #27364e 4px, #141e2e 4px, #141e2e 8px)',
                  }}
                  title="Unavailable data (not queried offline)"
                />
              </div>
              <div className="row-between muted" style={{ fontSize: 10.5, marginTop: 5 }}>
                <span>Solid bar: evaluated points ({selected.computedScore})</span>
                <span>Hatched area: unavailable / indeterminate ({100 - selected.availableMaxScore})</span>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              {selected.summary}
            </p>

            <div className="callout callout-amber" style={{ fontSize: 12 }}>
              <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Interpretation Limit:</strong> {selected.caveat}
              </div>
            </div>
          </div>
        </div>

        <div className="stack-md">
          <div className="panel panel-red">
            <div className="panel-header">
              <h3 className="panel-title">
                <ShieldAlert size={14} color="var(--status-red)" />
                Access Restriction Log
              </h3>
              <span className="badge badge-unresolved" style={{ fontSize: 9.5 }}>
                {selected.accessRestriction.status}
              </span>
            </div>
            <div className="panel-body" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {selected.accessRestriction.detail}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3 className="panel-title">
                <Info size={14} color="var(--accent)" />
                Data Uncertainty &amp; Gaps
              </h3>
            </div>
            <div className="panel-body" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {selected.uncertaintyNote}
            </div>
          </div>
        </div>
      </div>

      {/* Individual Contributing Factors Table */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            Contributing Factors Breakdown — {selected.domain}
          </h2>
          <span className="mono muted" style={{ fontSize: 10.5 }}>
            {selected.factors.length} FACTORS
          </span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Factor</th>
                <th>Type</th>
                <th>Weight</th>
                <th>Finding &amp; Rationale</th>
                <th>Source &amp; Timestamp</th>
                <th>Inspect</th>
              </tr>
            </thead>
            <tbody>
              {selected.factors.map((f) => (
                <tr key={f.id}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 600, minWidth: 165 }}>
                    {f.factor}
                  </td>
                  <td>
                    <span className={`badge ${evidenceTone(f.evidenceType)}`} style={{ fontSize: 9.5 }}>
                      {f.evidenceType}
                    </span>
                  </td>
                  <td className="mono" style={{ whiteSpace: 'nowrap', color: f.points === null ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                    {f.points === null ? `N/A (${f.maxPoints})` : `${f.points} / ${f.maxPoints}`}
                  </td>
                  <td>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{f.finding}</div>
                    <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>{f.rationale}</div>
                  </td>
                  <td className="mono" style={{ fontSize: 11 }}>
                    <div>{f.source}</div>
                    <div className="muted">{f.timestamp}</div>
                  </td>
                  <td>
                    {f.source.includes('EVD-') || f.source.includes('REF-') ? (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => inspectSource(f.source)}
                      >
                        <Eye size={12} /> View
                      </button>
                    ) : (
                      <span className="muted mono" style={{ fontSize: 10.5 }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ActionBar
        backLabel="Indicator Register"
        onBack={() => navigate('indicator_register')}
        summaryText="Explore evidence-driven relationships across websites, indicators, and prior incidents."
        primaryLabel="Open Scam Network Map"
        onPrimary={() => navigate('scam_network')}
      />
    </div>
  );
}
