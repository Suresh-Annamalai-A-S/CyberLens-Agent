/**
 * Central application configuration.
 * Official project identity, simulation labels, and demo auth hints
 * live here so visible branding remains completely consistent.
 */
export const APP_CONFIG = {
  projectName: 'CyberLens AI',
  themeLabel: 'AUTOMATED CYBER PATROLLING & DIGITAL INTELLIGENCE',
  subtitle: 'Automated Cyber Patrolling & Digital Intelligence',
  fullDescription:
    'CyberLens AI — Automated Cyber Patrolling & Digital Intelligence',
  abstractSummary:
    'AI-assisted cyber patrolling and digital intelligence platform supporting authorised cybercrime personnel through structured intelligence assessment, explainable website risk analysis, scam network mapping, duplicate complaint detection, and evidence-linked reporting.',
  unitLabel: 'Authorised Cyber Investigation — Concept Prototype',
  officerRole: 'Investigating Officer · Cyber Crime Unit (Demo)',
  officerBadgeId: 'CCW-IO-041',
  hackathonLabel: 'Concept Prototype · Hackathon Edition',
  version: 'v4.0-concept',
  simulationBadge: 'SIMULATED PROTOTYPE · SYNTHETIC DATA ONLY',
  dossierDisclaimer:
    'SIMULATED PROTOTYPE OUTPUT — FOR AUTHORISED OFFICER REVIEW AND REFERENCE.',
  legalFooter:
    'Hosted web prototype using synthetic data only (not local-only or live-connected). No real authentication, external threat feeds, CAPTCHA/Cloudflare bypassing, or automated takedowns.',
  closingPrinciple:
    'Intelligence without compromising privacy. Automation without losing accountability.',
} as const;

/**
 * Clearly fictional demonstration credentials.
 * Frontend-only simulation — provides NO real security or backend enforcement.
 */
export const DEMO_AUTH_CONFIG = {
  officerId: 'CCW-IO-041',
  password: 'CLENS-DEMO-2026',
  mfaCode: '482910',
  maxMfaAttempts: 3,
  mfaLockSeconds: 15,
  sessionDurationLabel: '30 min (Simulated)',
  disclosure:
    'DEMONSTRATION ACCESS ONLY: Credentials, MFA verification, identity checks, and RBAC policy evaluations below are simulated client-side. No real password, OTP, or officer credential is collected or transmitted.',
} as const;

export const RELIABILITY_META = {
  source_information: {
    label: 'Source Information',
    shortLabel: 'Source Info',
    description:
      'Directly supplied within submitted or approved synthetic source records; unverified for external authenticity.',
    tone: 'source',
  },
  candidate_indicator: {
    label: 'Extracted Candidate Indicator',
    shortLabel: 'Candidate Indicator',
    description:
      'Parsed from structured or narrative records as a potential technical or financial lead requiring assessment.',
    tone: 'candidate',
  },
  deterministically_validated: {
    label: 'Deterministically Validated',
    shortLabel: 'Validated Record',
    description:
      'Consistent across structured fields using explicit rule-based checks on available synthetic records.',
    tone: 'validated',
  },
  potential_correlation: {
    label: 'Potential Correlation',
    shortLabel: 'Potential Correlation',
    description:
      'Matches an identifier in a simulated reference dataset. Lead for investigation — not proof of identity, ownership, or guilt.',
    tone: 'correlation',
  },
  analytical_hypothesis: {
    label: 'Analytical Hypothesis',
    shortLabel: 'Hypothesis',
    description:
      'Working investigative interpretation requiring corroboration through additional independent evidence.',
    tone: 'hypothesis',
  },
  officer_reviewed: {
    label: 'Officer-Reviewed Finding',
    shortLabel: 'Officer Reviewed',
    description:
      'Evaluated and marked by the authorised Investigating Officer within this review session.',
    tone: 'reviewed',
  },
  unresolved_information: {
    label: 'Unresolved Information',
    shortLabel: 'Unresolved',
    description:
      'Open investigative question or missing record that cannot be resolved from currently submitted material.',
    tone: 'unresolved',
  },
} as const;

