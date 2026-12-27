import { Check, PauseCircle, RotateCcw } from 'lucide-react';
import { REASONING_PHASES, SEVEN_STAGE_WORKFLOW } from '../data/config';
import { useInvestigation } from '../state/InvestigationContext';
import type { ReasoningPhase } from '../types/investigation';

export function WorkflowBackbone({ activePhase }: { activePhase: ReasoningPhase }) {
  const { state, navigate, toggleAssessmentPaused } = useInvestigation();

  const activeStageObj =
    SEVEN_STAGE_WORKFLOW.find((s) =>
      (s.screens as readonly string[]).includes(state.currentScreen)
    ) || SEVEN_STAGE_WORKFLOW[2];

  const isStageDone = (stageNum: number): boolean => {
    if (stageNum === 1) return state.intakeProcessed;
    if (stageNum === 2) return state.extractionConfirmed;
    if (stageNum === 3) return state.visitedScreens.includes('assessment') && !state.infoGapFlagged && !state.assessmentPaused;
    if (stageNum === 4) return state.urlStrategyOutcome !== 'not_started';
    if (stageNum === 5) return state.txnExecuted;
    if (stageNum === 6) return state.visitedScreens.includes('dossier');
    if (stageNum === 7) return state.reviewCompleted;
    return false;
  };

  const activePhaseIdx = REASONING_PHASES.indexOf(activePhase);

  return (
    <div className="backbone-strip no-print">
      {/* Row 1: Unified 7-Stage Adaptive Investigation Backbone */}
      <div className="backbone-stages" role="navigation" aria-label="Seven-stage adaptive workflow">
        {SEVEN_STAGE_WORKFLOW.map((st, idx) => {
          const active = st.stage === activeStageObj.stage;
          const done = !active && isStageDone(st.stage);
          return (
            <div key={st.stage} className="row" style={{ gap: 4 }}>
              <button
                type="button"
                className={`stage-pill ${active ? 'active' : ''} ${done ? 'done' : ''} ${
                  state.assessmentPaused && active ? 'paused' : ''
                }`}
                title={`Stage ${st.stage}: ${st.capability}`}
                onClick={() => navigate(st.targetScreen)}
              >
                <span className="stage-pill-num">
                  {done ? <Check size={9} strokeWidth={3} /> : st.stage}
                </span>
                <span>{st.short}</span>
              </button>
              {idx < SEVEN_STAGE_WORKFLOW.length - 1 && (
                <span className="muted" style={{ fontSize: 10 }}>→</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Row 2: Central Adaptive Agent Orchestrator Cycle + Loop indicators */}
      <div className="row-between" style={{ gap: 10, paddingTop: 5 }}>
        <div className="cycle-steps" style={{ gap: 4 }} aria-label="Central adaptive agent cycle">
          {REASONING_PHASES.map((phase, idx) => (
            <div key={phase} className="row" style={{ gap: 4 }}>
              <span
                className={`cycle-micro ${
                  phase === activePhase
                    ? 'active'
                    : idx < activePhaseIdx
                      ? 'done'
                      : ''
                }`}
              >
                {phase}
              </span>
              {idx < REASONING_PHASES.length - 1 && (
                <span className="muted" style={{ fontSize: 9 }}>→</span>
              )}
            </div>
          ))}
        </div>
        <div className="row" style={{ gap: 8 }}>
          {state.reassessCount > 0 && (
            <span className="badge badge-correlation" style={{ fontSize: 9.5 }}>
              <RotateCcw size={9} /> Reassess ×{state.reassessCount}
            </span>
          )}
          {state.assessmentPaused && (
            <button
              type="button"
              className="badge badge-unresolved"
              style={{ fontSize: 9.5, cursor: 'pointer', background: 'var(--status-amber-soft)', color: '#f0be6a', borderColor: 'var(--status-amber-border)' }}
              onClick={() => toggleAssessmentPaused(false)}
              title="Click to resume paused assessment"
            >
              <PauseCircle size={10} /> Assessment Paused — Resume
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
