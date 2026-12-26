import type { DuplicateReviewStatus, ReliabilityCategory } from '../types/investigation';

/**
 * CyberLens AI — Synthetic data for:
 *  - Intelligent Website Risk Scoring (explainable, observed vs. inferred)
 *  - Scam Network Mapping (evidence-driven, no unsupported links)
 *  - Automatic Duplicate Complaint Detection (never auto-merges)
 *  - Access Restriction records (CAPTCHA / Cloudflare / Login never bypassed)
 *  - Concept, 4 principles, 6-step workflow, and Implemented vs Simulated vs Proposed matrix
 *
 * Consistent with TNCCW-DEMO-001 (EVD-001..003, acme-bank-support.test,
 * acme-bank.test, ACC-DEMO-001, ACC-DEMO-002, SYN-REF-204, PRIOR-SYN-089).
 */

export interface RiskFactor {
  id: string;
  factor: string;
  evidenceType: 'Observed Fact' | 'Inferred Risk Signal' | 'Unavailable Data';
  impact: 'High Review Weight' | 'Moderate Weight' | 'Low / Neutral' | 'Indeterminate';
  points: number | null; // null when unavailable
  maxPoints: number;
  finding: string;
  rationale: string;
  source: string;
  timestamp: string;
}

export interface WebsiteRiskAssessment {
  id: string;
  domain: string;
  linkedIncidentRef: string;
  priorityTier: 'High Review Priority' | 'Low / Insufficient Data';
  computedScore: number | null;
  availableMaxScore: number;
  summary: string;
  accessRestriction: {
    status: 'Restricted — Not Bypassed' | 'Passive Review Only — Not Probed';
    detail: string;
  };
  uncertaintyNote: string;
  caveat: string;
  factors: RiskFactor[];
}

