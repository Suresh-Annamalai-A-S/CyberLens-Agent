import {
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Printer,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ActionBar } from '../components/ActionBar';
import { ReliabilityBadge } from '../components/ReliabilityBadge';
import { APP_CONFIG } from '../data/config';
import { CASE_INFO, FINDINGS_DATA } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';
import type { FindingReviewStatus } from '../types/investigation';
import { exportDraftDossier } from '../utils/exportDossier';

export function OfficerReviewScreen() {
  const {
    state,
    navigate,
    updateFindingReview,
    completeOfficerReview,
    toggleAssessmentPaused,
    triggerReassessmentLoop,
    openEvidenceModal,
    resetDemo,
  } = useInvestigation();

  const statuses = FINDINGS_DATA.map(
    (f) => state.findingReviews[f.id]?.status || 'pending_review'
  );
  const acceptedCount = statuses.filter((s) => s === 'accepted').length;
  const verifyCount = statuses.filter((s) => s === 'needs_verification').length;
  const rejectedCount = statuses.filter((s) => s === 'rejected').length;
  const pendingCount = statuses.filter((s) => s === 'pending_review').length;

  const setStatus = (findingId: string, status: FindingReviewStatus) => {
    updateFindingReview(findingId, status);
  };

  return (
    <div className="stack-lg">
      <div className="screen-header">
        <div>
          <div className="screen-kicker">
            Screen 12 · Human Accountability & Final Prototype Output
          </div>
          <h1 className="screen-title">Investigating Officer Review</h1>
          <p className="screen-subtitle">
            The Investigating Officer retains sole authority over every finding. Accept, flag for
            further verification, or reject each item — changes update the draft dossier
            immediately.
          </p>
        </div>
        <span className="badge badge-hypothesis">
          <UserCheck size={12} /> {APP_CONFIG.officerBadgeId}
        </span>
      </div>

      {/* Review Counters */}
      <div className="grid-4">
        <div className="stat-tile">
          <div className="stat-label">Accepted</div>
          <div className="stat-value mono" style={{ color: '#69cf9f' }}>{acceptedCount}</div>
          <div className="stat-note">Approved for draft review</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Needs Verification</div>
          <div className="stat-value mono" style={{ color: '#f0be6a' }}>{verifyCount}</div>
          <div className="stat-note">Flagged for follow-up</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Rejected</div>
          <div className="stat-value mono" style={{ color: '#ea8888' }}>{rejectedCount}</div>
          <div className="stat-note">Excluded as unsupported</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Pending Review</div>
          <div className="stat-value mono">{pendingCount}</div>
          <div className="stat-note">Dossier {APP_CONFIG.version}</div>
        </div>
      </div>

      {/* Finding Review Cards */}
      <div className="stack-md">
        {FINDINGS_DATA.map((f) => {
          const rev = state.findingReviews[f.id] || { status: 'pending_review', note: '' };
          return (
            <div
              key={f.id}
              className={`panel ${
                rev.status === 'accepted'
                  ? 'panel-green'
                  : rev.status === 'needs_verification'
                    ? 'panel-amber'
                    : rev.status === 'rejected'
                      ? 'panel-red'
                      : ''
              }`}
            >
              <div className="panel-header">
                <div className="row-wrap" style={{ gap: 8 }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {f.id}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                    {f.title}
                  </span>
                  <ReliabilityBadge category={f.category} short />
                </div>
                <div className="row" style={{ gap: 6 }}>
                  {f.evidenceIds.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => openEvidenceModal(id)}
                    >
                      <Eye size={12} />
                      {id}
                    </button>
                  ))}
                </div>
              </div>
              <div className="panel-body stack-sm">
                <div style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>{f.claim}</div>
                <div style={{ fontSize: 11.5, color: '#e6c280' }}>
                  <strong>Limitation:</strong> {f.limitations}
                </div>
                <div className="row-wrap" style={{ paddingTop: 4 }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${rev.status === 'accepted' ? 'btn-green' : ''}`}
                    onClick={() => setStatus(f.id, 'accepted')}
                  >
                    Accept for Officer Review
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${rev.status === 'needs_verification' ? 'btn-amber' : ''}`}
                    onClick={() => setStatus(f.id, 'needs_verification')}
                  >
                    Require Further Verification
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${rev.status === 'rejected' ? 'btn-red' : ''}`}
                    onClick={() => setStatus(f.id, 'rejected')}
                  >
                    Reject Unsupported Finding
                  </button>
                </div>
                <div style={{ paddingTop: 4 }}>
                  <label
                    htmlFor={`note-${f.id}`}
                    className="mono muted"
                    style={{ fontSize: 10, display: 'block', marginBottom: 4 }}
                  >
                    OFFICER REVIEW NOTE (REFLECTED IN DOSSIER)
                  </label>
                  <textarea
                    id={`note-${f.id}`}
                    rows={2}
                    className="textarea"
                    placeholder="Record optional verification note, instruction, or caveat…"
                    value={rev.note}
                    onChange={(e) => updateFindingReview(f.id, rev.status, e.target.value)}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion Summary Box */}
      {state.reviewCompleted ? (
        <div className="panel panel-green">
          <div className="panel-header">
            <h2 className="panel-title">
              <CheckCircle2 size={15} color="var(--status-green)" />
              Investigation-Support Review Session Recorded (Draft Only)
            </h2>
            <span className="mono muted" style={{ fontSize: 10.5 }}>
              {state.reviewCompletedAt}
            </span>
          </div>
          <div className="panel-body stack-md">
            <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>
              Officer disposition has been recorded locally for synthetic case{' '}
              <span className="mono">{CASE_INFO.reference}</span> ({acceptedCount} accepted,{' '}
              {verifyCount} flagged for verification, {rejectedCount} rejected, {pendingCount}{' '}
              pending). No statutory filing, external notification, website blocking, or real-world
              action has been executed.
            </div>
            <div
              style={{
                padding: '14px 16px',
                background: 'var(--bg-input)',
                border: '1px solid var(--accent-border)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center',
              }}
            >
              <div className="row" style={{ justifyContent: 'center', gap: 8, marginBottom: 4 }}>
                <ShieldCheck size={16} color="var(--accent)" />
                <span className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.08em' }}>
                  {APP_CONFIG.projectName} · CORE PRINCIPLE
                </span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
                “{APP_CONFIG.closingPrinciple}”
              </div>
              <div className="muted" style={{ fontSize: 11, marginTop: 4 }}>
                {APP_CONFIG.dossierDisclaimer}
              </div>
            </div>
            <div className="row-wrap">
              <button type="button" className="btn btn-primary" onClick={() => navigate('dossier')}>
                <FileText size={14} />
                View Updated Dossier
              </button>
              <button type="button" className="btn" onClick={() => window.print()}>
                <Printer size={14} />
                Print Draft
              </button>
              <button type="button" className="btn" onClick={() => exportDraftDossier(state)}>
                <Download size={14} />
                Export Draft (.txt)
              </button>
              <button type="button" className="btn btn-ghost" onClick={resetDemo}>
                <RotateCcw size={14} />
                Reset Demonstration
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="panel panel-accent">
          <div className="panel-body row-between">
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13.5 }}>
                Finalise Draft Review Session
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Records officer disposition locally within this demo session. Does not submit any
                official police report or court filing.
              </div>
            </div>
            <div className="row-wrap">
              <button type="button" className="btn" onClick={() => exportDraftDossier(state)}>
                <Download size={13} />
                Export Draft
              </button>
              <button type="button" className="btn btn-primary" onClick={completeOfficerReview}>
                <CheckCircle2 size={14} />
                Record Officer Review (Draft Only)
              </button>
            </div>
          </div>
        </div>
      )}

      <ActionBar
        backLabel="Complete Dossier"
        onBack={() => navigate('dossier')}
        summaryText="Only Accepted findings proceed to recommendations for authorised outcomes. Competent authority retains takedown/legal action."
        secondaryAction={{
          label: state.assessmentPaused ? 'Resume Assessment' : 'Pause Assessment',
          onClick: () =>
            toggleAssessmentPaused(
              !state.assessmentPaused,
              'Paused at Stage 7 Officer Review pending additional verification.'
            ),
          variant: 'amber',
        }}
        primaryLabel="Rejected? Reassess Stage 4"
        onPrimary={() => triggerReassessmentLoop('Stage 7')}
      />
    </div>
  );
}
