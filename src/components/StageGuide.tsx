import { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { STAGE_GUIDES } from '../data/stageGuides';
import { useInvestigation } from '../state/InvestigationContext';
import type { ScreenId } from '../types/investigation';

interface StageGuideProps {
  screenId: ScreenId;
}

export function StageGuide({ screenId }: StageGuideProps) {
  const { state } = useInvestigation();
  const [expanded, setExpanded] = useState(false);

  // Collapse on screen transition so primary workspace stays uncluttered
  useEffect(() => {
    setExpanded(false);
  }, [screenId]);

  const guide = STAGE_GUIDES[screenId];
  if (!guide) return null;

  const getStatusLabel = () => {
    if (screenId === 'url_analysis' && state.urlStrategyOutcome === 'rejected_by_officer') {
      return { label: 'Rejected by Officer', cls: 'badge-correlation' };
    }
    if (
      (screenId === 'intake' && state.intakeProcessed) ||
      (screenId === 'extraction' && state.extractionConfirmed) ||
      (screenId === 'url_analysis' && state.urlExecuted) ||
      (screenId === 'txn_analysis' && state.txnExecuted) ||
      (screenId === 'officer_review' && state.reviewCompleted)
    ) {
      return { label: 'Completed', cls: 'badge-validated' };
    }
    return { label: 'Current Step', cls: 'badge-hypothesis' };
  };

  const st = getStatusLabel();

  return (
    <section
      className="stage-guide no-print"
      aria-label="Plain-language explanation of this screen"
    >
      <button
        type="button"
        className="stage-guide-toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <div className="row" style={{ gap: 9, minWidth: 0, flex: 1 }}>
          <BookOpen size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
          <span
            className="mono"
            style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.07em', whiteSpace: 'nowrap' }}
          >
            STAGE GUIDE
          </span>
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-secondary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: expanded ? 'normal' : 'nowrap',
              textAlign: 'left',
            }}
          >
            {guide.oneLine}
          </span>
        </div>
        <div className="row" style={{ gap: 8, flexShrink: 0 }}>
          <span className={`badge ${st.cls}`} style={{ fontSize: 9.5 }}>
            {st.label}
          </span>
          <span className="row muted" style={{ fontSize: 11, gap: 3 }}>
            {expanded ? (
              <>
                Hide <ChevronUp size={13} />
              </>
            ) : (
              <>
                Explain <ChevronDown size={13} />
              </>
            )}
          </span>
        </div>
      </button>

      {expanded && (
        <div className="stage-guide-body">
          <div className="stage-guide-grid">
            <div>
              <div className="cer-block-label">1. Information Examined</div>
              <p className="cer-block-text">{guide.examined}</p>
            </div>
            <div>
              <div className="cer-block-label">2. Why It Is Examined</div>
              <p className="cer-block-text">{guide.why}</p>
            </div>
            <div>
              <div className="cer-block-label">3. Operation Performed</div>
              <p className="cer-block-text">{guide.operation}</p>
            </div>
            <div>
              <div className="cer-block-label">4. Result Obtained / Expected</div>
              <p className="cer-block-text">{guide.result}</p>
            </div>
            <div>
              <div className="cer-block-label">5. What It Establishes</div>
              <p className="cer-block-text" style={{ color: '#e6c280' }}>
                {guide.takeaway}
              </p>
            </div>
            <div>
              <div className="cer-block-label">6. Limitations &amp; Boundaries</div>
              <p className="cer-block-text" style={{ color: 'var(--text-muted)' }}>
                {guide.limitations || 'Simulated synthetic demonstration only; verify independently through authorised channels before consequential action.'}
              </p>
            </div>
            <div style={{ gridColumn: '1 / -1', borderTop: '1px solid var(--border-subtle)', paddingTop: 8 }}>
              <div className="cer-block-label">7. What You Can Do Next</div>
              <p className="cer-block-text" style={{ color: 'var(--text-primary)' }}>
                {guide.nextStep}
              </p>
            </div>
          </div>

          {guide.terms && guide.terms.length > 0 && (
            <div className="stage-guide-terms">
              <span className="mono muted" style={{ fontSize: 9.5, letterSpacing: '0.08em' }}>
                PLAIN-LANGUAGE TERMS:
              </span>
              {guide.terms.map((t) => (
                <span key={t.term} style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{t.term}:</strong> {t.meaning}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
