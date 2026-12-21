import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play, RotateCcw, Zap } from 'lucide-react';
import './NumberRecall.css';

function generateDigits(length: number): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += String(Math.floor(Math.random() * 10));
  }
  return result;
}

export function NumberRecall() {
  const navigate = useNavigate();
  const [digitsLength, setDigitsLength] = useState(4);
  const [bestLength, setBestLength] = useState(4);
  const [phase, setPhase] = useState<'ready' | 'memorize' | 'recall' | 'feedback'>('ready');
  const [target, setTarget] = useState('');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startRound = (len: number) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const nextTarget = generateDigits(len);
    setDigitsLength(len);
    setTarget(nextTarget);
    setAnswer('');
    setFeedback(null);
    setPhase('memorize');

    const viewMs = Math.min(4200, 1400 + len * 420);
    timerRef.current = window.setTimeout(() => {
      setPhase('recall');
    }, viewMs);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = answer.replace(/\s+/g, '');
    if (!cleaned) return;

    const ok = cleaned === target;
    if (ok) {
      const nextBest = Math.max(bestLength, digitsLength);
      setBestLength(nextBest);
      setFeedback({
        ok: true,
        text: `Spot on! ${target} recalled cleanly. Ready for ${digitsLength + 1} digits?`,
      });
      setDigitsLength((l) => Math.min(10, l + 1));
    } else {
      setFeedback({
        ok: false,
        text: `Shown: ${target} • You entered: ${cleaned}. Let's practise at ${Math.max(3, digitsLength - 1)} digits.`,
      });
      setDigitsLength((l) => Math.max(3, l - 1));
    }
    setPhase('feedback');
  };

  return (
    <div className="page-container nr-page">
      <button type="button" className="nr-back-pill" onClick={() => navigate('/memory-lab')}>
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to Memory Lab</span>
      </button>

      <section className="nr-card" aria-labelledby="nr-title">
        <div className="nr-header">
          <div className="nr-icon" aria-hidden="true">
            <Zap size={24} />
          </div>
          <div>
            <span className="nr-eyebrow">NUMBER NEBULA • WORKING MEMORY</span>
            <h1 id="nr-title">Number Recall</h1>
          </div>
        </div>

        <div className="nr-stats">
          <span className="nr-pill">Current Span: <strong>{digitsLength} digits</strong></span>
          <span className="nr-pill is-accent">Best Span: <strong>{bestLength} digits</strong></span>
        </div>

        {phase === 'ready' && (
          <div className="nr-stage">
            <p>Watch the number sequence briefly, then type it back from memory.</p>
            <button type="button" className="nr-primary-btn" onClick={() => startRound(digitsLength)}>
              <Play size={16} fill="currentColor" aria-hidden="true" />
              <span>Start Round</span>
            </button>
          </div>
        )}

        {phase === 'memorize' && (
          <div className="nr-stage" role="status" aria-live="polite">
            <span className="nr-hint">Memorize this sequence…</span>
            <div className="nr-digits-display">{target.split('').join(' ')}</div>
          </div>
        )}

        {phase === 'recall' && (
          <form className="nr-form" onSubmit={handleSubmit}>
            <label htmlFor="nr-input">Type the numbers you saw:</label>
            <input
              id="nr-input"
              type="text"
              inputMode="numeric"
              autoFocus
              placeholder="e.g. 7392"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <button type="submit" className="nr-primary-btn">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Check Recall</span>
            </button>
          </form>
        )}

        {phase === 'feedback' && feedback && (
          <div className="nr-stage">
            <div className={`nr-feedback ${feedback.ok ? 'is-ok' : 'is-try'}`} role="status">
              {feedback.text}
            </div>
            <button type="button" className="nr-primary-btn" onClick={() => startRound(digitsLength)}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>Next Round ({digitsLength} digits)</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