export const WEBSITE_RISK_ASSESSMENTS: WebsiteRiskAssessment[] = [
  {
    id: 'RSK-001',
    domain: 'acme-bank-support.test',
    linkedIncidentRef: 'TNCCW-DEMO-001',
    priorityTier: 'High Review Priority',
    computedScore: 68,
    availableMaxScore: 80, // 20 pts unavailable (domain registration recency)
    summary:
      'Prioritised for officer review based on official-domain mismatch, advisory report receipt, and visual brand impersonation observed in EVD-002. Score excludes 20 unavailable points (registration age not accessible in offline demo).',
    accessRestriction: {
      status: 'Restricted — Not Bypassed',
      detail:
        'Simulated passive record notes an interactive challenge gate (CAPTCHA / Cloudflare-style interstitial) when lawful direct view was previously attempted. CyberLens AI logs the restriction and NEVER attempts to bypass it.',
    },
    uncertaintyNote:
      '20 of 100 possible assessment points are indeterminate because real-time domain registration recency (WHOIS) is not queried in this offline prototype.',
    caveat:
      'Risk score supports human triage and prioritisation ONLY. It is NOT proof of criminal activity, operator identity, or guilt.',
    factors: [
      {
        id: 'RF-1',
        factor: 'Official Institution Domain Mismatch',
        evidenceType: 'Observed Fact',
        impact: 'High Review Weight',
        points: 28,
        maxPoints: 30,
        finding: 'acme-bank-support.test ≠ acme-bank.test',
        rationale:
          'Candidate URL uses ACME Bank visual branding in submitted screenshot EVD-002 while differing from the official baseline domain recorded in REF-ENT-SET-03.',
        source: 'EVD-002 · REF-ENT-SET-03 (INT-2026-104)',
        timestamp: '15 May 2026, 10:42 IST (Sim)',
      },
      {
        id: 'RF-2',
        factor: 'Approved Threat-Intelligence Watchlist Check',
        evidenceType: 'Observed Fact',
        impact: 'Low / Neutral',
        points: 0,
        maxPoints: 20,
        finding: '0 exact matches in REF-URL-SET-01',
        rationale:
          'No prior exact watchlist match found across 4 synthetic entries. Absence of a match contributes 0 risk points and does NOT certify safety.',
        source: 'OP-URL-001 · REF-URL-SET-01',
        timestamp: '15 May 2026, 10:50 IST (Sim)',
      },
      {
        id: 'RF-3',
        factor: 'Approved Advisory Reputation Report',
        evidenceType: 'Inferred Risk Signal',
        impact: 'High Review Weight',
        points: 25,
        maxPoints: 25,
        finding: 'Flagged in synthetic banking liaison bulletin (INT-2026-101)',
        rationale:
          'Prior advisory mention elevates review urgency. Treated as an unverified external lead requiring corroboration against independent records.',
        source: 'INT-2026-101 (Approved Advisory Feed — Sim)',
        timestamp: '15 May 2026, 09:40 IST (Sim)',
      },
      {
        id: 'RF-4',
        factor: 'Suspicious Redirect / Lure Context',
        evidenceType: 'Inferred Risk Signal',
        impact: 'Moderate Weight',
        points: 15,
        maxPoints: 15,
        finding: 'Reported KYC urgency prompt in EVD-001 §2 / EVD-002',
        rationale:
          'Submitted narrative describes urgent suspension wording leading directly to a login prompt. No live HTTP redirect trace was executed.',
        source: 'EVD-001 §2 · EVD-002',
        timestamp: '15 May 2026, 10:22 IST (Sim)',
      },
      {
        id: 'RF-5',
        factor: 'Domain Registration Recency (WHOIS)',
        evidenceType: 'Unavailable Data',
        impact: 'Indeterminate',
        points: null,
        maxPoints: 20,
        finding: 'Unavailable — no external WHOIS lookup in prototype',
        rationale:
          'Newly registered domains often carry elevated review priority, but live lookup services are intentionally disconnected in this synthetic demo.',
        source: 'Offline Boundary (Future Lawful Lookup)',
        timestamp: 'Not queried',
      },
    ],
  },
  {
    id: 'RSK-002',
    domain: 'reward-claim-demo.test',
    linkedIncidentRef: 'BULL-SYN-044',
    priorityTier: 'Low / Insufficient Data',
    computedScore: 12,
    availableMaxScore: 55,
    summary:
      'Single uncorroborated bulletin mention without screenshots, message headers, or linked financial transfer. Held at low review priority until independent supporting evidence is supplied.',
    accessRestriction: {
      status: 'Passive Review Only — Not Probed',
      detail:
        'Not inspected directly. Insufficient evidentiary basis to justify active inspection; only passive approved bulletin metadata reviewed.',
    },
    uncertaintyNote:
      '45 of 100 possible points are unavailable due to missing screenshots, missing baseline institution, and no WHOIS lookup.',
    caveat:
      'Low assessed score reflects insufficient evidence — NOT confirmation that the domain is harmless.',
    factors: [
      {
        id: 'RF-21',
        factor: 'Approved Awareness Bulletin Mention',
        evidenceType: 'Inferred Risk Signal',
        impact: 'Low / Neutral',
        points: 12,
        maxPoints: 25,
        finding: 'Uncorroborated text mention (INT-2026-105)',
        rationale:
          'Single mention of a reward lure without attached evidence or complainant statement.',
        source: 'INT-2026-105',
        timestamp: '13 May 2026, 12:10 IST (Sim)',
      },
      {
        id: 'RF-22',
        factor: 'Institution Baseline Comparison',
        evidenceType: 'Unavailable Data',
        impact: 'Indeterminate',
        points: null,
        maxPoints: 30,
        finding: 'No impersonated institution identified',
        rationale: 'Cannot perform official domain mismatch check without a named entity.',
        source: 'Missing source field',
        timestamp: 'Not applicable',
      },
      {
        id: 'RF-23',
        factor: 'Watchlist & Domain Registration Recency',
        evidenceType: 'Unavailable Data',
        impact: 'Indeterminate',
        points: null,
        maxPoints: 45,
        finding: 'Not queried in offline prototype',
        rationale: 'External lookups are disabled; held pending corroborating reports.',
        source: 'Offline Boundary',
        timestamp: 'Not queried',
      },
    ],
  },
];

export interface NetworkNode {
  id: string;
  label: string;
  sublabel: string;
  kind: 'complaint' | 'website' | 'indicator' | 'payment' | 'restricted';
  x: number;
  y: number;
  description: string;
  sourceRefs: string[];
  category: ReliabilityCategory;
}

export interface NetworkEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  strength: 'exact_match' | 'documented' | 'mismatch' | 'possible_assoc' | 'restricted';
  explanation: string;
  limitation: string;
  sourceRefs: string[];
}

