import type {
  AccessCaseEntry,
  CorrelationLead,
  DigitalIndicatorEntry,
  IntelligenceRecord,
} from '../types/investigation';

/**
 * Synthetic Cyber Patrolling & Digital Intelligence dataset.
 * Represents approved, bounded intelligence feeds only — NO unrestricted
 * internet surveillance, scraping, private-communication monitoring, or real data.
 */
export const OFFICER_PROFILE = {
  officerId: 'CCW-IO-041',
  displayName: 'Ananya Sundaram (Fictional Demo Profile)',
  designation: 'Investigating Officer — Cyber Crime Wing (Simulated)',
  assignedUnit: 'Digital Intelligence & Investigation Cell (Demo)',
  role: 'INVESTIGATING_OFFICER_L2',
  clearanceScope: 'Assigned Investigations & Approved Patrol Feeds',
  assignedCases: ['TNCCW-DEMO-001'],
  permissions: [
    { key: 'PATROL_READ', label: 'Review Approved Synthetic Intelligence Feeds', granted: true },
    { key: 'INDICATOR_CORRELATE', label: 'Run Bounded Local Indicator Correlation', granted: true },
    { key: 'CASE_READ_ASSIGNED', label: 'Access Assigned Case Files (TNCCW-DEMO-001)', granted: true },
    { key: 'DOSSIER_DRAFT', label: 'Prepare Draft Evidence-Linked Dossier', granted: true },
    { key: 'CASE_READ_OTHER_UNIT', label: 'Access Other Unit Restricted Case Files', granted: false },
    { key: 'WEBSITE_BLOCK_ORDER', label: 'Issue Website Blocking / Takedown Orders', granted: false },
    { key: 'STATUTORY_CERT_SIGN', label: 'Generate or Sign Statutory Certificates', granted: false },
  ],
};

export const ACCESS_CASE_LIST: AccessCaseEntry[] = [
  {
    caseId: 'TNCCW-DEMO-001',
    title: 'Suspected Phishing / Financial Cyber Fraud (ACME Bank Lure)',
    assignedUnit: 'Digital Intelligence & Investigation Cell (Demo)',
    classification: 'Assigned Investigation — Synthetic Case',
    authorised: true,
    requiredRole: 'INVESTIGATING_OFFICER_L2',
    policyCode: 'POL-CASE-ALLOW-01',
    policyReason:
      'Officer CCW-IO-041 is explicitly assigned to TNCCW-DEMO-001 within Digital Intelligence & Investigation Cell (Demo). Read, bounded correlation, and draft dossier permissions granted.',
  },
  {
    caseId: 'TNCCW-RESTRICTED-099',
    title: 'Unassigned Special Financial Cell Investigation (Simulated)',
    assignedUnit: 'Special Financial Cell B (Restricted — Demo)',
    classification: 'Restricted — Outside Officer Scope',
    authorised: false,
    requiredRole: 'SPECIAL_CELL_SUPERVISOR',
    policyCode: 'POL-CASE-ISO-04',
    policyReason:
      'ACCESS DENIED under Case-Level Isolation and Least-Privilege policy. Officer CCW-IO-041 is not assigned to Special Financial Cell B. Record contents cannot be opened, queried, or summarised.',
  },
];

