import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface ProcessingViewProps {
  title: string;
  operationCode: string;
  steps: string[];
  onComplete: () => void;
  durationMs?: number;
}

export function ProcessingView({
  title,
  operationCode,
  steps,
  onComplete,
  durationMs = 1350,
}: ProcessingViewProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    const intervalMs = Math.max(250, Math.floor(durationMs / Math.max(steps.length, 1)));
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      if (current < steps.length) {
        setStepIndex(current);
        setProgress(Math.min(92, Math.round(((current + 1) / (steps.length + 0.3)) * 100)));
      } else {
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(onComplete, 260);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [durationMs, onComplete, steps.length]);

  return (
    <div className="processing-box">
      <div className="row" style={{ justifyContent: 'center', marginBottom: 8 }}>
        <Loader2
          size={18}
          color="var(--accent)"
          style={{ animation: 'traceintel-spin 900ms linear infinite' }}
        />
        <span className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.08em' }}>
          {operationCode} · SIMULATED OPERATION
        </span>
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>{title}</div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 8 }}>
        {steps[Math.min(stepIndex, steps.length - 1)]}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12 }}>
        Deterministic client-side simulation. No external network or live database queries are performed.
      </div>
    </div>
  );
}