export const SCAM_NETWORK_NODES: NetworkNode[] = [
  // Left: Complaints & Advisories
  {
    id: 'NET-CMP-001',
    label: 'TNCCW-DEMO-001',
    sublabel: 'Incoming Complaint',
    kind: 'complaint',
    x: 110,
    y: 120,
    description:
      'Active fictional complaint filed 15 May 2026 reporting acme-bank-support.test lure and ₹50,000 transfer TXN-DEMO-88412.',
    sourceRefs: ['EVD-001', 'EVD-002', 'EVD-003'],
    category: 'source_information',
  },
  {
    id: 'NET-CMP-089',
    label: 'PRIOR-SYN-089',
    sublabel: 'Prior Alert (09 May)',
    kind: 'complaint',
    x: 110,
    y: 295,
    description:
      'Earlier synthetic suspicious-transaction record (SYN-REF-204) logged 5 days prior to TXN-DEMO-88412.',
    sourceRefs: ['REF-FIN-SET-02', 'SYN-REF-204', 'INT-2026-103'],
    category: 'potential_correlation',
  },
  {
    id: 'NET-DIG-221',
    label: 'DIGEST-SYN-221',
    sublabel: 'Unverified Digest',
    kind: 'complaint',
    x: 110,
    y: 425,
    description:
      'Separate anonymised digest mentioning urgent KYC phrasing and email kyc-alert@acme-verify-demo.test. NOT linked to TNCCW-DEMO-001.',
    sourceRefs: ['INT-2026-102'],
    category: 'unresolved_information',
  },
  // Middle: Websites & Digital Indicators
  {
    id: 'NET-URL-FAKE',
    label: 'acme-bank-support.test',
    sublabel: 'Candidate Site (Restricted)',
    kind: 'restricted',
    x: 430,
    y: 80,
    description:
      'Candidate URL reported in EVD-001/002 and INT-2026-101. Watchlist: 0 exact matches. Direct access restricted (CAPTCHA/Cloudflare noted — NOT bypassed).',
    sourceRefs: ['EVD-001 §2', 'EVD-002', 'INT-2026-101', 'RSK-001'],
    category: 'candidate_indicator',
  },
  {
    id: 'NET-URL-REAL',
    label: 'acme-bank.test',
    sublabel: 'Official Baseline',
    kind: 'website',
    x: 760,
    y: 80,
    description:
      'Official synthetic domain baseline for fictional ACME Bank recorded in REF-ENT-SET-03.',
    sourceRefs: ['REF-ENT-SET-03', 'INT-2026-104'],
    category: 'deterministically_validated',
  },
  {
    id: 'NET-ACC-002',
    label: 'ACC-DEMO-002',
    sublabel: 'Beneficiary Ref',
    kind: 'payment',
    x: 430,
    y: 235,
    description:
      'Synthetic beneficiary account reference receiving ₹50,000 (TXN-DEMO-88412) and appearing in prior alert SYN-REF-204. Ownership NOT established.',
    sourceRefs: ['EVD-003 Row 2', 'REF-FIN-SET-02', 'SYN-REF-204'],
    category: 'potential_correlation',
  },
  {
    id: 'NET-TXN-88412',
    label: 'TXN-DEMO-88412',
    sublabel: '₹50,000 · IMPS-DEMO',
    kind: 'payment',
    x: 760,
    y: 235,
    description:
      'Documented synthetic transfer from ACC-DEMO-001 to ACC-DEMO-002 on 14 May 2026 at 18:42 IST.',
    sourceRefs: ['EVD-003 Row 2', 'EVD-001 §3–§4'],
    category: 'deterministically_validated',
  },
  {
    id: 'NET-EMAIL-PH',
    label: 'kyc-alert@acme-verify...',
    sublabel: 'Email · PH-DEMO-4402',
    kind: 'indicator',
    x: 430,
    y: 425,
    description:
      'Unverified sender email and phone reference from INT-2026-102. Intentionally NOT connected to TNCCW-DEMO-001 due to lack of shared technical key.',
    sourceRefs: ['INT-2026-102'],
    category: 'unresolved_information',
  },
];