export const AUTH_STAGE_META = [
  { id: 'auth_login', code: '00', title: 'Officer Access Portal' },
  { id: 'auth_mfa', code: '01', title: 'Second-Factor Verification' },
  { id: 'auth_identity', code: '02', title: 'Identity & Authority' },
  { id: 'auth_access', code: '03', title: 'Access Control Verification' },
] as const;

export const NAV_GROUPS = [
  'Cyber Patrolling Intelligence',
  'Digital Intelligence Analysis',
  'Evidence Intelligence',
  'Security and Audit',
] as const;

export const SCREEN_META = [
  // Group: Cyber Patrolling Intelligence
  {
    id: 'ops_desk',
    code: 'CP-01',
    number: 1,
    group: 'Cyber Patrolling Intelligence',
    title: 'CyberLens AI Operations Desk',
    shortTitle: 'Operations Desk',
    phase: 'UNDERSTAND',
  },
  {
    id: 'intel_queue',
    code: 'CP-02',
    number: 2,
    group: 'Cyber Patrolling Intelligence',
    title: 'Intelligence Review Queue',
    shortTitle: 'Intelligence Queue',
    phase: 'UNDERSTAND',
  },
  {
    id: 'indicator_register',
    code: 'CP-03',
    number: 3,
    group: 'Cyber Patrolling Intelligence',
    title: 'Digital Indicator Register',
    shortTitle: 'Indicator Register',
    phase: 'EVALUATE',
  },
  {
    id: 'risk_scoring',
    code: 'CP-04',
    number: 4,
    group: 'Cyber Patrolling Intelligence',
    title: 'Intelligent Website Risk Scoring',
    shortTitle: 'Website Risk Scoring',
    phase: 'EVALUATE',
  },
  {
    id: 'concept_overview',
    code: 'CP-05',
    number: 5,
    group: 'Cyber Patrolling Intelligence',
    title: 'Platform Concept & Boundaries',
    shortTitle: 'About CyberLens AI',
    phase: 'UNDERSTAND',
  },
  // Group: Digital Intelligence Analysis
  {
    id: 'scam_network',
    code: 'DI-01',
    number: 6,
    group: 'Digital Intelligence Analysis',
    title: 'Scam Network Mapping',
    shortTitle: 'Scam Network Map',
    phase: 'EVALUATE',
  },
  {
    id: 'duplicate_detection',
    code: 'DI-02',
    number: 7,
    group: 'Digital Intelligence Analysis',
    title: 'Automatic Duplicate Complaint Detection',
    shortTitle: 'Duplicate Detection',
    phase: 'EVALUATE',
  },
  {
    id: 'correlation_review',
    code: 'DI-03',
    number: 8,
    group: 'Digital Intelligence Analysis',
    title: 'Correlation & Lead Review',
    shortTitle: 'Correlation Review',
    phase: 'EVALUATE',
  },
  {
    id: 'intake',
    code: 'DI-04',
    number: 9,
    group: 'Digital Intelligence Analysis',
    title: 'Complaint & Case Intake (TNCCW-DEMO-001)',
    shortTitle: 'Case Intake',
    phase: 'UNDERSTAND',
  },
  {
    id: 'extraction',
    code: 'DI-05',
    number: 10,
    group: 'Digital Intelligence Analysis',
    title: 'Information Extraction',
    shortTitle: 'Extraction',
    phase: 'UNDERSTAND',
  },
  {
    id: 'assessment',
    code: 'DI-06',
    number: 11,
    group: 'Digital Intelligence Analysis',
    title: 'Case Understanding & Assessment',
    shortTitle: 'Assessment',
    phase: 'EVALUATE',
  },
  {
    id: 'planning',
    code: 'DI-07',
    number: 12,
    group: 'Digital Intelligence Analysis',
    title: 'Adaptive Investigation Planning',
    shortTitle: 'Adaptive Plan',
    phase: 'DECIDE',
  },
  {
    id: 'url_analysis',
    code: 'DI-08',
    number: 13,
    group: 'Digital Intelligence Analysis',
    title: 'URL Correlation Analysis',
    shortTitle: 'URL Analysis',
    phase: 'ANALYSE',
  },
  {
    id: 'reassessment_alt',
    code: 'DI-09',
    number: 14,
    group: 'Digital Intelligence Analysis',
    title: 'Adaptive Reassessment & Alternative Strategy',
    shortTitle: 'Reassess & Pivot',
    phase: 'ADAPT',
  },
  {
    id: 'txn_analysis',
    code: 'DI-10',
    number: 15,
    group: 'Digital Intelligence Analysis',
    title: 'Transaction Correlation Analysis',
    shortTitle: 'Txn Analysis',
    phase: 'ANALYSE',
  },
  {
    id: 'reassessment_final',
    code: 'DI-11',
    number: 16,
    group: 'Digital Intelligence Analysis',
    title: 'Investigation Reassessment',
    shortTitle: 'Reassessment',
    phase: 'ADAPT',
  },
  // Group: Evidence Intelligence
  {
    id: 'evidence_register',
    code: 'EI-01',
    number: 17,
    group: 'Evidence Intelligence',
    title: 'Primary Evidence Register',
    shortTitle: 'Evidence Register',
    phase: 'EVALUATE',
  },
  {
    id: 'relationships',
    code: 'EI-02',
    number: 18,
    group: 'Evidence Intelligence',
    title: 'Evidence Relationship & Traceability',
    shortTitle: 'Relationship Analysis',
    phase: 'EVALUATE',
  },
  {
    id: 'dossier',
    code: 'EI-03',
    number: 19,
    group: 'Evidence Intelligence',
    title: 'Evidence Intelligence & Dossier',
    shortTitle: 'Dossier Generation',
    phase: 'DECIDE',
  },
  {
    id: 'officer_review',
    code: 'EI-04',
    number: 20,
    group: 'Evidence Intelligence',
    title: 'Investigating Officer Review',
    shortTitle: 'Officer Review',
    phase: 'DECIDE',
  },
  // Group: Security and Audit
  {
    id: 'security_audit',
    code: 'SA-01',
    number: 21,
    group: 'Security and Audit',
    title: 'Session Security, Access History & Audit Log',
    shortTitle: 'Session & Audit',
    phase: 'EVALUATE',
  },
] as const;

