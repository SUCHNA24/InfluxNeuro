import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Play, RotateCcw, Sparkles } from 'lucide-react';
import './MemorySequence.css';

function sleep(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export function MemorySequence() {
  const navigate = useNavigate();
  const [level, setLevel] = useState(3);
  const [best, setBest] = useState(3);
  const [litTile, setLitTile] = useState<number | null>(null);
  const [badTile, setBadTile] = useState<number | null>(null);
  const [status, setStatus] = useState('Press Start to watch the glowing pattern.');
  const [busy, setBusy] = useState(true);
  const [started, setStarted] = useState(false);

  const sequenceRef = useRef<number[]>([]);
  const posRef = useRef(0);
  const failsRef = useRef(0);
  const levelRef = useRef(3);
  const runIdRef = useRef(0);

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
    };
  }, []);

  const playRound = useCallback(async (targetLevel: number) => {
    const myRun = ++runIdRef.current;
    setBusy(true);
    posRef.current = 0;
    levelRef.current = targetLevel;
    setLevel(targetLevel);
    setBadTile(null);
    setLitTile(null);
    setStatus('Watch carefully…');

    const seq = Array.from({ length: targetLevel }, () => Math.floor(Math.random() * 9));
    sequenceRef.current = seq;

    await sleep(450);
    for (const tileIdx of seq) {
      if (runIdRef.current !== myRun) return;
      setLitTile(tileIdx);
      await sleep(430);
      if (runIdRef.current !== myRun) return;
      setLitTile(null);
      await sleep(180);
    }

    if (runIdRef.current !== myRun) return;
    setStatus('Your turn! Repeat the pattern.');
    setBusy(false);
  }, []);

  const handleStart = () => {
    setStarted(true);
    failsRef.current = 0;
    playRound(3);
  };

  const handleTap = async (idx: number) => {
    if (busy) return;
    const myRun = runIdRef.current;

    setLitTile(idx);
    window.setTimeout(() => {
      if (runIdRef.current === myRun) setLitTile((cur) => (cur === idx ? null : cur));
    }, 180);

    const expected = sequenceRef.current[posRef.current];
    if (idx !== expected) {
      setBusy(true);
      setBadTile(idx);
      failsRef.current += 1;

      let nextLvl = levelRef.current;
      if (failsRef.current >= 2 && nextLvl > 2) {
        nextLvl -= 1;
        failsRef.current = 0;
        setStatus("Almost! Let's ease the length down by 1 step.");
      } else {
        setStatus('Close! Watch the pattern again.');
      }

      await sleep(850);
      if (runIdRef.current !== myRun) return;
      setBadTile(null);
      playRound(nextLvl);
      return;
    }

    posRef.current += 1;
    if (posRef.current === sequenceRef.current.length) {
      setBusy(true);
      failsRef.current = 0;
      const nextLvl = levelRef.current + 1;
      setBest((prev) => Math.max(prev, levelRef.current));
      setStatus('Nice! Pattern recalled — stepping up ✨');
      await sleep(900);
      if (runIdRef.current !== myRun) return;
      playRound(nextLvl);
    }
  };

  return (
    <div className="page-container ms-page">
      <button type="button" className="ms-back-pill" onClick={() => navigate('/memory-lab')}>
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to Memory Lab</span>
      </button>

      <section className="ms-card" aria-labelledby="ms-title">
        <div className="ms-header">
          <div className="ms-icon" aria-hidden="true">
            <Brain size={24} />
          </div>
          <div>
            <span className="ms-eyebrow">MEMORY GALAXY • SEQUENTIAL MEMORY</span>
            <h1 id="ms-title">Memory Sequence</h1>
          </div>
        </div>

        <div className="ms-stats">
          <div className="ms-pill">
            Pattern Length: <strong>{level}</strong>
          </div>
          <div className="ms-pill is-highlight">
            <Sparkles size={14} aria-hidden="true" /> Best: <strong>{best}</strong>
          </div>
        </div>

        <div className="ms-grid" role="group" aria-label="3 by 3 memory pattern grid">
          {Array.from({ length: 9 }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`ms-tile ${litTile === i ? 'is-lit' : ''} ${badTile === i ? 'is-bad' : ''}`}
              onClick={() => handleTap(i)}
              aria-label={`Pattern tile ${i + 1}`}
            />
          ))}
        </div>

        <div className="ms-status" role="status" aria-live="polite">
          {status}
        </div>

        <button type="button" className="ms-start-btn" onClick={handleStart}>
          {started ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} fill="currentColor" aria-hidden="true" />}
          <span>{started ? 'Restart' : 'Start Practice'}</span>
        </button>

        <p className="ms-note">
          Adaptive difficulty: steps up with consistent recall and eases gently if you miss twice.
        </p>
      </section>
    </div>
  );
}
