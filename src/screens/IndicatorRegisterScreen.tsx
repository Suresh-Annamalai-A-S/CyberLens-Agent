import { useState } from 'react';
import { ArrowRight, Database, Eye } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge, ReliabilityLegend } from '../components/ReliabilityBadge';
import { INDICATOR_REGISTER } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';
import type { DigitalIndicatorEntry } from '../types/investigation';

const TYPES: ('All' | DigitalIndicatorEntry['type'])[] = [
  'All',
  'URL',
  'Domain',
  'Email',
  'Phone Ref',
  'Account Ref',
  'Incident Ref',
];

export function IndicatorRegisterScreen() {
  const { navigate, selectIntelRecord, openEvidenceModal } = useInvestigation();
  const [typeFilter, setTypeFilter] = useState<'All' | DigitalIndicatorEntry['type']>('All');
  const [selectedId, setSelectedId] = useState<string>(INDICATOR_REGISTER[0].id);

  const filtered = INDICATOR_REGISTER.filter(
    (item) => typeFilter === 'All' || item.type === typeFilter
  );
  const selected =
    INDICATOR_REGISTER.find((i) => i.id === selectedId) || filtered[0] || INDICATOR_REGISTER[0];

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            CP-03 · Cyber Patrolling Intelligence · Cross-Record Registry
          </div>
          <h1 className="screen-title">Digital Indicator Register</h1>
          <p className="screen-subtitle">
            Unified register of candidate and baseline digital indicators identified across approved
            synthetic intelligence feeds and submitted case records.
          </p>
        </div>
        <span className="badge badge-candidate">{INDICATOR_REGISTER.length} Synthetic Entries</span>
      </div>

      <div className="filter-pill-bar" aria-label="Filter indicators by type">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            className={`filter-pill ${typeFilter === t ? 'active' : ''}`}
            onClick={() => setTypeFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid-asymmetric-left">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Database size={14} color="var(--accent)" />
              Registered Indicators ({filtered.length})
            </h2>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Indicator Value</th>
                  <th>Source Record</th>
                  <th>Linked Intel</th>
                  <th>Classification</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((ind) => (
                  <tr
                    key={ind.id}
                    className={`clickable ${ind.id === selected.id ? 'selected-row' : ''}`}
                    onClick={() => setSelectedId(ind.id)}
                  >
                    <td className="mono" style={{ color: 'var(--accent)' }}>{ind.id}</td>
                    <td>
                      <span className="badge badge-source">{ind.type}</span>
                    </td>
                    <td className="mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                      {ind.value}
                    </td>
                    <td className="mono" style={{ fontSize: 11 }}>{ind.sourceRecord}</td>
                    <td className="mono" style={{ fontSize: 11 }}>{ind.linkedIntelIds.join(', ')}</td>
                    <td>
                      <ReliabilityBadge category={ind.category} short />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel panel-accent">
          <div className="panel-header">
            <h3 className="panel-title">Indicator Inspector — {selected.id}</h3>
            <ReliabilityBadge category={selected.category} short />
          </div>
          <div className="panel-body stack-md">
            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Type</div>
                <div className="kv-value">{selected.type}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Validation Status</div>
                <div className="kv-value">{selected.validationStatus}</div>
              </div>
            </div>
            <div>
              <div className="kv-label" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Indicator Value
              </div>
              <div className="mono" style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent)', marginTop: 2 }}>
                {selected.value}
              </div>
            </div>
            <div
              style={{
                padding: '10px 12px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 12,
                color: 'var(--text-secondary)',
              }}
            >
              {selected.contextNote}
            </div>
            <div className="row-wrap">
              {selected.linkedIntelIds.map((intelId) => (
                <button
                  key={intelId}
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    selectIntelRecord(intelId, true);
                    navigate('intel_queue');
                  }}
                >
                  <Eye size={12} /> Open {intelId}
                </button>
              ))}
              {selected.sourceRecord.includes('EVD-003') && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openEvidenceModal('EVD-003')}
                >
                  Open EVD-003
                </button>
              )}
              {selected.linkedCaseId && (
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => navigate('correlation_review')}
                >
                  Review Correlations <ArrowRight size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <ReliabilityLegend />

      <ActionBar
        backLabel="Intelligence Queue"
        onBack={() => navigate('intel_queue')}
        summaryText="Evaluate cross-record relationships before proceeding into case-specific adaptive analysis."
        primaryLabel="Open Correlation & Lead Review"
        onPrimary={() => navigate('correlation_review')}
      />
    </div>
  );
}
