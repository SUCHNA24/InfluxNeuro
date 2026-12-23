import { useEffect, useRef, useState } from 'react';
import { Clock, Pause, Play, RotateCcw } from 'lucide-react';
import meditationArt from '../../assets/wellness-meditation-art.jpg';
import { BrainExplorer3D } from '../../components/BrainExplorer3D/BrainExplorer3D';
import { EmotionalCheckIn } from '../../components/EmotionalCheckIn/EmotionalCheckIn';
import './MindMotion.css';

type Category = 'All' | 'Mood Check-in' | 'Breathing' | 'Meditation' | 'Yoga' | 'Stretching';

type ActivityItem = {
  id: string;
  category: Exclude<Category, 'All' | 'Mood Check-in'>;
  title: string;
  duration: string;
  emoji: string;
};

const CATEGORIES: Category[] = [
  'All',
  'Mood Check-in',
  'Breathing',
  'Meditation',
  'Yoga',
  'Stretching',
];

const SIDE_ACTIVITIES: ActivityItem[] = [
  { id: 'yoga', category: 'Yoga', title: 'Morning Yoga', duration: '10 min', emoji: '🧘‍♀️' },
  { id: 'stretch', category: 'Stretching', title: 'Desk Stretch', duration: '5 min', emoji: '🤸' },
  { id: 'meditation', category: 'Meditation', title: 'Guided Meditation', duration: '8 min', emoji: '🪷' },
];

export function MindMotion() {
  const [category, setCategory] = useState<Category>('All');
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(300);
  const [tick, setTick] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const breathRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
      setTick((t) => t + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const cycleSec = tick % 19;
  const phaseLabel = !running && tick === 0 ? '4-7-8 Breathing' : cycleSec < 4 ? 'Inhale (4s)' : cycleSec < 11 ? 'Hold (7s)' : 'Exhale (8s)';
  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');

  const visibleSide =
    category === 'All' || category === 'Breathing'
      ? SIDE_ACTIVITIES
      : SIDE_ACTIVITIES.filter((a) => a.category === category);

  const showMovementGrid = category !== 'Mood Check-in';
  const showEmotionalCheckIn = category === 'All' || category === 'Mood Check-in';

  return (
    <div className="page-container mm-rose-page">
      <header className="mm-rose-header">
        <h1>
          Mind &amp; Motion <span aria-hidden="true">🪷</span>
        </h1>
        <p className="page-description mm-rose-sub">
          Relax, breathe, move, reflect on your mood, and recharge.
        </p>
      </header>

      <div className="mm-rose-tabs" role="tablist" aria-label="Wellness categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className="mm-rose-tab"
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {showMovementGrid && (
        <div ref={breathRef} className="mm-rose-grid">
        {/* Left Feature Card: 4-7-8 Breathing */}
        <article className="mm-breath-card" aria-labelledby="mm-breath-heading">
          <div className="mm-breath-copy">
            <h2 id="mm-breath-heading">{phaseLabel}</h2>
            <p>Calm your mind and reduce stress.</p>

            <div className="mm-duration-row">
              <Clock size={15} aria-hidden="true" />
              <span>{running || tick > 0 ? `${mins}:${secs}` : '5 min'}</span>
            </div>

            <div className="mm-breath-btns">
              <button
                type="button"
                className="mm-start-pill"
                onClick={() => {
                  if (remaining === 0) {
                    setRemaining(300);
                    setTick(0);
                  }
                  setRunning((v) => !v);
                }}
              >
                <span>{running ? 'Pause' : 'Start'}</span>
                {running ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
              </button>

              {(running || tick > 0) && (
                <button
                  type="button"
                  className="mm-reset-circle"
                  aria-label="Reset breathing session"
                  onClick={() => {
                    setRunning(false);
                    setRemaining(300);
                    setTick(0);
                  }}
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>
          </div>

          <div className={`mm-breath-art ${running ? 'is-breathing' : ''}`}>
            <img src={meditationArt} alt="Guided breathing illustration" />
          </div>
        </article>

        {/* Right Stack: Activity Cards */}
        <div className="mm-side-cards">
          {visibleSide.map((item) => {
            const isPlaying = activeId === item.id;
            return (
              <article className={`mm-side-row ${isPlaying ? 'is-playing' : ''}`} key={item.id}>
                <div className="mm-side-left">
                  <div className="mm-side-thumb" aria-hidden="true">
                    {item.emoji}
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <span>
                      <Clock size={12} aria-hidden="true" /> {item.duration}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mm-side-play"
                  aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
                  aria-pressed={isPlaying}
                  onClick={() => setActiveId(isPlaying ? null : item.id)}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
                </button>
              </article>
            );
          })}
        </div>
      </div>
      )}

      {showEmotionalCheckIn && (
        <EmotionalCheckIn
          onExploreBreathing={() => {
            setCategory('Breathing');
            requestAnimationFrame(() => {
              breathRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          }}
        />
      )}

      {/* Interactive 3D Brain Explorer */}
      <BrainExplorer3D />
    </div>
  );
}