export const SCAM_NETWORK_EDGES: NetworkEdge[] = [
  {
    id: 'NE-1',
    from: 'NET-CMP-001',
    to: 'NET-URL-FAKE',
    label: 'Reports URL',
    strength: 'documented',
    explanation: 'Complaint EVD-001 §2 and screenshot EVD-002 cite acme-bank-support.test.',
    limitation: 'Complainant-supplied evidence; registrar and hosting operator unknown.',
    sourceRefs: ['EVD-001 §2', 'EVD-002'],
  },
  {
    id: 'NE-2',
    from: 'NET-URL-FAKE',
    to: 'NET-URL-REAL',
    label: 'Domain ≠ Baseline',
    strength: 'mismatch',
    explanation: 'Exact string comparison confirms acme-bank-support.test does not match official domain acme-bank.test.',
    limitation: 'Mismatch does not identify who registered or operated the candidate site.',
    sourceRefs: ['REF-ENT-SET-03', 'INT-2026-104'],
  },
  {
    id: 'NE-3',
    from: 'NET-CMP-001',
    to: 'NET-ACC-002',
    label: 'Transfer Ref',
    strength: 'documented',
    explanation: 'Submitted CSV EVD-003 records transfer from ACC-DEMO-001 to ACC-DEMO-002.',
    limitation: 'Does not establish who initiated or controlled either account.',
    sourceRefs: ['EVD-003 Row 2'],
  },
  {
    id: 'NE-4',
    from: 'NET-CMP-089',
    to: 'NET-ACC-002',
    label: 'EXACT KEY MATCH',
    strength: 'exact_match',
    explanation: 'Prior alert SYN-REF-204 (PRIOR-SYN-089, 09 May 2026) shares exact synthetic account reference ACC-DEMO-002.',
    limitation: 'Shared reference is an investigative lead ONLY — NOT proof of common ownership, coordination, or guilt.',
    sourceRefs: ['REF-FIN-SET-02', 'SYN-REF-204', 'INT-2026-103'],
  },
  {
    id: 'NE-5',
    from: 'NET-ACC-002',
    to: 'NET-TXN-88412',
    label: 'Beneficiary Of',
    strength: 'documented',
    explanation: 'Transaction reference TXN-DEMO-88412 identifies ACC-DEMO-002 as beneficiary of ₹50,000.',
    limitation: 'Requires certified core-banking statements for settlement & KYC verification.',
    sourceRefs: ['EVD-003 Row 2'],
  },
  {
    id: 'NE-6',
    from: 'NET-DIG-221',
    to: 'NET-EMAIL-PH',
    label: 'Source Mention',
    strength: 'possible_assoc',
    explanation: 'Digest INT-2026-102 mentions email kyc-alert@acme-verify-demo.test and PH-DEMO-4402.',
    limitation: 'No technical link ties INT-2026-102 to TNCCW-DEMO-001; intentionally kept disconnected above.',
    sourceRefs: ['INT-2026-102'],
  },
];

export interface DuplicateCandidate {
  id: string;
  referenceId: string;
  date: string;
  summary: string;
  matchingFields: { field: string; value: string; matchType: 'Exact Match' | 'Thematic Only' | 'No Match' }[];
  similarityNote: string;
  contradictionsOrMissing: string;
  sourceRef: string;
  defaultStatus: DuplicateReviewStatus;
}