export const INTEL_RECORDS: IntelligenceRecord[] = [
  {
    id: 'INT-2026-101',
    sourceCategory: 'Approved Financial Fraud Advisory Feed (Synthetic)',
    collectionContext: 'Structured bulletin ingested from participating bank advisory partner (simulated).',
    receivedAt: '15 May 2026, 09:40 IST',
    indicatorTypes: ['URL', 'Domain', 'Incident Ref'],
    primaryIndicator: 'acme-bank-support.test',
    classification: 'Suspected Brand Impersonation Lure',
    priority: 'High',
    validationCategory: 'candidate_indicator',
    summary:
      'Approved advisory flags an unverified external URL (acme-bank-support.test) mimicking fictional ACME Bank KYC pages.',
    detailedExcerpt:
      'Synthetic Bulletin Note: Advisory record received from approved banking liaison feed reports customer-submitted references to acme-bank-support.test. Domain is not present on the official synthetic domain registry (REF-ENT-SET-03: acme-bank.test). Requires human triage and case linkage review.',
    linkedIncidentRef: 'TNCCW-DEMO-001',
    linkedCaseId: 'TNCCW-DEMO-001',
    linkedIndicatorIds: ['DIR-001', 'DIR-002', 'DIR-007'],
    caveat:
      'Advisory receipt indicates a reported lure; it does not establish domain ownership, hosting infrastructure, or operator identity.',
    defaultStatus: 'linked_to_case',
  },
  {
    id: 'INT-2026-102',
    sourceCategory: 'Approved Citizen Reporting Digest (Synthetic)',
    collectionContext: 'Aggregated anonymised phishing-report digest (simulated approved channel).',
    receivedAt: '14 May 2026, 21:15 IST',
    indicatorTypes: ['Email', 'Phone Ref'],
    primaryIndicator: 'kyc-alert@acme-verify-demo.test',
    classification: 'Suspected KYC Lure Contact',
    priority: 'Medium',
    validationCategory: 'unresolved_information',
    summary:
      'Anonymised digest lists sender email kyc-alert@acme-verify-demo.test and callback reference PH-DEMO-4402 referencing urgent KYC expiry.',
    detailedExcerpt:
      'Synthetic Digest Extract: Two anonymised citizen summaries referenced urgent KYC wording involving sender address kyc-alert@acme-verify-demo.test and callback reference PH-DEMO-4402. No direct technical header verification or link to acme-bank-support.test has been established.',
    linkedIncidentRef: 'DIGEST-SYN-221',
    linkedIndicatorIds: ['DIR-003', 'DIR-004'],
    caveat:
      'Similar wording does not prove common authorship or connection to TNCCW-DEMO-001. Retained for officer review only.',
    defaultStatus: 'pending_review',
  },
  {
    id: 'INT-2026-103',
    sourceCategory: 'Inter-Unit Financial Alert Feed (Synthetic)',
    collectionContext: 'Authorised synthetic reference sharing prior suspicious transaction reports.',
    receivedAt: '09 May 2026, 16:20 IST',
    indicatorTypes: ['Account Ref', 'Incident Ref'],
    primaryIndicator: 'ACC-DEMO-002',
    classification: 'Prior Reported Suspicious Transfer Ref',
    priority: 'High',
    validationCategory: 'potential_correlation',
    summary:
      'Prior synthetic report PRIOR-SYN-089 (SYN-REF-204) recorded an earlier flagged transaction referencing beneficiary account ACC-DEMO-002.',
    detailedExcerpt:
      'Synthetic Financial Alert (REF-FIN-SET-02 / SYN-REF-204): Account reference ACC-DEMO-002 appeared as beneficiary in prior reported suspicious transaction PRIOR-SYN-089 on 09 May 2026. Underlying KYC, account control, and dispute resolution outcome are not enclosed in this alert.',
    linkedIncidentRef: 'PRIOR-SYN-089',
    linkedCaseId: 'TNCCW-DEMO-001',
    linkedIndicatorIds: ['DIR-005', 'DIR-008'],
    caveat:
      'Appearance in a prior suspicious transaction alert is a correlation lead only — NOT proof of ownership, identity, intent, or guilt.',
    defaultStatus: 'flagged_correlation',
  },
  {
    id: 'INT-2026-104',
    sourceCategory: 'Approved Brand-Protection Registry (Synthetic)',
    collectionContext: 'Reference registry listing official verified domains of fictional institutions.',
    receivedAt: '01 Jan 2026, 00:00 IST',
    indicatorTypes: ['Domain'],
    primaryIndicator: 'acme-bank.test',
    classification: 'Legitimate Institution Baseline',
    priority: 'Low',
    validationCategory: 'deterministically_validated',
    summary:
      'Official synthetic registry confirms ACME Bank (fictional) operates exclusively under acme-bank.test.',
    detailedExcerpt:
      'Synthetic Registry Entry (REF-ENT-SET-03): Fictional institution ACME Bank registered primary official domain acme-bank.test. Used solely as a deterministic baseline comparison record.',
    linkedIncidentRef: 'REF-ENT-SET-03',
    linkedCaseId: 'TNCCW-DEMO-001',
    linkedIndicatorIds: ['DIR-002'],
    caveat:
      'Baseline mismatch confirms a domain discrepancy, not who registered or operated an unlisted look-alike domain.',
    defaultStatus: 'linked_to_case',
  },
  {
    id: 'INT-2026-105',
    sourceCategory: 'Approved Cyber Awareness Bulletin (Synthetic)',
    collectionContext: 'Periodic cyber-patrolling briefing from authorised awareness partner (simulated).',
    receivedAt: '13 May 2026, 12:10 IST',
    indicatorTypes: ['Domain', 'Phone Ref'],
    primaryIndicator: 'reward-claim-demo.test',
    classification: 'Unverified Reward Lure Mention',
    priority: 'Low',
    validationCategory: 'unresolved_information',
    summary:
      'Single uncorroborated mention of reward-claim-demo.test and phone ref PH-DEMO-8810 without supporting screenshots or headers.',
    detailedExcerpt:
      'Synthetic Bulletin Note: Insufficiently supported report mentioning a fictional reward redemption domain reward-claim-demo.test and callback reference PH-DEMO-8810. No financial transaction or impersonated entity confirmed.',
    linkedIncidentRef: 'BULL-SYN-044',
    linkedIndicatorIds: ['DIR-006'],
    caveat:
      'Insufficiently supported record — held outside active case investigations unless corroborated by approved evidence.',
    defaultStatus: 'hold_insufficient',
  },
];

