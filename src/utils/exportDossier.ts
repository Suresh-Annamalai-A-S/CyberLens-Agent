import { APP_CONFIG, RELIABILITY_META } from '../data/config';
import {
  CASE_INFO,
  EVIDENCE_RECORDS,
  FINDINGS_DATA,
  FURTHER_RECOMMENDATIONS,
  TIMELINE_EVENTS,
} from '../data/caseData';
import { INDICATOR_REGISTER } from '../data/patrolData';
import type { InvestigationState } from '../types/investigation';

export function exportDraftDossier(state: InvestigationState) {
  const reviewLabel: Record<string, string> = {
    pending_review: 'Pending Officer Review',
    accepted: 'Accepted for Officer Review',
    needs_verification: 'Requires Further Verification',
    rejected: 'Rejected as Unsupported',
  };

  const lines: string[] = [
    '========================================================================',
    APP_CONFIG.dossierDisclaimer,
    `${APP_CONFIG.projectName} — ${APP_CONFIG.subtitle}`,
    `${APP_CONFIG.hackathonLabel} | Version: ${APP_CONFIG.version}`,
    '========================================================================',
    '',
    `Case Reference       : ${CASE_INFO.reference}`,
    `Classification       : ${CASE_INFO.classification}`,
    `Complainant          : ${CASE_INFO.complainantName}`,
    `Incident Date        : ${CASE_INFO.incidentDate}`,
    `Dossier Generated    : ${CASE_INFO.dossierDate}`,
    `Reviewing Officer    : ${APP_CONFIG.officerRole} (${APP_CONFIG.officerBadgeId})`,
    `Review Session State : ${state.reviewCompleted ? 'Completed (Draft Review Only)' : 'Draft — Pending Final Review'}`,
    '',
    '--- A. INVESTIGATION SUMMARY ---',
    CASE_INFO.summary,
    '',
    '--- B. INCIDENT CHRONOLOGY ---',
    ...TIMELINE_EVENTS.filter((e) => state.txnExecuted || e.id !== 'TL-1').map(
      (e) => `- [${e.timestamp}] ${e.title}: ${e.description} (${e.sourceRef})`
    ),
    '',
    '--- C. EVIDENCE REGISTER (SYNTHETIC) ---',
    ...EVIDENCE_RECORDS.map(
      (ev) =>
        `- ${ev.id} | ${ev.filename} | ${ev.title} | Received: ${ev.receivedAt}\n  Illustrative Hash (Simulated): ${ev.illustrativeHash}\n  Note: Hash demonstrates layout only — not forensic certification.`
    ),
    '',
    '--- 4. DIGITAL INDICATOR REGISTER (CASE-LINKED) ---',
    ...INDICATOR_REGISTER.filter((i) => i.linkedCaseId === CASE_INFO.reference).map(
      (i) => `- ${i.id} | ${i.type} | ${i.value} | ${i.validationStatus}`
    ),
    '',
    '--- D. EVIDENCE-LINKED FINDINGS (CLAIM — EVIDENCE — REASONING) ---',
    ...FINDINGS_DATA.flatMap((f) => {
      const review = state.findingReviews[f.id];
      return [
        '',
        `[${f.id}] ${f.title}`,
        `  Classification : ${RELIABILITY_META[f.category].label}`,
        `  Officer Status : ${reviewLabel[review?.status || 'pending_review']}`,
        review?.note ? `  Officer Note   : ${review.note}` : '',
        `  CLAIM          : ${f.claim}`,
        `  EVIDENCE       : ${[...f.evidenceIds, ...f.referenceIds].join(', ') || 'None'}`,
        `  OPERATION      : ${f.operationCode}`,
        `  REASONING      : ${f.reasoning}`,
        `  LIMITATIONS    : ${f.limitations}`,
      ].filter(Boolean);
    }),
    '',
    '--- E. ADAPTIVE ANALYSIS LOG ---',
    ...state.operationHistory
      .slice()
      .reverse()
      .map(
        (op) => `- [${op.timestamp}] ${op.operationCode} (${op.status}): ${op.title} — ${op.summary}`
      ),
    '',
    '--- F. FURTHER INVESTIGATION RECOMMENDATIONS ---',
    ...FURTHER_RECOMMENDATIONS.map(
      (r) => `- [${r.priority}] ${r.title}: ${r.rationale} (Boundary: ${r.legalBoundary})`
    ),
    '',
    '--- G. LEGAL PROCESS & DISCLAIMER ---',
    '1. BNSS 2023 Sec. 193: Supports officer preparation of investigative documentation; does not file or sign a police report.',
    '2. BSA 2023 Sec. 61–63: Flags electronic-record provenance and certificate needs; does not fabricate or sign statutory certificates.',
    '3. Website Blocking: Not implemented. Any takedown requires applicable legal authority (e.g., Sec. 69A IT Act process where applicable).',
    '4. Neutrality: Potential correlations are investigative leads only and do not establish ownership, identity, intent, or guilt.',
    '',
    APP_CONFIG.closingPrinciple,
    APP_CONFIG.dossierDisclaimer,
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${CASE_INFO.reference}_DRAFT_DOSSIER_SIMULATED.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