export const DUPLICATE_CANDIDATES: DuplicateCandidate[] = [
  {
    id: 'DUP-001',
    referenceId: 'PRIOR-SYN-089',
    date: '09 May 2026',
    summary:
      'Prior reported suspicious financial transaction referencing beneficiary account ACC-DEMO-002 (SYN-REF-204).',
    matchingFields: [
      { field: 'Account / Payment Ref', value: 'ACC-DEMO-002', matchType: 'Exact Match' },
      { field: 'Website Address (URL)', value: 'Not recorded in alert', matchType: 'No Match' },
      { field: 'UPI Identifier', value: 'Not present', matchType: 'No Match' },
      { field: 'Phone / Email', value: 'Not present', matchType: 'No Match' },
      { field: 'Transaction Ref', value: 'Different (PRIOR-SYN-089 vs TXN-DEMO-88412)', matchType: 'No Match' },
    ],
    similarityNote:
      'Exact match on synthetic beneficiary reference ACC-DEMO-002 five days prior to TNCCW-DEMO-001. Warrants authorised cross-case review — NOT automatic merging.',
    contradictionsOrMissing:
      'No URL, complainant statement, KYC holder name, or device telemetry is attached to PRIOR-SYN-089. Same recipient ref does not prove same perpetrator.',
    sourceRef: 'REF-FIN-SET-02 / SYN-REF-204 · INT-2026-103',
    defaultStatus: 'related_lead',
  },
  {
    id: 'DUP-002',
    referenceId: 'DIGEST-SYN-221',
    date: '14 May 2026',
    summary:
      'Anonymised phishing digest describing urgent KYC wording using email kyc-alert@acme-verify-demo.test and phone ref PH-DEMO-4402.',
    matchingFields: [
      { field: 'Account / Payment Ref', value: 'Not recorded', matchType: 'No Match' },
      { field: 'Website Address (URL)', value: 'acme-verify-demo.test ≠ acme-bank-support.test', matchType: 'No Match' },
      { field: 'Email Address', value: 'kyc-alert@acme-verify-demo.test (not in EVD-001)', matchType: 'No Match' },
      { field: 'Phone Ref', value: 'PH-DEMO-4402 (not in EVD-001)', matchType: 'No Match' },
      { field: 'Narrative Theme', value: 'Urgent KYC account-suspension lure', matchType: 'Thematic Only' },
    ],
    similarityNote:
      'Only generic KYC phishing wording overlaps. Zero exact technical or financial indicators match TNCCW-DEMO-001.',
    contradictionsOrMissing:
      'Different domain spelling, no financial loss recorded, and no email headers supplied. Should remain separate unless technical linkage emerges.',
    sourceRef: 'INT-2026-102 (Approved Digest — Sim)',
    defaultStatus: 'keep_separate',
  },
  {
    id: 'DUP-003',
    referenceId: 'BULL-SYN-044',
    date: '13 May 2026',
    summary:
      'Single uncorroborated bulletin mention referencing reward-claim-demo.test and PH-DEMO-8810.',
    matchingFields: [
      { field: 'Website Address (URL)', value: 'reward-claim-demo.test (unrelated)', matchType: 'No Match' },
      { field: 'Phone Ref', value: 'PH-DEMO-8810 (not in EVD-001)', matchType: 'No Match' },
      { field: 'Account / Payment Ref', value: 'None', matchType: 'No Match' },
      { field: 'Narrative Theme', value: 'Reward claim (not KYC impersonation)', matchType: 'No Match' },
    ],
    similarityNote:
      'No overlapping technical, financial, or thematic fields with TNCCW-DEMO-001. Shown to confirm non-matching records are rejected cleanly.',
    contradictionsOrMissing:
      'Missing screenshots, complainant statement, and bank transfer data.',
    sourceRef: 'INT-2026-105 (Awareness Bulletin — Sim)',
    defaultStatus: 'keep_separate',
  },
];

export const INITIAL_DUPLICATE_REVIEWS = Object.fromEntries(
  DUPLICATE_CANDIDATES.map((d) => [d.id, d.defaultStatus])
) as Record<string, DuplicateReviewStatus>;

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Complaint Intake',
    detail:
      'Accept an authorised complaint file or structured intake record and identify candidate digital indicators such as website addresses and account references.',
  },
  {
    step: '02',
    title: 'Website Intelligence Assessment',
    detail:
      'Assess candidate websites using approved passive intelligence sources and available baseline reputation records before any permitted inspection.',
  },
  {
    step: '03',
    title: 'Website Information Review',
    detail:
      'Organise relevant, lawfully accessible website metadata and source context cleanly for authorised officer review.',
  },
  {
    step: '04',
    title: 'Access Restrictions',
    detail:
      'Explicitly record when a website cannot be inspected due to CAPTCHA, Cloudflare challenge, login wall, or other restriction. Never bypass these controls.',
  },
  {
    step: '05',
    title: 'Digital Indicator Analysis',
    detail:
      'Identify candidate payment references, URLs, emails, and transaction identifiers within authorised records using approved, non-intrusive checks.',
  },
  {
    step: '06',
    title: 'Officer Review & Reporting',
    detail:
      'Present findings, source references, limitations, and suggested next steps for officer review. Prepare editable draft reports and proposed takedown notes without auto-submitting.',
  },
];

