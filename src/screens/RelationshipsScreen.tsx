import { useMemo, useState } from 'react';
import { AlertTriangle, Eye, GitCommitHorizontal, Network } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { FINDINGS_DATA, GRAPH_EDGES, GRAPH_NODES } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';
import type { GraphEdge, GraphNode } from '../types/investigation';

export function RelationshipsScreen() {
  const { navigate, openEvidenceModal, openReferenceModal } = useInvestigation();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('FND-003');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'graph' | 'matrix'>('graph');

  const nodeMap = useMemo(() => {
    const map: Record<string, GraphNode> = {};
    for (const n of GRAPH_NODES) map[n.id] = n;
    return map;
  }, []);

  const selectedNode = nodeMap[selectedNodeId] || GRAPH_NODES[0];
  const selectedEdge: GraphEdge | undefined = selectedEdgeId
    ? GRAPH_EDGES.find((e) => e.id === selectedEdgeId)
    : undefined;

  const connectedEdges = useMemo(
    () =>
      GRAPH_EDGES.filter(
        (e) => e.from === selectedNodeId || e.to === selectedNodeId
      ),
    [selectedNodeId]
  );

  const connectedNodeIds = useMemo(() => {
    const set = new Set<string>([selectedNodeId]);
    for (const e of connectedEdges) {
      set.add(e.from);
      set.add(e.to);
    }
    return set;
  }, [connectedEdges, selectedNodeId]);

  const nodeStyle = (kind: GraphNode['kind']) => {
    switch (kind) {
      case 'evidence':
        return { stroke: '#6f8fb8', fill: '#121e30', tag: 'EVIDENCE' };
      case 'indicator':
        return { stroke: '#4ea8c4', fill: '#10222f', tag: 'INDICATOR' };
      case 'reference':
        return { stroke: '#d49b3e', fill: '#221c12', tag: 'REFERENCE' };
      case 'finding':
        return { stroke: '#3ca378', fill: '#11241e', tag: 'FINDING' };
    }
  };

  const inspectSource = (node: GraphNode) => {
    if (node.id.startsWith('EVD-')) openEvidenceModal(node.id);
    else if (node.id === 'REF-ENT-SET-03' || node.id === 'REF-URL-SET-01')
      openReferenceModal(node.id);
    else if (node.id === 'SYN-REF-204') openReferenceModal('REF-FIN-SET-02');
    else if (node.id === 'NODE-URL') openEvidenceModal('EVD-002');
    else if (node.id === 'NODE-TXN' || node.id === 'NODE-ACC') openEvidenceModal('EVD-003');
  };

  const NODE_W = 166;
  const NODE_H = 54;

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 10 · Stage: Evaluate · Provenance & Traceability Graph
          </div>
          <h1 className="screen-title">Evidence Relationship & Traceability</h1>
          <p className="screen-subtitle">
            Every analytical finding traces explicitly back to submitted source records, extracted
            indicators, and synthetic reference entries. No unsupported link implies ownership or
            guilt.
          </p>
        </div>
        <div className="row" style={{ gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${viewMode === 'graph' ? 'btn-primary' : ''}`}
            onClick={() => setViewMode('graph')}
          >
            <Network size={13} />
            Provenance Graph
          </button>
          <button
            type="button"
            className={`btn btn-sm ${viewMode === 'matrix' ? 'btn-primary' : ''}`}
            onClick={() => setViewMode('matrix')}
          >
            <GitCommitHorizontal size={13} />
            Linked Matrix
          </button>
        </div>
      </div>

      {/* Column Legend */}
      <div className="row-wrap" style={{ gap: 14, fontSize: 11.5 }}>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#121e30', border: '1.5px solid #6f8fb8' }} />
          Original Evidence (EVD-001..003)
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#10222f', border: '1.5px solid #4ea8c4' }} />
          Extracted Indicators
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#221c12', border: '1.5px solid #d49b3e' }} />
          Synthetic Reference Records
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#11241e', border: '1.5px solid #3ca378' }} />
          Findings (FND-001..004)
        </span>
        <span className="muted mono" style={{ fontSize: 10.5, marginLeft: 'auto' }}>
          Click any node or edge to inspect
        </span>
      </div>

      {viewMode === 'graph' ? (
        <div className="graph-container">
          <svg
            className="graph-svg"
            viewBox="0 0 980 475"
            role="img"
            aria-label="Evidence relationship and traceability diagram"
          >
            <defs>
              <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#3a506e" />
              </marker>
              <marker id="arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#4a8fe7" />
              </marker>
              <marker id="arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#d49b3e" />
              </marker>
            </defs>

            {/* Column Headers */}
            {[
              { x: 90, label: '1. SOURCE EVIDENCE' },
              { x: 340, label: '2. EXTRACTED INDICATORS' },
              { x: 605, label: '3. REFERENCE DATASETS' },
              { x: 855, label: '4. FINDINGS' },
            ].map((col) => (
              <text
                key={col.label}
                x={col.x}
                y={26}
                textAnchor="middle"
                fill="#6f829c"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                letterSpacing="0.08em"
              >
                {col.label}
              </text>
            ))}

            {/* Edges */}
            {GRAPH_EDGES.map((edge) => {
              const from = nodeMap[edge.from];
              const to = nodeMap[edge.to];
              if (!from || !to) return null;
              const isActive =
                edge.id === selectedEdgeId ||
                edge.from === selectedNodeId ||
                edge.to === selectedNodeId;
              const isCorr = edge.kind === 'correlates';

              const x1 = from.x + NODE_W / 2;
              const y1 = from.y;
              const x2 = to.x - NODE_W / 2;
              const y2 = to.y;
              const mx = (x1 + x2) / 2;

              const stroke = isActive
                ? isCorr
                  ? '#d49b3e'
                  : '#4a8fe7'
                : '#273852';
              const marker = isActive
                ? isCorr
                  ? 'url(#arrow-amber)'
                  : 'url(#arrow-accent)'
                : 'url(#arrow-muted)';

              return (
                <g
                  key={edge.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedEdgeId(edge.id)}
                >
                  <path
                    d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={isActive ? 2.2 : 1.3}
                    strokeDasharray={isCorr ? '5 4' : undefined}
                    opacity={isActive ? 1 : 0.45}
                    markerEnd={marker}
                  />
                  {isActive && (() => {
                    const pillW = Math.min(Math.max(edge.label.length * 5.6 + 10, 48), Math.max(48, x2 - x1 - 6));
                    const ly = (y1 + y2) / 2;
                    return (
                      <g>
                        <rect
                          x={mx - pillW / 2}
                          y={ly - 8}
                          width={pillW}
                          height={16}
                          rx={3}
                          fill="#0d1522"
                          stroke={stroke}
                          strokeWidth={0.9}
                        />
                        <text
                          x={mx}
                          y={ly + 3}
                          textAnchor="middle"
                          fill={isCorr ? '#f0be6a' : '#a8cbf8'}
                          fontSize="8"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {edge.label}
                        </text>
                      </g>
                    );
                  })()}
                </g>
              );
            })}

            {/* Nodes */}
            {GRAPH_NODES.map((node) => {
              const st = nodeStyle(node.kind);
              const isSelected = node.id === selectedNodeId;
              const isConnected = connectedNodeIds.has(node.id);
              const rx = node.x - NODE_W / 2;
              const ry = node.y - NODE_H / 2;

              return (
                <g
                  key={node.id}
                  className="graph-node"
                  opacity={isConnected ? 1 : 0.35}
                  onClick={() => {
                    setSelectedNodeId(node.id);
                    setSelectedEdgeId(null);
                  }}
                >
                  <rect
                    x={rx}
                    y={ry}
                    width={NODE_W}
                    height={NODE_H}
                    rx={4}
                    fill={st.fill}
                    stroke={isSelected ? '#e6edf6' : st.stroke}
                    strokeWidth={isSelected ? 2.2 : 1.2}
                  />
                  <text
                    x={node.x}
                    y={node.y - 6}
                    textAnchor="middle"
                    fill="#e6edf6"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {node.label.length > 22 ? `${node.label.slice(0, 20)}…` : node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 12}
                    textAnchor="middle"
                    fill="#95a8c4"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Finding-to-Evidence Traceability Matrix</h2>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Finding</th>
                  <th>Classification</th>
                  <th>Evidence IDs</th>
                  <th>Reference Datasets</th>
                  <th>Operation</th>
                  <th>Inspect</th>
                </tr>
              </thead>
              <tbody>
                {FINDINGS_DATA.map((f) => (
                  <tr
                    key={f.id}
                    className={`clickable ${selectedNodeId === f.id ? 'selected-row' : ''}`}
                    onClick={() => setSelectedNodeId(f.id)}
                  >
                    <td>
                      <div className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                        {f.id}
                      </div>
                      <div style={{ color: 'var(--text-primary)', fontSize: 12 }}>{f.title}</div>
                    </td>
                    <td>
                      <ReliabilityBadge category={f.category} short />
                    </td>
                    <td className="mono">{f.evidenceIds.join(', ')}</td>
                    <td className="mono">{f.referenceIds.join(', ') || '—'}</td>
                    <td className="mono" style={{ fontSize: 11.5 }}>{f.operationCode}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedNodeId(f.id);
                          setViewMode('graph');
                        }}
                      >
                        Focus Graph
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inspector Panel */}
      <div className="grid-asymmetric-left">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h3 className="panel-title">
              Selected Node Inspector — {selectedNode.label}
            </h3>
            <ReliabilityBadge category={selectedNode.category} short />
          </div>
          <div className="panel-body stack-sm">
            <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>
              {selectedNode.description}
            </div>
            {selectedNode.sourceRef && (
              <div className="mono muted" style={{ fontSize: 11 }}>
                Source Ref: {selectedNode.sourceRef}
              </div>
            )}
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              {selectedNode.kind !== 'finding' && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => inspectSource(selectedNode)}
                >
                  <Eye size={12} />
                  Open Source / Reference Record
                </button>
              )}
              {selectedNode.kind === 'finding' &&
                FINDINGS_DATA.find((f) => f.id === selectedNode.id)?.evidenceIds.map((evId) => (
                  <button
                    key={evId}
                    type="button"
                    className="btn btn-sm"
                    onClick={() => openEvidenceModal(evId)}
                  >
                    <Eye size={12} />
                    Open {evId}
                  </button>
                ))}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              {selectedEdge ? `Selected Link (${selectedEdge.id})` : 'Connected Provenance Links'}
            </h3>
            <span className="mono muted" style={{ fontSize: 10 }}>
              {connectedEdges.length} LINKS
            </span>
          </div>
          <div className="panel-body-compact stack-sm">
            {selectedEdge && (
              <div
                style={{
                  padding: '9px 11px',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12,
                }}
              >
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--accent)', marginBottom: 3 }}>
                  {selectedEdge.from} → {selectedEdge.to} · {selectedEdge.operationCode}
                </div>
                <div style={{ color: 'var(--text-primary)' }}>{selectedEdge.explanation}</div>
                {selectedEdge.caution && (
                  <div style={{ color: '#f0be6a', marginTop: 4, fontSize: 11.5 }}>
                    Caution: {selectedEdge.caution}
                  </div>
                )}
              </div>
            )}
            {connectedEdges.map((edge) => (
              <button
                key={edge.id}
                type="button"
                onClick={() => setSelectedEdgeId(edge.id)}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  background:
                    edge.id === selectedEdgeId ? 'var(--bg-hover)' : 'var(--bg-panel-subtle)',
                  border: `1px solid ${
                    edge.kind === 'correlates'
                      ? 'var(--status-amber-border)'
                      : 'var(--border-subtle)'
                  }`,
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                <div className="row-between">
                  <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-primary)' }}>
                    {edge.from} → {edge.to}
                  </span>
                  <span className="mono muted" style={{ fontSize: 10 }}>
                    {edge.label}
                  </span>
                </div>
                <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>
                  {edge.explanation}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="callout callout-amber">
        <AlertTriangle size={15} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 12 }}>
          <strong>Graph Semantics &amp; Corroboration Rule:</strong> Dashed amber lines denote{' '}
          <em>potential correlations</em> requiring independent corroboration. Multiple copies or
          restatements of the same complainant source (e.g. EVD-001 citing EVD-003) are{' '}
          <strong>not</strong> treated as independent corroboration. No link asserts that{' '}
          <span className="mono">acme-bank-support.test</span> and{' '}
          <span className="mono">ACC-DEMO-002</span> share common ownership.
        </div>
      </div>

      {/* Claim -> Evidence -> Reasoning -> Limitations deep-dive */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            Detailed Finding Traceability (Claim → Evidence → Reasoning → Limitations)
          </h3>
          <span className="mono muted" style={{ fontSize: 10 }}>
            {FINDINGS_DATA.length} FINDINGS
          </span>
        </div>
        <div className="panel-body stack-md">
          {FINDINGS_DATA.map((f) => (
            <div key={f.id} className="cer-card">
              <div className="cer-head">
                <div className="row-wrap" style={{ gap: 8 }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {f.id}
                  </span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{f.title}</span>
                  <ReliabilityBadge category={f.category} short />
                </div>
                <span className="mono muted" style={{ fontSize: 10.5 }}>
                  {f.validationStatus}
                </span>
              </div>
              <div className="cer-grid">
                <div>
                  <div className="cer-block-label">Claim &amp; Supporting IDs</div>
                  <p className="cer-block-text" style={{ color: 'var(--text-primary)' }}>
                    {f.claim}
                    <br />
                    <span className="mono" style={{ color: 'var(--accent)', fontSize: 11.5 }}>
                      Evidence/Refs: {[...f.evidenceIds, ...f.referenceIds].join(', ')} ({f.operationCode})
                    </span>
                  </p>
                </div>
                <div>
                  <div className="cer-block-label">Reasoning</div>
                  <p className="cer-block-text">{f.reasoning}</p>
                </div>
                <div>
                  <div className="cer-block-label">Contradictions &amp; Alternatives</div>
                  <p className="cer-block-text">
                    <strong>Contradictions:</strong> {f.contradictions}
                    <br />
                    <strong>Alternatives:</strong> {f.alternativeExplanations}
                  </p>
                </div>
                <div>
                  <div className="cer-block-label">Missing Info &amp; Limitations</div>
                  <p className="cer-block-text" style={{ color: '#e6c280' }}>
                    <strong>Missing:</strong> {f.missingInfo}
                    <br />
                    <strong>Limit:</strong> {f.limitations}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ActionBar
        backLabel="Evidence Register"
        onBack={() => navigate('evidence_register')}
        summaryText="All findings traced back to explicit source records and operations."
        primaryLabel="Generate Draft Investigation Dossier"
        onPrimary={() => navigate('dossier')}
      />
    </div>
  );
}