export const INDICATOR_REGISTER: DigitalIndicatorEntry[] = [
  {
    id: 'DIR-001',
    type: 'URL',
    value: 'acme-bank-support.test',
    sourceRecord: 'INT-2026-101 · EVD-001 §2 · EVD-002',
    linkedIntelIds: ['INT-2026-101'],
    linkedCaseId: 'TNCCW-DEMO-001',
    validationStatus: 'Watchlist: 0 Exact Match · Domain Mismatch',
    category: 'candidate_indicator',
    contextNote:
      'Reserved .test synthetic domain. Mismatches official baseline acme-bank.test; operator remains unconfirmed.',
  },
  {
    id: 'DIR-002',
    type: 'Domain',
    value: 'acme-bank.test',
    sourceRecord: 'REF-ENT-SET-03 · INT-2026-104',
    linkedIntelIds: ['INT-2026-101', 'INT-2026-104'],
    linkedCaseId: 'TNCCW-DEMO-001',
    validationStatus: 'Official Synthetic Baseline',
    category: 'deterministically_validated',
    contextNote:
      'Baseline legitimate domain for fictional ACME Bank used for exact-string comparison.',
  },
  {
    id: 'DIR-003',
    type: 'Email',
    value: 'kyc-alert@acme-verify-demo.test',
    sourceRecord: 'INT-2026-102 (Digest)',
    linkedIntelIds: ['INT-2026-102'],
    validationStatus: 'Unverified — No Headers',
    category: 'unresolved_information',
    contextNote:
      'Synthetic sender address from anonymised digest; no verified link to TNCCW-DEMO-001.',
  },
  {
    id: 'DIR-004',
    type: 'Phone Ref',
    value: 'PH-DEMO-4402',
    sourceRecord: 'INT-2026-102 (Digest)',
    linkedIntelIds: ['INT-2026-102'],
    validationStatus: 'Unverified — Placeholder Ref',
    category: 'unresolved_information',
    contextNote:
      'Synthetic redacted phone reference. Real telecom attribution requires lawful process outside prototype scope.',
  },
  {
    id: 'DIR-005',
    type: 'Account Ref',
    value: 'ACC-DEMO-002',
    sourceRecord: 'EVD-003 Row 2 · INT-2026-103',
    linkedIntelIds: ['INT-2026-103'],
    linkedCaseId: 'TNCCW-DEMO-001',
    validationStatus: 'Potential Key Match (SYN-REF-204)',
    category: 'potential_correlation',
    contextNote:
      'Shared beneficiary account reference across TXN-DEMO-88412 and PRIOR-SYN-089. Lead only — not proof of ownership or guilt.',
  },
  {
    id: 'DIR-006',
    type: 'Phone Ref',
    value: 'PH-DEMO-8810',
    sourceRecord: 'INT-2026-105 (Bulletin)',
    linkedIntelIds: ['INT-2026-105'],
    validationStatus: 'Insufficiently Supported',
    category: 'unresolved_information',
    contextNote:
      'Uncorroborated bulletin mention regarding reward-claim-demo.test; no case linkage.',
  },
  {
    id: 'DIR-007',
    type: 'Incident Ref',
    value: 'TNCCW-DEMO-001',
    sourceRecord: 'EVD-001 · INT-2026-101',
    linkedIntelIds: ['INT-2026-101', 'INT-2026-103', 'INT-2026-104'],
    linkedCaseId: 'TNCCW-DEMO-001',
    validationStatus: 'Active Synthetic Investigation',
    category: 'deterministically_validated',
    contextNote:
      'Primary authorised investigation assigned to officer CCW-IO-041.',
  },
  {
    id: 'DIR-008',
    type: 'Incident Ref',
    value: 'PRIOR-SYN-089',
    sourceRecord: 'REF-FIN-SET-02 / SYN-REF-204',
    linkedIntelIds: ['INT-2026-103'],
    linkedCaseId: 'TNCCW-DEMO-001',
    validationStatus: 'Prior Reference (09 May 2026)',
    category: 'potential_correlation',
    contextNote:
      'Prior reported suspicious transaction dated 5 days before TXN-DEMO-88412. Underlying file not opened in this scope.',
  },
];

