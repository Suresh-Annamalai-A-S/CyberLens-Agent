import { useMemo, useState } from 'react';
import { AlertTriangle, Eye, Network, ShieldAlert } from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import {
  SCAM_NETWORK_EDGES,
  SCAM_NETWORK_NODES,
  type NetworkEdge,
  type NetworkNode,
} from '../data/cyberlensData';
import { useInvestigation } from '../state/InvestigationContext';

export function ScamNetworkScreen() {
  const { navigate, openEvidenceModal, openReferenceModal } = useInvestigation();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('NET-ACC-002');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>('NE-4');

  const nodeMap = useMemo(() => {
    const map: Record<string, NetworkNode> = {};
    for (const n of SCAM_NETWORK_NODES) map[n.id] = n;
    return map;
  }, []);

  const selectedNode = nodeMap[selectedNodeId] || SCAM_NETWORK_NODES[0];
  const selectedEdge: NetworkEdge | undefined = selectedEdgeId
    ? SCAM_NETWORK_EDGES.find((e) => e.id === selectedEdgeId)
    : undefined;

  const connectedEdges = useMemo(
    () =>
      SCAM_NETWORK_EDGES.filter(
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

  const nodeColors = (kind: NetworkNode['kind']) => {
    switch (kind) {
      case 'complaint':
        return { fill: '#121e30', stroke: '#4a8fe7' };
      case 'website':
        return { fill: '#11241e', stroke: '#3ca378' };
      case 'restricted':
        return { fill: '#261519', stroke: '#c95b5b' };
      case 'payment':
        return { fill: '#221c12', stroke: '#d49b3e' };
      case 'indicator':
        return { fill: '#161f2c', stroke: '#6f829c' };
    }
  };

  const inspectRef = (ref: string) => {
    if (ref.includes('EVD-003')) openEvidenceModal('EVD-003');
    else if (ref.includes('EVD-002')) openEvidenceModal('EVD-002');
    else if (ref.includes('EVD-001')) openEvidenceModal('EVD-001');
    else if (ref.includes('REF-FIN-SET-02') || ref.includes('SYN-REF-204'))
      openReferenceModal('REF-FIN-SET-02');
    else if (ref.includes('REF-ENT-SET-03')) openReferenceModal('REF-ENT-SET-03');
    else if (ref.includes('RSK-001')) navigate('risk_scoring');
    else if (ref.includes('INT-')) navigate('intel_queue');
  };

  const NODE_W = 192;
  const NODE_H = 56;

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            DI-01 · Digital Intelligence Analysis · Evidence-Driven Graph
          </div>
          <h1 className="screen-title">Scam Network Mapping</h1>
          <p className="screen-subtitle">
            Maps only documented relationships supported by exact records across websites,
            payment references, and prior alerts. Unlinked records remain intentionally separated
            so the graph never implies unsupported connections.
          </p>
        </div>
        <span className="badge badge-correlation">
          <Network size={12} /> Shared Lead ≠ Guilt
        </span>
      </div>

      {/* Legend */}
      <div className="row-wrap" style={{ gap: 14, fontSize: 11.5 }}>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#121e30', border: '1.5px solid #4a8fe7' }} />
          Complaint / Prior Record
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#261519', border: '1.5px solid #c95b5b' }} />
          Restricted Site (Not Bypassed)
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#221c12', border: '1.5px solid #d49b3e' }} />
          Payment / Account Ref
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#11241e', border: '1.5px solid #3ca378' }} />
          Official Baseline
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 18, height: 2, background: '#d49b3e' }} />
          Exact Key Match
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 18, height: 0, borderTop: '2px dashed #6f829c' }} />
          Mention / Unlinked
        </span>
      </div>

      {/* Interactive SVG Graph */}
      <div className="graph-container">
        <svg
          className="graph-svg"
          viewBox="0 0 920 480"
          role="img"
          aria-label="Evidence-driven scam network map"
        >
          <defs>
            <marker id="net-arr-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#3a506e" />
            </marker>
            <marker id="net-arr-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#d49b3e" />
            </marker>
            <marker id="net-arr-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#4a8fe7" />
            </marker>
          </defs>

          {/* Column labels */}
          {[
            { x: 110, text: '1. COMPLAINTS & ALERTS' },
            { x: 430, text: '2. SITES & INDICATORS' },
            { x: 760, text: '3. BASELINE & TRANSFERS' },
          ].map((col) => (
            <text
              key={col.text}
              x={col.x}
              y={24}
              textAnchor="middle"
              fill="#6f829c"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
              letterSpacing="0.08em"
            >
              {col.text}
            </text>
          ))}

          {/* Explicit separation line for unlinked digest */}
          <line
            x1="24"
            y1="365"
            x2="896"
            y2="365"
            stroke="#243248"
            strokeDasharray="6 5"
          />
          <text
            x="890"
            y="357"
            textAnchor="end"
            fill="#6f829c"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            SEPARATE UNCORROBORATED RECORD — NO SHARED TECHNICAL KEY TO TNCCW-DEMO-001
          </text>

          {/* Edges */}
          {SCAM_NETWORK_EDGES.map((edge) => {
            const from = nodeMap[edge.from];
            const to = nodeMap[edge.to];
            if (!from || !to) return null;
            const isActive =
              edge.id === selectedEdgeId ||
              edge.from === selectedNodeId ||
              edge.to === selectedNodeId;
            const isExact = edge.strength === 'exact_match';
            const isDash = edge.strength === 'possible_assoc' || edge.strength === 'mismatch';

            const x1 = from.x + NODE_W / 2;
            const y1 = from.y;
            const x2 = to.x - NODE_W / 2;
            const y2 = to.y;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;

            const stroke = isActive
              ? isExact
                ? '#d49b3e'
                : edge.strength === 'mismatch'
                  ? '#c95b5b'
                  : '#4a8fe7'
              : isExact
                ? '#7d5f2b'
                : '#273852';
            const marker = isActive
              ? isExact
                ? 'url(#net-arr-amber)'
                : 'url(#net-arr-blue)'
              : 'url(#net-arr-muted)';

            const pillW = Math.min(Math.max(edge.label.length * 5.6 + 12, 68), Math.max(68, x2 - x1 - 12));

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
                  strokeWidth={isActive ? 2.4 : 1.5}
                  strokeDasharray={isDash ? '5 4' : undefined}
                  opacity={isActive ? 1 : 0.6}
                  markerEnd={marker}
                />
                <rect
                  x={mx - pillW / 2}
                  y={my - 8.5}
                  width={pillW}
                  height={17}
                  rx={3}
                  fill="#0d1522"
                  stroke={stroke}
                  strokeWidth={isActive ? 1.1 : 0.8}
                />
                <text
                  x={mx}
                  y={my + 3}
                  textAnchor="middle"
                  fill={isExact ? '#f0be6a' : '#b7cbe6'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {SCAM_NETWORK_NODES.map((node) => {
            const c = nodeColors(node.kind);
            const isSel = node.id === selectedNodeId;
            const isConn = connectedNodeIds.has(node.id);
            return (
              <g
                key={node.id}
                className="graph-node"
                opacity={isConn ? 1 : 0.42}
                onClick={() => {
                  setSelectedNodeId(node.id);
                  setSelectedEdgeId(null);
                }}
              >
                <rect
                  x={node.x - NODE_W / 2}
                  y={node.y - NODE_H / 2}
                  width={NODE_W}
                  height={NODE_H}
                  rx={4}
                  fill={c.fill}
                  stroke={isSel ? '#e6edf6' : c.stroke}
                  strokeWidth={isSel ? 2.2 : 1.3}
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
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 12}
                  textAnchor="middle"
                  fill="#9cb0cc"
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

      {/* Node + Edge Inspectors */}
      <div className="grid-asymmetric-left">
        <div className="panel panel-accent">
          <div className="panel-header">
            <h3 className="panel-title">Node Inspector — {selectedNode.label}</h3>
            <ReliabilityBadge category={selectedNode.category} short />
          </div>
          <div className="panel-body stack-sm">
            <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
              {selectedNode.description}
            </div>
            <div className="mono muted" style={{ fontSize: 11 }}>
              Supporting Records: {selectedNode.sourceRefs.join(' · ')}
            </div>
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              {selectedNode.sourceRefs.slice(0, 3).map((ref) => (
                <button
                  key={ref}
                  type="button"
                  className="btn btn-sm"
                  onClick={() => inspectRef(ref)}
                >
                  <Eye size={12} /> Open {ref}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              {selectedEdge ? `Relationship Basis (${selectedEdge.id})` : 'Connected Links'}
            </h3>
          </div>
          <div className="panel-body-compact stack-sm">
            {selectedEdge ? (
              <div
                style={{
                  padding: '10px 12px',
                  background: 'var(--bg-input)',
                  border: `1px solid ${
                    selectedEdge.strength === 'exact_match'
                      ? 'var(--status-amber-border)'
                      : 'var(--border-default)'
                  }`,
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12,
                }}
              >
                <div className="mono" style={{ fontSize: 10.5, color: '#f0be6a', marginBottom: 4 }}>
                  {selectedEdge.label} · Refs: {selectedEdge.sourceRefs.join(', ')}
                </div>
                <div style={{ color: 'var(--text-primary)', marginBottom: 6 }}>
                  {selectedEdge.explanation}
                </div>
                <div style={{ color: '#e6c280', fontSize: 11.5 }}>
                  <strong>Limitation:</strong> {selectedEdge.limitation}
                </div>
              </div>
            ) : null}
            {connectedEdges.map((edge) => (
              <button
                key={edge.id}
                type="button"
                onClick={() => setSelectedEdgeId(edge.id)}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  background:
                    edge.id === selectedEdgeId ? 'var(--accent-soft)' : 'var(--bg-panel-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  fontSize: 11.5,
                }}
              >
                <div className="row-between">
                  <span className="mono" style={{ color: 'var(--text-primary)' }}>
                    {edge.id} · {edge.label}
                  </span>
                  <span className="mono muted" style={{ fontSize: 10 }}>
                    {edge.strength.replace('_', ' ')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="callout callout-amber">
        {selectedNode.kind === 'restricted' ? (
          <ShieldAlert size={16} color="var(--status-red)" style={{ flexShrink: 0, marginTop: 2 }} />
        ) : (
          <AlertTriangle size={16} color="var(--status-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        )}
        <div style={{ fontSize: 12 }}>
          <strong>Evidence-Driven Boundary:</strong> Every line above cites an explicit source
          record. Sharing <span className="mono">ACC-DEMO-002</span> between{' '}
          <span className="mono">TNCCW-DEMO-001</span> and{' '}
          <span className="mono">PRIOR-SYN-089</span> is a potential lead — NOT proof of common
          ownership, coordination, or guilt.
        </div>
      </div>

      <ActionBar
        backLabel="Website Risk Scoring"
        onBack={() => navigate('risk_scoring')}
        summaryText="Compare TNCCW-DEMO-001 against prior synthetic complaints without auto-merging."
        primaryLabel="Open Duplicate Detection"
        onPrimary={() => navigate('duplicate_detection')}
      />
    </div>
  );
}