export const FOUR_PRINCIPLES = [
  {
    name: 'Adaptive Agent',
    role: 'Context-Driven Decisions',
    where: 'DI-07 Planning · DI-09 Reassess & Pivot',
    detail:
      'Evaluates context and observed results before selecting the next permitted check — transparently explaining why it recommended or pivoted strategy.',
  },
  {
    name: 'Privacy-First Architecture',
    role: 'Confidentiality & Isolation',
    where: 'Stages 00–03 · SA-01 Audit · Local-Deploy Roadmap',
    detail:
      'Enforces simulated access controls, data minimisation, case isolation, and audit logging. Long-term architecture targets controlled local deployment; current web demo is synthetic-only.',
  },
  {
    name: 'Evidence-Linked Intelligence',
    role: 'Verifiable Provenance',
    where: 'DI-01 Network · EI-01 Register · EI-02/03 CER',
    detail:
      'Connects every graph link, risk factor, and finding back to exact complaint and evidence IDs — never showing unsupported claims.',
  },
  {
    name: 'Human Accountability',
    role: 'Officer Authority Retained',
    where: 'DI-02 Duplicates · DI-07 Gate · EI-04 Review',
    detail:
      'Keeps conclusions, duplicate merging, sensitive decisions, and external takedown requests strictly under authorised human control.',
  },
];

export const CAPABILITY_MATURITY_MATRIX = [
  {
    capability: 'Simulated Officer Access Gate (Login, MFA, Identity, RBAC)',
    status: 'Simulated',
    detail: 'Interactive client-side workflow with concealed Demo Authenticator and case denial demo. No real IAM/TOTP backend.',
  },
  {
    capability: 'Cyber Patrolling Queue, Indicator Register & Correlation Review',
    status: 'Implemented (Synthetic Data)',
    detail: 'Full UI filtering, inspection, triage, and audit logging over 5 approved fictional intelligence records.',
  },
  {
    capability: 'Scam Network Mapping (Evidence-Driven SVG Graph)',
    status: 'Implemented (Synthetic Data)',
    detail: 'Interactive node/edge provenance distinguishing exact matches, mismatches, and intentionally unlinked records.',
  },
  {
    capability: 'Explainable Website Risk Scoring & Access-Restriction Logging',
    status: 'Simulated',
    detail: 'Weighted factor breakdown distinguishing observed facts, inferred signals, unavailable WHOIS data, and CAPTCHA/Cloudflare restrictions.',
  },
  {
    capability: 'Automatic Duplicate Complaint Detection',
    status: 'Implemented (Synthetic Data)',
    detail: 'Field-level comparison against prior synthetic complaints with officer review controls (no auto-merging).',
  },
  {
    capability: 'Adaptive Investigation Loop & 12-Section Draft Dossier',
    status: 'Implemented (Simulated Ops)',
    detail: 'Deterministic approve/reject/pivot workflow, CER traceability, print stylesheet, and draft .txt export.',
  },
  {
    capability: 'Controlled Local Deployment / Air-Gapped Inference',
    status: 'Proposed Future',
    detail: 'Long-term target architecture for confidential police case data. This hosted web prototype is NOT local-only.',
  },
  {
    capability: 'Authorised Threat-Intel APIs, WHOIS & Core-Banking Integration',
    status: 'Proposed Future',
    detail: 'Requires formal institutional approvals, API credentials, and lawful statutory processes.',
  },
  {
    capability: 'CAPTCHA Bypass, Intrusion, Automated Takedown, Statutory Certs',
    status: 'Explicitly Excluded',
    detail: 'Prohibited by design. Restrictions are logged; blocking requires authorised legal orders (e.g. Sec. 69A IT Act process).',
  },
];

export const WORKFLOW_CHAIN = [
  { label: 'Complaint Intake', screenId: 'intake' as const },
  { label: 'Cyber Patrolling', screenId: 'ops_desk' as const },
  { label: 'Website Risk Score', screenId: 'risk_scoring' as const },
  { label: 'Indicator Correlation', screenId: 'indicator_register' as const },
  { label: 'Scam Network Map', screenId: 'scam_network' as const },
  { label: 'Duplicate Detection', screenId: 'duplicate_detection' as const },
  { label: 'Adaptive Investigation', screenId: 'planning' as const },
  { label: 'Evidence Validation', screenId: 'relationships' as const },
  { label: 'Officer Review', screenId: 'officer_review' as const },
  { label: 'Draft Report', screenId: 'dossier' as const },
];