export const CORRELATION_LEADS: CorrelationLead[] = [
  {
    id: 'CORR-001',
    title: 'Beneficiary Account Reference Match Across Financial Records',
    sourceRecord: 'EVD-003 (TXN-DEMO-88412)',
    targetRecord: 'INT-2026-103 (REF-FIN-SET-02 / SYN-REF-204)',
    matchedIndicator: 'ACC-DEMO-002',
    matchingMethod: 'Deterministic Exact Identifier Match + Temporal Check (−5 days)',
    correlationContext:
      'Same synthetic beneficiary account reference appears in TXN-DEMO-88412 (14 May 2026, ₹50,000) and prior alert PRIOR-SYN-089 (09 May 2026).',
    supportingRefs: ['EVD-003', 'REF-FIN-SET-02', 'SYN-REF-204', 'INT-2026-103'],
    limitations:
      'Does NOT prove account ownership, common control, operator identity, intent, or guilt. Requires formal bank KYC return.',
    verificationStatus: 'Potential Lead — Further Verification Required',
    category: 'potential_correlation',
    linkedCaseId: 'TNCCW-DEMO-001',
  },
  {
    id: 'CORR-002',
    title: 'Candidate URL vs. Official Institution Domain Registry',
    sourceRecord: 'INT-2026-101 / EVD-001 §2 / EVD-002',
    targetRecord: 'INT-2026-104 (REF-ENT-SET-03)',
    matchedIndicator: 'acme-bank-support.test ≠ acme-bank.test',
    matchingMethod: 'Exact-String Baseline Comparison (Negative Alignment)',
    correlationContext:
      'Candidate URL bears ACME Bank branding in screenshot EVD-002 while differing from the registered synthetic domain acme-bank.test.',
    supportingRefs: ['INT-2026-101', 'EVD-002', 'REF-ENT-SET-03'],
    limitations:
      'Establishes a domain mismatch relative to the synthetic registry only. Watchlist REF-URL-SET-01 returned 0 exact matches.',
    verificationStatus: 'Deterministically Validated Mismatch',
    category: 'deterministically_validated',
    linkedCaseId: 'TNCCW-DEMO-001',
  },
  {
    id: 'CORR-003',
    title: 'Thematic KYC Keyword Overlap (Not Corroborated)',
    sourceRecord: 'INT-2026-102 (DIGEST-SYN-221)',
    targetRecord: 'EVD-001 (TNCCW-DEMO-001)',
    matchedIndicator: 'Urgent KYC wording (no shared technical key)',
    matchingMethod: 'Manual Analyst Note — Thematic Similarity Only',
    correlationContext:
      'Both items mention urgent KYC verification. However, INT-2026-102 cites a different domain (acme-verify-demo.test) and unverified sender headers.',
    supportingRefs: ['INT-2026-102', 'EVD-001'],
    limitations:
      'Generic phishing phrasing is extremely common. No technical, financial, or header link supports merging these records.',
    verificationStatus: 'Insufficiently Supported — Not Linked',
    category: 'unresolved_information',
  },
];

export const INITIAL_INTEL_REVIEWS = Object.fromEntries(
  INTEL_RECORDS.map((r) => [r.id, r.defaultStatus])
);

export const SECURITY_BOUNDARIES = [
  {
    principle: '1. Case-File Security',
    detail:
      'Simulated authentication, MFA, role-based permissions, and case-level isolation (TNCCW-DEMO-001 allowed; TNCCW-RESTRICTED-099 denied).',
  },
  {
    principle: '2. Context-Aware Decision-Making',
    detail:
      'Adaptive planner reassesses inconclusive or rejected steps and pivots only to permitted, evidence-backed operations.',
  },
  {
    principle: '3. Privacy, Neutrality & Fairness',
    detail:
      'No unrestricted surveillance, private account access, or guilt scoring. Matches are leads requiring independent corroboration.',
  },
  {
    principle: '4. Human Accountability',
    detail:
      'Every analysis, intelligence triage, and dossier finding requires review by the authorised Investigating Officer.',
  },
];
