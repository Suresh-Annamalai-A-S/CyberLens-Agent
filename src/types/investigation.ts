export type AuthStageId =
  | 'auth_login'
  | 'auth_mfa'
  | 'auth_identity'
  | 'auth_access'
  | 'authenticated';

export type ScreenId =
  | 'ops_desk'
  | 'intel_queue'
  | 'indicator_register'
  | 'risk_scoring'
  | 'concept_overview'
  | 'scam_network'
  | 'duplicate_detection'
  | 'correlation_review'
  | 'intake'
  | 'extraction'
  | 'assessment'
  | 'planning'
  | 'url_analysis'
  | 'reassessment_alt'
  | 'txn_analysis'
  | 'reassessment_final'
  | 'evidence_register'
  | 'relationships'
  | 'dossier'
  | 'officer_review'
  | 'security_audit';

export type DuplicateReviewStatus =
  | 'pending_review'
  | 'related_lead'
  | 'keep_separate'
  | 'needs_more_info';

export type ReasoningPhase =
  | 'UNDERSTAND'
  | 'EVALUATE'
  | 'DECIDE'
  | 'CHECK PERMISSIONS'
  | 'ANALYSE'
  | 'VERIFY'
  | 'UPDATE STATE'
  | 'ADAPT';

export type ReliabilityCategory =
  | 'source_information'
  | 'candidate_indicator'
  | 'deterministically_validated'
  | 'potential_correlation'
  | 'analytical_hypothesis'
  | 'officer_reviewed'
  | 'unresolved_information';

export type FindingReviewStatus =
  | 'pending_review'
  | 'accepted'
  | 'needs_verification'
  | 'rejected';

export type IntelReviewStatus =
  | 'pending_review'
  | 'flagged_correlation'
  | 'linked_to_case'
  | 'hold_insufficient';

export type UrlStrategyOutcome = 'not_started' | 'approved_no_match' | 'rejected_by_officer';

export interface EvidenceRecord {
  id: string;
  filename: string;
  title: string;
  type: 'Document' | 'Screenshot' | 'Transaction Ledger';
  source: string;
  receivedAt: string;
  sizeLabel: string;
  processingStatus: string;
  illustrativeHash: string;
  summary: string;
  accessHistory: { timestamp: string; actor: string; action: string }[];
  relevantFindingIds: string[];
  rawText?: string;
}

export interface ComplaintSegment {
  id: string;
  paragraphLabel: string;
  text: string;
  linkedIndicatorId?: string;
}

export interface ExtractedIndicator {
  id: string;
  label: string;
  value: string;
  fieldType: string;
  sourceEvidenceId: string;
  sourceAnchor: string;
  extractionMethod: string;
  category: ReliabilityCategory;
  note: string;
  relatedSegmentId: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  sourceRef: string;
  category: ReliabilityCategory;
}

export interface ReferenceRecord {
  id: string;
  datasetId: string;
  datasetName: string;
  recordType: 'URL Watchlist' | 'Financial Reference' | 'Legitimate Domain Registry';
  summary: string;
  entries: {
    key: string;
    value: string;
    status: string;
    date?: string;
    note?: string;
  }[];
  caveat: string;
}

export interface OperationHistoryEntry {
  id: string;
  operationCode: string;
  title: string;
  timestamp: string;
  actor: string;
  category: 'Access' | 'Security' | 'Patrolling' | 'Analysis' | 'Dossier' | 'Review';
  status:
    | 'Access Granted'
    | 'Access Denied'
    | 'Verification Failed'
    | 'Session Event'
    | 'Completed — No Exact Match'
    | 'Rejected by Officer'
    | 'Completed — Potential Correlation'
    | 'Completed — Intake'
    | 'Reassessment Logged'
    | 'Patrol Review Updated'
    | 'Officer Review Updated';
  summary: string;
  sourceRef?: string;
}

export interface FindingRecord {
  id: string;
  title: string;
  category: ReliabilityCategory;
  claim: string;
  evidenceIds: string[];
  referenceIds: string[];
  operationCode: string;
  reasoning: string;
  limitations: string;
  contradictions: string;
  alternativeExplanations: string;
  missingInfo: string;
  validationStatus: string;
  sourceLocations: string[];
  isCorrelation?: boolean;
}

export interface GraphNode {
  id: string;
  label: string;
  sublabel: string;
  kind: 'evidence' | 'indicator' | 'reference' | 'finding';
  x: number;
  y: number;
  description: string;
  category: ReliabilityCategory;
  sourceRef?: string;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  kind: 'extracts' | 'documents' | 'correlates' | 'supports' | 'compares';
  explanation: string;
  operationCode?: string;
  caution?: string;
}

export interface OfficerReviewState {
  status: FindingReviewStatus;
  note: string;
  updatedAt?: string;
}

export interface IntelligenceRecord {
  id: string;
  sourceCategory: string;
  collectionContext: string;
  receivedAt: string;
  indicatorTypes: string[];
  primaryIndicator: string;
  classification: string;
  priority: 'High' | 'Medium' | 'Low';
  validationCategory: ReliabilityCategory;
  summary: string;
  detailedExcerpt: string;
  linkedIncidentRef: string;
  linkedCaseId?: string;
  linkedIndicatorIds: string[];
  caveat: string;
  defaultStatus: IntelReviewStatus;
}

export interface DigitalIndicatorEntry {
  id: string;
  type: 'URL' | 'Domain' | 'Email' | 'Phone Ref' | 'Account Ref' | 'Incident Ref';
  value: string;
  sourceRecord: string;
  linkedIntelIds: string[];
  linkedCaseId?: string;
  validationStatus: string;
  category: ReliabilityCategory;
  contextNote: string;
}

export interface CorrelationLead {
  id: string;
  title: string;
  sourceRecord: string;
  targetRecord: string;
  matchedIndicator: string;
  matchingMethod: string;
  correlationContext: string;
  supportingRefs: string[];
  limitations: string;
  verificationStatus: string;
  category: ReliabilityCategory;
  linkedCaseId?: string;
}

export interface AccessCaseEntry {
  caseId: string;
  title: string;
  assignedUnit: string;
  classification: string;
  authorised: boolean;
  requiredRole: string;
  policyCode: string;
  policyReason: string;
}

export interface InvestigationState {
  authStage: AuthStageId;
  authenticatedOfficerId: string | null;
  authFailureCount: number;
  mfaFailureCount: number;
  sessionStartedAt: string | null;
  sessionExpired: boolean;
  lastDeniedCaseId: string | null;
  authorisedCaseGranted: boolean;
  currentScreen: ScreenId;
  visitedScreens: ScreenId[];
  selectedIntelId: string | null;
  intelReviews: Record<string, IntelReviewStatus>;
  duplicateReviews: Record<string, DuplicateReviewStatus>;
  intakeProcessed: boolean;
  extractionConfirmed: boolean;
  urlStrategyOutcome: UrlStrategyOutcome;
  urlRejectionReason: string;
  urlExecuted: boolean;
  txnExecuted: boolean;
  selectedStrategyNote: string;
  alternateOptionInspected: string | null;
  operationHistory: OperationHistoryEntry[];
  findingReviews: Record<string, OfficerReviewState>;
  reviewCompleted: boolean;
  reviewCompletedAt: string | null;
  assessmentPaused: boolean;
  pauseReason: string;
  additionalOfficerInfo: string;
  infoGapFlagged: boolean;
  reassessCount: number;
}
