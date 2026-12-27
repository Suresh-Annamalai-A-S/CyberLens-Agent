import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { FINDINGS_DATA, INITIAL_OPERATION_HISTORY } from '../data/caseData';
import { DEMO_AUTH_CONFIG } from '../data/config';
import { ACCESS_CASE_LIST, INITIAL_INTEL_REVIEWS } from '../data/patrolData';
import { INITIAL_DUPLICATE_REVIEWS } from '../data/cyberlensData';
import type {
  AuthStageId,
  DuplicateReviewStatus,
  FindingReviewStatus,
  IntelReviewStatus,
  InvestigationState,
  OfficerReviewState,
  OperationHistoryEntry,
  ScreenId,
} from '../types/investigation';

function buildInitialReviews(): Record<string, OfficerReviewState> {
  const initial: Record<string, OfficerReviewState> = {};
  for (const f of FINDINGS_DATA) {
    initial[f.id] = { status: 'pending_review', note: '' };
  }
  return initial;
}

function getInitialState(): InvestigationState {
  return {
    authStage: 'auth_login',
    authenticatedOfficerId: null,
    authFailureCount: 0,
    mfaFailureCount: 0,
    sessionStartedAt: null,
    sessionExpired: false,
    lastDeniedCaseId: null,
    authorisedCaseGranted: false,
    currentScreen: 'ops_desk',
    visitedScreens: ['ops_desk'],
    selectedIntelId: 'INT-2026-101',
    intelReviews: { ...INITIAL_INTEL_REVIEWS },
    duplicateReviews: { ...INITIAL_DUPLICATE_REVIEWS },
    intakeProcessed: false,
    extractionConfirmed: false,
    urlStrategyOutcome: 'not_started',
    urlRejectionReason: '',
    urlExecuted: false,
    txnExecuted: false,
    selectedStrategyNote: '',
    alternateOptionInspected: null,
    operationHistory: [...INITIAL_OPERATION_HISTORY],
    findingReviews: buildInitialReviews(),
    reviewCompleted: false,
    reviewCompletedAt: null,
    assessmentPaused: false,
    pauseReason: '',
    additionalOfficerInfo: '',
    infoGapFlagged: false,
    reassessCount: 0,
  };
}

function formatDemoTime(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `15 May 2026 (Sim ${hh}:${mm}:${ss})`;
}

export type EvidenceModalTarget =
  | { kind: 'evidence'; id: string }
  | { kind: 'reference'; id: string }
  | null;

interface InvestigationContextValue {
  state: InvestigationState;
  // Auth / Access gate
  submitLogin: (officerId: string, password: string) => { ok: boolean; error?: string };
  submitMfa: (code: string) => {
    ok: boolean;
    error?: string;
    reason?: 'incomplete' | 'invalid' | 'locked';
    attemptsUsed?: number;
    maxAttempts?: number;
  };
  completeMfaTransition: () => void;
  recordDemoCodeReveal: () => void;
  recordMfaLockout: () => void;
  returnToAuthStage: (stage: AuthStageId) => void;
  confirmIdentityAndProceed: () => void;
  attemptCaseAccess: (caseId: string) => { granted: boolean; reason: string; policyCode: string };
  simulateSessionExpiry: () => void;
  reauthenticateAfterExpiry: () => void;
  logout: () => void;
  // Navigation & Patrolling
  navigate: (screen: ScreenId) => void;
  selectIntelRecord: (intelId: string, recordAudit?: boolean) => void;
  updateIntelReview: (intelId: string, status: IntelReviewStatus) => void;
  updateDuplicateReview: (dupId: string, refId: string, status: DuplicateReviewStatus) => void;
  // Investigation workflow
  markIntakeProcessed: () => void;
  confirmExtraction: () => void;
  approveUrlAnalysis: () => void;
  completeUrlAnalysis: () => void;
  rejectUrlAnalysis: (reason: string) => void;
  approveTxnAnalysis: () => void;
  completeTxnAnalysis: () => void;
  setAlternateOptionInspected: (optionId: string | null) => void;
  updateFindingReview: (findingId: string, status: FindingReviewStatus, note?: string) => void;
  completeOfficerReview: () => void;
  toggleAssessmentPaused: (paused: boolean, reason?: string) => void;
  submitAdditionalOfficerInfo: (info: string) => void;
  setInfoGapFlagged: (flagged: boolean) => void;
  triggerReassessmentLoop: (fromStage: string) => void;
  resetDemo: () => void;
  // Modals / Drawer
  evidenceModal: EvidenceModalTarget;
  openEvidenceModal: (id: string) => void;
  openReferenceModal: (id: string) => void;
  closeModal: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const InvestigationContext = createContext<InvestigationContextValue | null>(null);

export function InvestigationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<InvestigationState>(getInitialState);
  const [evidenceModal, setEvidenceModal] = useState<EvidenceModalTarget>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const appendLog = (
    prev: OperationHistoryEntry[],
    entry: Omit<OperationHistoryEntry, 'id' | 'timestamp'>
  ): OperationHistoryEntry[] => {
    const nextNum = String(prev.length + 1).padStart(3, '0');
    return [
      {
        ...entry,
        id: `LOG-${nextNum}`,
        timestamp: formatDemoTime(),
      },
      ...prev,
    ];
  };

