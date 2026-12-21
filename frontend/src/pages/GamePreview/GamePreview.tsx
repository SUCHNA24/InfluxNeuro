import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Gamepad2 } from 'lucide-react';
import { MemoryMatch } from '../MemoryMatch/MemoryMatch';
import { MemorySequence } from '../MemorySequence/MemorySequence';
import { NumberRecall } from '../NumberRecall/NumberRecall';
import './GamePreview.css';

export function GamePreview() {
  const { game } = useParams<{ game: string }>();
  const navigate = useNavigate();

  const gameTitle = game?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || 'Game';
  const normalized = gameTitle.toLowerCase();

  if (normalized === 'memory match') {
    return <MemoryMatch />;
  }
  if (normalized === 'memory sequence') {
    return <MemorySequence />;
  }
  if (normalized === 'number recall') {
    return <NumberRecall />;
  }

  return (
    <div className="page-container">
      <button className="text-button back-button" onClick={() => navigate('/memory-lab')}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to activities
      </button>
      <div className="game-preview">
        <div className="game-icon violet" aria-hidden="true"><Brain size={30} /></div>
        <div className="eyebrow">GAME PREVIEW</div>
        <h1>{gameTitle}</h1>
        <p>
          Your game screen will be implemented in the next development lesson.
          We will add real game mechanics, timers, scoring and saved results.
        </p>
        <div className="coming-panel">
          <Gamepad2 size={30} aria-hidden="true" />
          <h3>Game engine setup is our next milestone</h3>
          <p>We will build this game using Phaser and React.</p>
        </div>
      </div>
    </div>
  );
}