export const REASONING_PHASES = [
  'UNDERSTAND',
  'EVALUATE',
  'DECIDE',
  'CHECK PERMISSIONS',
  'ANALYSE',
  'VERIFY',
  'UPDATE STATE',
  'ADAPT',
] as const;

export const SEVEN_STAGE_WORKFLOW = [
  {
    stage: 1,
    short: 'Intake',
    capability: 'Complaint Intake',
    targetScreen: 'intake' as const,
    screens: ['intake'],
  },
  {
    stage: 2,
    short: 'Extract + Dup',
    capability: 'Extraction & Duplicate Detection',
    targetScreen: 'extraction' as const,
    screens: ['extraction', 'duplicate_detection'],
  },
  {
    stage: 3,
    short: 'Context + Patrol',
    capability: 'Understanding & Cyber Patrolling',
    targetScreen: 'assessment' as const,
    screens: ['assessment', 'ops_desk', 'intel_queue', 'indicator_register', 'concept_overview'],
  },
  {
    stage: 4,
    short: 'Strategy + Risk',
    capability: 'Adaptive Plan & Risk Scoring',
    targetScreen: 'planning' as const,
    screens: ['planning', 'risk_scoring'],
  },
  {
    stage: 5,
    short: 'Analyse + Map',
    capability: 'Controlled Analysis & Scam Network',
    targetScreen: 'txn_analysis' as const,
    screens: ['url_analysis', 'reassessment_alt', 'txn_analysis', 'reassessment_final', 'scam_network', 'correlation_review'],
  },
  {
    stage: 6,
    short: 'Report + CER',
    capability: 'Evidence Intelligence & Dossier',
    targetScreen: 'dossier' as const,
    screens: ['evidence_register', 'relationships', 'dossier'],
  },
  {
    stage: 7,
    short: 'Officer Review',
    capability: 'Accountability & Authorised Outcomes',
    targetScreen: 'officer_review' as const,
    screens: ['officer_review', 'security_audit'],
  },
] as const;