  // ---------- Simulated Auth & Access Control ----------
  const submitLogin = (officerId: string, password: string) => {
    const trimmedId = officerId.trim().toUpperCase();
    const trimmedPwd = password.trim();
    if (
      trimmedId === DEMO_AUTH_CONFIG.officerId &&
      trimmedPwd === DEMO_AUTH_CONFIG.password
    ) {
      setState((prev) => ({
        ...prev,
        authenticatedOfficerId: trimmedId,
        authStage: 'auth_mfa',
        sessionExpired: false,
        operationHistory: appendLog(prev.operationHistory, {
          operationCode: 'AUTH-001',
          title: 'Primary Demonstration Credentials Accepted',
          actor: trimmedId,
          category: 'Access',
          status: 'Session Event',
          summary: `Simulated login accepted for ${trimmedId}. Redirected to second-factor verification (Stage 01).`,
        }),
      }));
      return { ok: true };
    }

    setState((prev) => ({
      ...prev,
      authFailureCount: prev.authFailureCount + 1,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'AUTH-ERR',
        title: 'Simulated Login Verification Failed',
        actor: trimmedId || 'UNKNOWN',
        category: 'Security',
        status: 'Verification Failed',
        summary: 'Invalid demo officer ID or passcode entered at Access Portal (Stage 00).',
      }),
    }));
    return {
      ok: false,
      error: `Invalid demo credentials. Use Officer ID "${DEMO_AUTH_CONFIG.officerId}" and Passcode "${DEMO_AUTH_CONFIG.password}".`,
    };
  };

  const submitMfa = (code: string) => {
    const clean = code.replace(/\D/g, '').trim();
    const maxAttempts = DEMO_AUTH_CONFIG.maxMfaAttempts;

    // Incomplete code check — prevent verification without burning a retry slot
    if (clean.length !== 6) {
      return {
        ok: false,
        reason: 'incomplete' as const,
        error: `Six digits are required (${clean.length}/6 entered). Enter the complete 6-digit verification code.`,
      };
    }

    if (clean === DEMO_AUTH_CONFIG.mfaCode) {
      setState((prev) => ({
        ...prev,
        operationHistory: appendLog(prev.operationHistory, {
          operationCode: 'AUTH-MFA-OK',
          title: 'Simulated Second-Factor Verification Passed',
          actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
          category: 'Access',
          status: 'Session Event',
          summary:
            'Simulated 6-digit verification code accepted locally. Proceeding to Identity & Authority Verification (Stage 02).',
        }),
      }));
      return { ok: true };
    }

    const nextFailures = state.mfaFailureCount + 1;
    const isLockedNow = nextFailures >= maxAttempts && nextFailures % maxAttempts === 0;
    const attemptInCycle = ((nextFailures - 1) % maxAttempts) + 1;

    setState((prev) => ({
      ...prev,
      mfaFailureCount: prev.mfaFailureCount + 1,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: isLockedNow ? 'AUTH-MFA-LOCK' : 'AUTH-MFA-FAIL',
        title: isLockedNow
          ? 'Simulated Temporary MFA Restriction Activated'
          : 'Simulated Second-Factor Verification Failed',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Security',
        status: 'Verification Failed',
        summary: isLockedNow
          ? `Repeated incorrect 6-digit attempts (${attemptInCycle}/${maxAttempts}). Simulated ${DEMO_AUTH_CONFIG.mfaLockSeconds}s retry cooldown started.`
          : `Incorrect 6-digit verification code submitted (attempt ${attemptInCycle} of ${maxAttempts}; value redacted).`,
      }),
    }));

    if (isLockedNow) {
      return {
        ok: false,
        reason: 'locked' as const,
        attemptsUsed: attemptInCycle,
        maxAttempts,
        error: `Repeated incorrect attempts (${attemptInCycle}/${maxAttempts}). Simulated temporary restriction active for ${DEMO_AUTH_CONFIG.mfaLockSeconds} seconds before retry.`,
      };
    }

    const remaining = maxAttempts - attemptInCycle;
    return {
      ok: false,
      reason: 'invalid' as const,
      attemptsUsed: attemptInCycle,
      maxAttempts,
      error: `Verification failed. The 6-digit code entered does not match the current demonstration factor. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining before simulated cooldown.`,
    };
  };

  const completeMfaTransition = () => {
    setState((prev) => ({ ...prev, authStage: 'auth_identity' }));
  };

  const recordDemoCodeReveal = () => {
    setState((prev) => ({
      ...prev,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'DEMO-MFA-REVEAL',
        title: 'Demo Authenticator Code Revealed (Testing Utility)',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Security',
        status: 'Session Event',
        summary:
          'User explicitly selected Reveal Demo Code inside the separate DEMO AUTHENTICATOR panel (value not logged).',
      }),
    }));
  };

  const recordMfaLockout = () => {
    // Cooldown event already logged inside submitMfa when threshold reached.
  };

  const returnToAuthStage = (stage: AuthStageId) => {
    setState((prev) => ({ ...prev, authStage: stage }));
  };

  const confirmIdentityAndProceed = () => {
    setState((prev) => ({
      ...prev,
      authStage: 'auth_access',
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'AUTH-ID-OK',
        title: 'Officer Identity & Authority Context Verified',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Access',
        status: 'Session Event',
        summary:
          'Confirmed synthetic role INVESTIGATING_OFFICER_L2 and separate authentication vs. authorisation scopes.',
      }),
    }));
  };

  const attemptCaseAccess = (caseId: string) => {
    const entry = ACCESS_CASE_LIST.find((c) => c.caseId === caseId);
    if (!entry) {
      return { granted: false, reason: 'Unknown case reference.', policyCode: 'POL-UNKNOWN' };
    }

    if (!entry.authorised) {
      setState((prev) => ({
        ...prev,
        lastDeniedCaseId: caseId,
        operationHistory: appendLog(prev.operationHistory, {
          operationCode: entry.policyCode,
          title: `Access Denied — ${caseId}`,
          actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
          category: 'Security',
          status: 'Access Denied',
          summary: `Blocked attempt to access ${caseId} (${entry.assignedUnit}). ${entry.policyReason}`,
          sourceRef: caseId,
        }),
      }));
      return { granted: false, reason: entry.policyReason, policyCode: entry.policyCode };
    }

    const started = formatDemoTime();
    setState((prev) => ({
      ...prev,
      authStage: 'authenticated',
      authorisedCaseGranted: true,
      lastDeniedCaseId: null,
      sessionStartedAt: started,
      sessionExpired: false,
      currentScreen: 'ops_desk',
      visitedScreens: prev.visitedScreens.includes('ops_desk')
        ? prev.visitedScreens
        : ['ops_desk', ...prev.visitedScreens],
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: entry.policyCode,
        title: `Access Granted — Operations Desk & ${caseId}`,
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Access',
        status: 'Access Granted',
        summary: `Policy evaluation permitted entry into Cyber Patrolling Operations Desk and assigned case ${caseId}.`,
        sourceRef: caseId,
      }),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return { granted: true, reason: entry.policyReason, policyCode: entry.policyCode };
  };

  const simulateSessionExpiry = () => {
    setState((prev) => ({
      ...prev,
      sessionExpired: true,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'SES-EXP-01',
        title: 'Simulated Session Timeout Triggered',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Security',
        status: 'Session Event',
        summary: 'Demonstration session expired. Operational controls locked pending re-verification.',
      }),
    }));
  };

  const reauthenticateAfterExpiry = () => {
    setState((prev) => ({
      ...prev,
      sessionExpired: false,
      authStage: 'auth_login',
      authenticatedOfficerId: null,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'SES-REAUTH',
        title: 'Returned to Officer Access Portal After Expiry',
        actor: DEMO_AUTH_CONFIG.officerId,
        category: 'Access',
        status: 'Session Event',
        summary: 'Officer initiated fresh simulated authentication following session timeout.',
      }),
    }));
    setDrawerOpen(false);
    setEvidenceModal(null);
  };

  const logout = () => {
    const actor = state.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId;
    setState((prev) => ({
      ...prev,
      authStage: 'auth_login',
      authenticatedOfficerId: null,
      authorisedCaseGranted: false,
      sessionStartedAt: null,
      sessionExpired: false,
      lastDeniedCaseId: null,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'AUTH-LOGOUT',
        title: 'Officer Session Logged Out',
        actor,
        category: 'Access',
        status: 'Session Event',
        summary: 'Simulated officer session terminated cleanly. Returned to Stage 00 Access Portal.',
      }),
    }));
    setDrawerOpen(false);
    setEvidenceModal(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ---------- Navigation & Cyber Patrolling ----------
  const navigate = (screen: ScreenId) => {
    setState((prev) => ({
      ...prev,
      currentScreen: screen,
      visitedScreens: prev.visitedScreens.includes(screen)
        ? prev.visitedScreens
        : [...prev.visitedScreens, screen],
      operationHistory:
        screen === 'dossier' && !prev.visitedScreens.includes('dossier')
          ? appendLog(prev.operationHistory, {
              operationCode: 'OP-DOS-001',
              title: 'Draft Evidence-Linked Dossier Opened',
              actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
              category: 'Dossier',
              status: 'Completed — Intake',
              summary: 'Generated 12-section draft investigation dossier for officer review (TNCCW-DEMO-001).',
              sourceRef: 'TNCCW-DEMO-001',
            })
          : prev.operationHistory,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectIntelRecord = (intelId: string, recordAudit = false) => {
    setState((prev) => ({
      ...prev,
      selectedIntelId: intelId,
      operationHistory:
        recordAudit && prev.selectedIntelId !== intelId
          ? appendLog(prev.operationHistory, {
              operationCode: 'CP-REV-001',
              title: `Intelligence Record Inspected — ${intelId}`,
              actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
              category: 'Patrolling',
              status: 'Patrol Review Updated',
              summary: `Opened approved synthetic intelligence record ${intelId} for human triage.`,
              sourceRef: intelId,
            })
          : prev.operationHistory,
    }));
  };

  const updateIntelReview = (intelId: string, status: IntelReviewStatus) => {
    const labels: Record<IntelReviewStatus, string> = {
      pending_review: 'Pending Review',
      flagged_correlation: 'Flagged for Correlation',
      linked_to_case: 'Linked to TNCCW-DEMO-001',
      hold_insufficient: 'Held — Insufficient Support',
    };
    setState((prev) => ({
      ...prev,
      intelReviews: { ...prev.intelReviews, [intelId]: status },
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'CP-TRIAGE',
        title: `${intelId} Triage → ${labels[status]}`,
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Patrolling',
        status: 'Patrol Review Updated',
        summary: `Officer updated classification disposition of approved record ${intelId} to ${labels[status]}.`,
        sourceRef: intelId,
      }),
    }));
  };

  const updateDuplicateReview = (
    dupId: string,
    refId: string,
    status: DuplicateReviewStatus
  ) => {
    const labels: Record<DuplicateReviewStatus, string> = {
      pending_review: 'Pending Review',
      related_lead: 'Related Lead (Not Merged)',
      keep_separate: 'Kept Separate',
      needs_more_info: 'Needs More Info',
    };
    setState((prev) => ({
      ...prev,
      duplicateReviews: { ...prev.duplicateReviews, [dupId]: status },
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'DUP-REV-01',
        title: `Duplicate Check ${refId} → ${labels[status]}`,
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Review',
        status: 'Officer Review Updated',
        summary: `Officer recorded duplicate-detection disposition for ${refId} as ${labels[status]}. Complaints remain unmerged.`,
        sourceRef: refId,
      }),
    }));
  };

  // ---------- Investigation Workflow (Preserved) ----------
  const markIntakeProcessed = () => {
    setState((prev) => ({
      ...prev,
      intakeProcessed: true,
      operationHistory: prev.intakeProcessed
        ? prev.operationHistory
        : appendLog(prev.operationHistory, {
            operationCode: 'OP-EXT-001',
            title: 'Structured Information Extraction Initiated',
            actor: 'CyberLens AI (Sim)',
            category: 'Analysis',
            status: 'Completed — Intake',
            summary:
              'Processed EVD-001 narrative and EVD-003 ledger fields into 7 candidate and validated items.',
            sourceRef: 'EVD-001, EVD-003',
          }),
    }));
  };

  const confirmExtraction = () => {
    setState((prev) => ({
      ...prev,
      extractionConfirmed: true,
      operationHistory: prev.extractionConfirmed
        ? prev.operationHistory
        : appendLog(prev.operationHistory, {
            operationCode: 'OP-ASS-001',
            title: 'Extracted Indicators Confirmed by Officer',
            actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
            category: 'Analysis',
            status: 'Completed — Intake',
            summary:
              'Confirmed candidate indicators (acme-bank-support.test, ACC-DEMO-002) and ledger fields for case assessment.',
            sourceRef: 'EVD-001–003',
          }),
    }));
  };

  const approveUrlAnalysis = () => {
    setState((prev) => ({
      ...prev,
      urlStrategyOutcome: 'approved_no_match',
      urlRejectionReason: '',
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'OP-URL-001',
        title: 'URL Correlation Strategy Approved',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Analysis',
        status: 'Reassessment Logged',
        summary:
          'Authorised officer approved simulated URL correlation for acme-bank-support.test against REF-URL-SET-01.',
        sourceRef: 'REF-URL-SET-01',
      }),
    }));
  };

  const completeUrlAnalysis = () => {
    setState((prev) => ({
      ...prev,
      urlExecuted: true,
      urlStrategyOutcome: 'approved_no_match',
      operationHistory: prev.urlExecuted
        ? prev.operationHistory
        : appendLog(prev.operationHistory, {
            operationCode: 'OP-URL-001',
            title: 'URL Correlation Executed — No Exact Match',
            actor: 'CyberLens AI (Sim)',
            category: 'Analysis',
            status: 'Completed — No Exact Match',
            summary:
              'No exact match found for acme-bank-support.test in REF-URL-SET-01. Domain mismatch vs. acme-bank.test (REF-ENT-SET-03) noted.',
            sourceRef: 'REF-URL-SET-01, REF-ENT-SET-03',
          }),
    }));
  };

  const rejectUrlAnalysis = (reason: string) => {
    setState((prev) => ({
      ...prev,
      urlStrategyOutcome: 'rejected_by_officer',
      urlRejectionReason: reason,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'OP-URL-001',
        title: 'URL Correlation Rejected — Adaptive Pivot Triggered',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Analysis',
        status: 'Rejected by Officer',
        summary: `Officer rejected initial URL strategy ("${reason}"). Adaptive planner reassessed EVD-003 and proposed Transaction Relationship Analysis.`,
        sourceRef: 'EVD-003',
      }),
    }));
  };

  const approveTxnAnalysis = () => {
    setState((prev) => ({
      ...prev,
      selectedStrategyNote: 'Transaction Relationship Analysis approved by officer.',
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'OP-TXN-001',
        title: 'Alternative Transaction Strategy Approved',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Analysis',
        status: 'Reassessment Logged',
        summary:
          'Authorised officer approved cross-referencing ACC-DEMO-002 (TXN-DEMO-88412) against REF-FIN-SET-02.',
        sourceRef: 'EVD-003, REF-FIN-SET-02',
      }),
    }));
  };

  const completeTxnAnalysis = () => {
    setState((prev) => ({
      ...prev,
      txnExecuted: true,
      operationHistory: prev.txnExecuted
        ? prev.operationHistory
        : appendLog(prev.operationHistory, {
            operationCode: 'OP-TXN-001',
            title: 'Transaction Correlation Completed — Potential Match',
            actor: 'CyberLens AI (Sim)',
            category: 'Analysis',
            status: 'Completed — Potential Correlation',
            summary:
              'ACC-DEMO-002 matched prior synthetic reference SYN-REF-204 (09 May 2026) in REF-FIN-SET-02. Flagged as lead only.',
            sourceRef: 'REF-FIN-SET-02 / SYN-REF-204',
          }),
    }));
  };

  const setAlternateOptionInspected = (optionId: string | null) => {
    setState((prev) => ({ ...prev, alternateOptionInspected: optionId }));
  };

  const updateFindingReview = (
    findingId: string,
    status: FindingReviewStatus,
    note?: string
  ) => {
    const labelMap: Record<FindingReviewStatus, string> = {
      pending_review: 'Pending Review',
      accepted: 'Accepted for Officer Review',
      needs_verification: 'Marked for Further Verification',
      rejected: 'Rejected as Unsupported',
    };
    setState((prev) => {
      const existing = prev.findingReviews[findingId] || { status: 'pending_review', note: '' };
      const statusChanged = existing.status !== status;
      return {
        ...prev,
        reviewCompleted: false,
        findingReviews: {
          ...prev.findingReviews,
          [findingId]: {
            status,
            note: note !== undefined ? note : existing.note,
            updatedAt: formatDemoTime(),
          },
        },
        operationHistory: statusChanged
          ? appendLog(prev.operationHistory, {
              operationCode: 'OP-REV-001',
              title: `Finding ${findingId}: ${labelMap[status]}`,
              actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
              category: 'Review',
              status: 'Officer Review Updated',
              summary: note
                ? `Updated review status for ${findingId}. Note: ${note}`
                : `Updated review status for ${findingId} to ${labelMap[status]}.`,
              sourceRef: findingId,
            })
          : prev.operationHistory,
      };
    });
  };

  const completeOfficerReview = () => {
    setState((prev) => ({
      ...prev,
      reviewCompleted: true,
      reviewCompletedAt: formatDemoTime(),
      assessmentPaused: false,
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'OP-REV-FINAL',
        title: 'Officer Review Session Recorded (Draft Only)',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Review',
        status: 'Officer Review Updated',
        summary:
          'Completed prototype officer review of draft dossier TNCCW-DEMO-001. Only accepted findings flow to outcome recommendations.',
        sourceRef: 'TNCCW-DEMO-001',
      }),
    }));
  };

  const toggleAssessmentPaused = (paused: boolean, reason = 'Awaiting additional officer information.') => {
    setState((prev) => ({
      ...prev,
      assessmentPaused: paused,
      pauseReason: paused ? reason : '',
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: paused ? 'LOOP-PAUSE' : 'LOOP-RESUME',
        title: paused ? 'Investigation Assessment Paused by Officer' : 'Investigation Assessment Resumed',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Review',
        status: 'Session Event',
        summary: paused
          ? `Decision loop paused assessment: "${reason}". No further automated steps will run.`
          : 'Officer resumed adaptive investigation workflow.',
        sourceRef: 'TNCCW-DEMO-001',
      }),
    }));
  };

  const submitAdditionalOfficerInfo = (info: string) => {
    const clean = info.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      additionalOfficerInfo: clean,
      infoGapFlagged: false,
      assessmentPaused: false,
      pauseReason: '',
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'LOOP-INFO',
        title: 'Additional Officer Context Supplied',
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Analysis',
        status: 'Completed — Intake',
        summary: `Officer supplied additional context for adaptive evaluation: "${clean.slice(0, 120)}"`,
        sourceRef: 'TNCCW-DEMO-001',
      }),
    }));
  };

  const setInfoGapFlagged = (flagged: boolean) => {
    setState((prev) => ({ ...prev, infoGapFlagged: flagged }));
  };

  const triggerReassessmentLoop = (fromStage: string) => {
    setState((prev) => ({
      ...prev,
      reassessCount: prev.reassessCount + 1,
      assessmentPaused: false,
      currentScreen: 'planning',
      visitedScreens: prev.visitedScreens.includes('planning')
        ? prev.visitedScreens
        : [...prev.visitedScreens, 'planning'],
      operationHistory: appendLog(prev.operationHistory, {
        operationCode: 'LOOP-REASSESS',
        title: `Reassessment Loop → Stage 4 (from ${fromStage})`,
        actor: prev.authenticatedOfficerId || DEMO_AUTH_CONFIG.officerId,
        category: 'Analysis',
        status: 'Reassessment Logged',
        summary: `Officer initiated adaptive reassessment cycle #${prev.reassessCount + 1} returning from ${fromStage} to Stage 4 (Adaptive Analysis Strategy).`,
        sourceRef: 'TNCCW-DEMO-001',
      }),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetDemo = () => {
    setState(getInitialState());
    setEvidenceModal(null);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const value = useMemo<InvestigationContextValue>(
    () => ({
      state,
      submitLogin,
      submitMfa,
      completeMfaTransition,
      recordDemoCodeReveal,
      recordMfaLockout,
      returnToAuthStage,
      confirmIdentityAndProceed,
      attemptCaseAccess,
      simulateSessionExpiry,
      reauthenticateAfterExpiry,
      logout,
      navigate,
      selectIntelRecord,
      updateIntelReview,
      updateDuplicateReview,
      markIntakeProcessed,
      confirmExtraction,
      approveUrlAnalysis,
      completeUrlAnalysis,
      rejectUrlAnalysis,
      approveTxnAnalysis,
      completeTxnAnalysis,
      setAlternateOptionInspected,
      updateFindingReview,
      completeOfficerReview,
      toggleAssessmentPaused,
      submitAdditionalOfficerInfo,
      setInfoGapFlagged,
      triggerReassessmentLoop,
      resetDemo,
      evidenceModal,
      openEvidenceModal: (id: string) => setEvidenceModal({ kind: 'evidence', id }),
      openReferenceModal: (id: string) => setEvidenceModal({ kind: 'reference', id }),
      closeModal: () => setEvidenceModal(null),
      drawerOpen,
      setDrawerOpen,
    }),
    [state, evidenceModal, drawerOpen]
  );

  return (
    <InvestigationContext.Provider value={value}>{children}</InvestigationContext.Provider>
  );
}

export function useInvestigation() {
  const ctx = useContext(InvestigationContext);
  if (!ctx) {
    throw new Error('useInvestigation must be used within InvestigationProvider');
  }
  return ctx;
}
