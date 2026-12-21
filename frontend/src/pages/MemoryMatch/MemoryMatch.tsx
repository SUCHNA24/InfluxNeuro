import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Cherry,
  Cloud,
  Compass,
  Feather,
  Flame,
  Flower2,
  Heart,
  Leaf,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sprout,
  Star,
  Sun,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './MemoryMatch.css';

type GridSize = 4 | 5 | 8;

type CardItem = {
  id: number;
  iconKey: string;
  matched: boolean;
};

const ICON_MAP: Record<string, LucideIcon> = {
  flower: Flower2,
  leaf: Leaf,
  cherry: Cherry,
  sprout: Sprout,
  sparkles: Sparkles,
  sun: Sun,
  moon: Moon,
  heart: Heart,
  star: Star,
  cloud: Cloud,
  compass: Compass,
  flame: Flame,
  feather: Feather,
  award: Award,
};

const ICON_KEYS = Object.keys(ICON_MAP);

function createDeck(size: GridSize): CardItem[] {
  const total = size * size;
  const pairsCount = Math.floor(total / 2);
  const chosen: string[] = [];

  for (let i = 0; i < pairsCount; i++) {
    const key = ICON_KEYS[i % ICON_KEYS.length];
    chosen.push(key, key);
  }
  if (total % 2 === 1) chosen.push('flower');

  for (let i = chosen.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
  }

  return chosen.map((iconKey, id) => ({ id, iconKey, matched: false }));
}

function formatTime(totalSeconds: number): string {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function MemoryMatch() {
  const navigate = useNavigate();
  const [gridSize, setGridSize] = useState<GridSize>(4);
  const [cards, setCards] = useState<CardItem[]>(() => createDeck(4));
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [locked, setLocked] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [won, setWon] = useState(false);

  const flipTimeoutRef = useRef<number | null>(null);
  const totalPairs = Math.floor((gridSize * gridSize) / 2);

  useEffect(() => {
    if (!running || paused) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running, paused]);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current !== null) window.clearTimeout(flipTimeoutRef.current);
    };
  }, []);

  const initGame = useCallback((nextSize: GridSize) => {
    if (flipTimeoutRef.current !== null) window.clearTimeout(flipTimeoutRef.current);
    setGridSize(nextSize);
    setCards(createDeck(nextSize));
    setFlippedIds([]);
    setMoves(0);
    setMatches(0);
    setSeconds(0);
    setRunning(false);
    setPaused(false);
    setLocked(false);
    setWon(false);
  }, []);

  const handleCardClick = (card: CardItem) => {
    if (paused || locked || card.matched || flippedIds.includes(card.id) || won) return;
    if (!running) setRunning(true);

    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstId, secondId] = nextFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard && secondCard && firstCard.iconKey === secondCard.iconKey) {
        const nextMatches = matches + 1;
        setCards((prev) =>
          prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, matched: true } : c))
        );
        setMatches(nextMatches);
        setFlippedIds([]);

        if (nextMatches === totalPairs) {
          setRunning(false);
          setWon(true);
        }
      } else {
        setLocked(true);
        flipTimeoutRef.current = window.setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  return (
    <div className="mmg-plum-stage">
      <div className="mmg-blossom-bg" aria-hidden="true" />

      <div className="page-container mmg-plum-container">
        <div className="mmg-top-toolbar">
          <button
            type="button"
            className="mmg-pill-btn"
            onClick={() => navigate('/memory-lab')}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back</span>
          </button>

          <div className="mmg-stats-cluster">
            <div className="mmg-info-pill">
              <Timer size={14} aria-hidden="true" />
              <span>{formatTime(seconds)}</span>
            </div>
            <div className="mmg-info-pill">Moves: {moves}</div>
            <div className="mmg-info-pill">
              Matches: {matches}/{totalPairs}
            </div>
          </div>

          <div className="mmg-controls-cluster">
            {([4, 5, 8] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                className={`mmg-size-chip ${gridSize === sz ? 'active' : ''}`}
                onClick={() => initGame(sz)}
              >
                {sz}×{sz}
              </button>
            ))}
            <button
              type="button"
              className="mmg-round-btn"
              aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}
              aria-pressed={soundOn}
              onClick={() => setSoundOn((v) => !v)}
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <button
              type="button"
              className="mmg-round-btn"
              aria-label={paused ? 'Resume timer' : 'Pause timer'}
              aria-pressed={paused}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              type="button"
              className="mmg-round-btn"
              aria-label="Restart game"
              onClick={() => initGame(gridSize)}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div
          className={`mmg-plum-board size-${gridSize}`}
          role="grid"
          aria-label={`Memory Match ${gridSize} by ${gridSize} board`}
        >
          {cards.map((card) => {
            const isUp = card.matched || flippedIds.includes(card.id);
            const Icon = ICON_MAP[card.iconKey] || Flower2;
            return (
              <button
                key={card.id}
                type="button"
                className={`mmg-plum-tile ${isUp ? 'is-faceup' : ''} ${
                  card.matched ? 'is-matched' : ''
                }`}
                onClick={() => handleCardClick(card)}
                aria-label={isUp ? `${card.iconKey} card` : `Memory card ${card.id + 1}`}
                aria-pressed={isUp}
              >
                {isUp ? (
                  <Icon
                    size={gridSize === 8 ? 18 : 30}
                    className="mmg-front-icon"
                    aria-hidden="true"
                  />
                ) : (
                  <Sprout size={gridSize === 8 ? 16 : 24} className="mmg-back-emblem" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {won && (
          <div className="mmg-win-banner" role="status" aria-live="polite">
            <strong>Well done, Suchna!</strong>
            <span>
              Matched all {totalPairs} pairs in {moves} moves ({formatTime(seconds)}). +100 XP earned!
            </span>
            <button type="button" onClick={() => initGame(gridSize)}>
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
