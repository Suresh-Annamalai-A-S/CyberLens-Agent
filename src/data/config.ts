/**
 * Central application configuration.
 * All product identity strings, simulation labels, and demo auth hints
 * live here so the working name and theme text remain editable in one place.
 */
export const APP_CONFIG = {
  projectName: 'TRACEINTEL',
  themeLabel: 'CYBER PATROLLING & DIGITAL INTELLIGENCE',
  subtitle: 'Cyber Patrolling & Digital Intelligence Workbench',
  fullDescription:
    'An Agentic AI-Based Cyber Patrolling and Digital Intelligence Correlation System',
  unitLabel: 'Cyber Crime Wing — Concept Prototype',
  officerRole: 'Investigating Officer · Cyber Crime Wing',
  officerBadgeId: 'CCW-IO-041',
  hackathonLabel: 'TN Police Hackathon 2026–2027',
  version: 'v3.0-concept',
  simulationBadge: 'SIMULATED PROTOTYPE · SYNTHETIC DATA ONLY',
  dossierDisclaimer:
    'SIMULATED PROTOTYPE OUTPUT — FOR AUTHORISED OFFICER REVIEW AND REFERENCE.',
  legalFooter:
    'Draft concept prototype only. No real authentication, live patrolling, external APIs, personal data, or statutory certificates. Authorised officer retains all decision authority.',
  closingPrinciple:
    'Intelligence without compromising privacy. Automation without losing accountability.',
} as const;

/**
 * Clearly fictional demonstration credentials.
 * Frontend-only simulation — provides NO real security or backend enforcement.
 */
export const DEMO_AUTH_CONFIG = {
  officerId: 'CCW-IO-041',
  password: 'TRACE-DEMO-2026',
  mfaCode: '482910',
  maxMfaAttempts: 3,
  mfaLockSeconds: 15,
  sessionDurationLabel: '30 min (Simulated)',
  disclosure:
    'DEMONSTRATION ACCESS ONLY: Credentials, MFA verification, identity checks, and RBAC policy evaluations below are simulated client-side. No real password, OTP, or police credential is collected or transmitted.',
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
    title: 'Cyber Patrolling & Digital Intelligence Operations Desk',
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
  // Group: Digital Intelligence Analysis
  {
    id: 'correlation_review',
    code: 'DI-01',
    number: 4,
    group: 'Digital Intelligence Analysis',
    title: 'Correlation & Lead Review',
    shortTitle: 'Correlation Review',
    phase: 'EVALUATE',
  },
  {
    id: 'intake',
    code: 'DI-02',
    number: 5,
    group: 'Digital Intelligence Analysis',
    title: 'Case Intake (TNCCW-DEMO-001)',
    shortTitle: 'Case Intake',
    phase: 'UNDERSTAND',
  },
  {
    id: 'extraction',
    code: 'DI-03',
    number: 6,
    group: 'Digital Intelligence Analysis',
    title: 'Information Extraction',
    shortTitle: 'Extraction',
    phase: 'UNDERSTAND',
  },
  {
    id: 'assessment',
    code: 'DI-04',
    number: 7,
    group: 'Digital Intelligence Analysis',
    title: 'Case Understanding & Assessment',
    shortTitle: 'Assessment',
    phase: 'EVALUATE',
  },
  {
    id: 'planning',
    code: 'DI-05',
    number: 8,
    group: 'Digital Intelligence Analysis',
    title: 'Adaptive Investigation Planning',
    shortTitle: 'Adaptive Plan',
    phase: 'DECIDE',
  },
  {
    id: 'url_analysis',
    code: 'DI-06',
    number: 9,
    group: 'Digital Intelligence Analysis',
    title: 'URL Correlation Analysis',
    shortTitle: 'URL Analysis',
    phase: 'EXECUTE',
  },
  {
    id: 'reassessment_alt',
    code: 'DI-07',
    number: 10,
    group: 'Digital Intelligence Analysis',
    title: 'Adaptive Reassessment & Alternative Strategy',
    shortTitle: 'Reassess & Pivot',
    phase: 'REASSESS',
  },
  {
    id: 'txn_analysis',
    code: 'DI-08',
    number: 11,
    group: 'Digital Intelligence Analysis',
    title: 'Transaction Correlation Analysis',
    shortTitle: 'Txn Analysis',
    phase: 'EXECUTE',
  },
  {
    id: 'reassessment_final',
    code: 'DI-09',
    number: 12,
    group: 'Digital Intelligence Analysis',
    title: 'Investigation Reassessment',
    shortTitle: 'Reassessment',
    phase: 'REASSESS',
  },
  // Group: Evidence Intelligence
  {
    id: 'evidence_register',
    code: 'EI-01',
    number: 13,
    group: 'Evidence Intelligence',
    title: 'Primary Evidence Register',
    shortTitle: 'Evidence Register',
    phase: 'EVALUATE',
  },
  {
    id: 'relationships',
    code: 'EI-02',
    number: 14,
    group: 'Evidence Intelligence',
    title: 'Evidence Relationship & Traceability',
    shortTitle: 'Relationship Analysis',
    phase: 'EVALUATE',
  },
  {
    id: 'dossier',
    code: 'EI-03',
    number: 15,
    group: 'Evidence Intelligence',
    title: 'Evidence Intelligence & Dossier',
    shortTitle: 'Dossier Generation',
    phase: 'DECIDE',
  },
  {
    id: 'officer_review',
    code: 'EI-04',
    number: 16,
    group: 'Evidence Intelligence',
    title: 'Investigating Officer Review',
    shortTitle: 'Officer Review',
    phase: 'DECIDE',
  },
  // Group: Security and Audit
  {
    id: 'security_audit',
    code: 'SA-01',
    number: 17,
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
  'EXECUTE',
  'REASSESS',
] as const;
