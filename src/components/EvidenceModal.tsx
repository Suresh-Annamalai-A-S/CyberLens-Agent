import { useState } from 'react';
import {
  AlertTriangle,
  Database,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Lock,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  CASE_INFO,
  COMPLAINT_SEGMENTS,
  EVIDENCE_RECORDS,
  REFERENCE_DATASETS,
  TRANSACTION_LEDGER_ROWS,
  TRANSACTION_RAW_CSV,
} from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';

export function EvidenceModal() {
  const { evidenceModal, closeModal } = useInvestigation();
  const [ledgerTab, setLedgerTab] = useState<'table' | 'raw'>('table');

  if (!evidenceModal) return null;

  if (evidenceModal.kind === 'evidence') {
    const record = EVIDENCE_RECORDS.find((r) => r.id === evidenceModal.id);
    if (!record) return null;

    const Icon =
      record.type === 'Screenshot'
        ? ImageIcon
        : record.type === 'Transaction Ledger'
          ? FileSpreadsheet
          : FileText;

    return (
      <div className="overlay" onClick={closeModal} role="dialog" aria-modal="true">
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="row" style={{ gap: 10, minWidth: 0 }}>
              <Icon size={17} color="var(--accent)" />
              <div style={{ minWidth: 0 }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {record.id}
                  </span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {record.title}
                  </span>
                </div>
                <div className="mono muted" style={{ fontSize: 11 }}>
                  {record.filename} · {record.sizeLabel}
                </div>
              </div>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={closeModal} aria-label="Close modal">
              <X size={16} />
            </button>
          </div>

          <div className="modal-body stack-md">
            <div className="callout callout-amber" style={{ fontSize: 12 }}>
              <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 2 }} color="var(--status-amber)" />
              <div>
                <strong>Simulated Evidence Record:</strong> Fictional synthetic material created for
                prototype demonstration. The illustrative hash below demonstrates provenance layout
                only and does not certify real forensic integrity.
              </div>
            </div>

            <div className="kv-grid">
              <div className="kv-item">
                <div className="kv-label">Source</div>
                <div className="kv-value">{record.source}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Received Timestamp</div>
                <div className="kv-value mono">{record.receivedAt}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Processing Status</div>
                <div className="kv-value">{record.processingStatus}</div>
              </div>
              <div className="kv-item">
                <div className="kv-label">Illustrative Hash (Simulated)</div>
                <div className="kv-value mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                  {record.illustrativeHash}
                </div>
              </div>
            </div>

            {record.id === 'EVD-001' && (
              <div className="panel">
                <div className="panel-header">
                  <h4 className="panel-title">Complaint Narrative Transcript</h4>
                  <span className="badge badge-source">Source Info</span>
                </div>
                <div className="panel-body stack-sm">
                  {COMPLAINT_SEGMENTS.map((seg) => (
                    <div
                      key={seg.id}
                      style={{
                        padding: '8px 10px',
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', marginBottom: 3 }}>
                        {seg.paragraphLabel}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>{seg.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {record.id === 'EVD-002' && (
              <div className="stack-sm">
                <div className="fake-browser">
                  <div className="fake-browser-chrome">
                    <div className="fake-url-bar">
                      <ShieldAlert size={13} color="#ea8888" />
                      <span>http://{CASE_INFO.candidateUrl}/kyc-verify</span>
                    </div>
                    <span style={{ fontSize: 10, color: '#ea8888' }}>UNOFFICIAL DOMAIN</span>
                  </div>
                  <div className="fake-browser-body">
                    <div className="fake-watermark">SYNTHETIC MOCKUP — DEMO ONLY</div>
                    <div className="fake-login-card">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                        <div
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 4,
                            background: '#1e3a8a',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 12,
                          }}
                        >
                          AB
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14, color: '#111827' }}>
                            ACME Bank (Fictional)
                          </div>
                          <div style={{ fontSize: 10.5, color: '#6b7280' }}>
                            Urgent Account KYC Update Portal
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          background: '#fef3c7',
                          border: '1px solid #f59e0b',
                          color: '#92400e',
                          padding: '6px 8px',
                          borderRadius: 3,
                          marginBottom: 10,
                        }}
                      >
                        Simulated lure text: Sign in immediately to prevent account suspension.
                      </div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#374151' }}>
                        Customer ID / Account Reference
                      </div>
                      <div className="fake-input">REDACTED-DEMO-INPUT</div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#374151' }}>
                        Password / MPIN
                      </div>
                      <div className="fake-input">••••••••</div>
                      <div
                        style={{
                          background: '#1e3a8a',
                          color: '#fff',
                          textAlign: 'center',
                          padding: '7px 10px',
                          borderRadius: 3,
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                      >
                        Verify KYC (Non-Interactive Mockup)
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: 10,
                          color: '#6b7280',
                          textAlign: 'center',
                        }}
                      >
                        Official synthetic domain per REF-ENT-SET-03: <strong>{CASE_INFO.legitimateDomain}</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 11.5 }}>
                  Illustrative HTML mockup representing submitted screenshot EVD-002. No live page is loaded or contacted.
                </div>
              </div>
            )}

            {record.id === 'EVD-003' && (
              <div className="panel">
                <div className="panel-header">
                  <h4 className="panel-title">Transaction Extract Content</h4>
                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${ledgerTab === 'table' ? 'btn-primary' : ''}`}
                      onClick={() => setLedgerTab('table')}
                    >
                      Structured View
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${ledgerTab === 'raw' ? 'btn-primary' : ''}`}
                      onClick={() => setLedgerTab('raw')}
                    >
                      Raw CSV
                    </button>
                  </div>
                </div>
                {ledgerTab === 'table' ? (
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Txn Ref</th>
                          <th>Timestamp</th>
                          <th>Source</th>
                          <th>Beneficiary</th>
                          <th>Amount</th>
                          <th>Channel</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {TRANSACTION_LEDGER_ROWS.map((row) => (
                          <tr key={row.txnRef} className={row.highlighted ? 'highlight-amber' : ''}>
                            <td className="mono" style={{ color: 'var(--text-primary)' }}>
                              {row.txnRef}
                            </td>
                            <td className="mono">{row.timestamp}</td>
                            <td className="mono">{row.sourceAccount}</td>
                            <td className="mono" style={{ color: row.highlighted ? '#f0be6a' : undefined }}>
                              {row.beneficiaryAccount}
                            </td>
                            <td className="mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                              {row.amount}
                            </td>
                            <td className="mono">{row.channel}</td>
                            <td>{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="panel-body">
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        padding: 12,
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 11.5,
                        overflowX: 'auto',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {TRANSACTION_RAW_CSV}
                    </pre>
                  </div>
                )}
              </div>
            )}

            <div className="panel">
              <div className="panel-header">
                <h4 className="panel-title">Illustrative Access & Handling History</h4>
                <span className="muted mono" style={{ fontSize: 10 }}>
                  PROVENANCE LOG
                </span>
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Timestamp</th>
                      <th>Actor</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.accessHistory.map((item, idx) => (
                      <tr key={idx}>
                        <td className="mono">{item.timestamp}</td>
                        <td className="mono">{item.actor}</td>
                        <td>{item.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn" onClick={closeModal}>
              Close Viewer
            </button>
          </div>
        </div>
      </div>
    );
  }

  const refRecord = REFERENCE_DATASETS[evidenceModal.id];
  if (!refRecord) return null;

  return (
    <div className="overlay" onClick={closeModal} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="row" style={{ gap: 10 }}>
            <Database size={17} color="var(--status-amber)" />
            <div>
              <div className="row" style={{ gap: 8 }}>
                <span className="mono" style={{ fontWeight: 700, color: '#f0be6a' }}>
                  {refRecord.datasetId}
                </span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                  {refRecord.datasetName}
                </span>
              </div>
              <div className="muted" style={{ fontSize: 11.5 }}>
                {refRecord.recordType} · Simulated Authorised Local Lookup
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={closeModal} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body stack-md">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{refRecord.summary}</p>
          <div className="panel">
            <div className="panel-header">
              <h4 className="panel-title">Dataset Entries (Hard-Coded Synthetic)</h4>
              <span className="row" style={{ gap: 5, fontSize: 11, color: 'var(--text-muted)' }}>
                <Lock size={12} /> Offline Mock
              </span>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Reference Key</th>
                    <th>Mapped Value / Description</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {refRecord.entries.map((entry, idx) => (
                    <tr
                      key={idx}
                      className={
                        entry.key === CASE_INFO.suspiciousReferenceId ? 'highlight-amber' : ''
                      }
                    >
                      <td className="mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                        {entry.key}
                      </td>
                      <td>
                        <div style={{ color: 'var(--text-primary)' }}>{entry.value}</div>
                        {entry.note && (
                          <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>
                            {entry.note}
                          </div>
                        )}
                      </td>
                      <td>{entry.status}</td>
                      <td className="mono">{entry.date || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="callout callout-amber">
            <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 2 }} color="var(--status-amber)" />
            <div>
              <strong>Analytical Limitation:</strong> {refRecord.caveat}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn" onClick={closeModal}>
            Close Reference
          </button>
        </div>
      </div>
    </div>
  );
}
