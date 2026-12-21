import { useState } from 'react';
import { CheckCircle2, Feather } from 'lucide-react';
import './MindCheck.css';

const MOODS = [
  { name: 'Great', emoji: '😄' },
  { name: 'Good', emoji: '🙂' },
  { name: 'Okay', emoji: '😐' },
  { name: 'Low', emoji: '😔' },
  { name: 'Stressed', emoji: '😣' },
] as const;

export function MindCheck() {
  const [selectedMood, setSelectedMood] = useState<string>('Good');
  const [energy, setEnergy] = useState<number>(7);
  const [sleep, setSleep] = useState<number>(6);
  const [stress, setStress] = useState<number>(3);
  const [journal, setJournal] = useState<string>('');
  const [saved, setSaved] = useState<boolean>(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      localStorage.setItem('synqora-daily-mood', selectedMood);
    } catch {
      // ignore storage errors
    }
    setSaved(true);
  };

  return (
    <div className="page-container mc-rose-page">
      <header className="mc-rose-header">
        <h1>
          Mind Check <span aria-hidden="true">💗</span>
        </h1>
        <p className="page-description mc-rose-sub">
          Reflect, record, and understand your emotions.
        </p>
      </header>

      <form className="mc-rose-grid" onSubmit={handleSubmit}>
        {/* Left Card: Mood Faces + 3 Sliders */}
        <section className="mc-rose-card" aria-labelledby="mc-mood-q">
          <h2 id="mc-mood-q">How are you feeling today?</h2>

          <div className="mc-faces-row" role="radiogroup" aria-label="Mood rating">
            {MOODS.map((m) => {
              const active = selectedMood === m.name;
              return (
                <button
                  key={m.name}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`mc-face-btn ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedMood(m.name);
                    setSaved(false);
                  }}
                >
                  <span aria-hidden="true">{m.emoji}</span>
                  <small>{m.name}</small>
                </button>
              );
            })}
          </div>

          <div className="mc-sliders-list">
            <div className="mc-slider-row">
              <label htmlFor="mc-energy">Energy Level</label>
              <input
                id="mc-energy"
                type="range"
                min={1}
                max={10}
                value={energy}
                onChange={(e) => {
                  setEnergy(Number(e.target.value));
                  setSaved(false);
                }}
              />
              <span>{energy}/10</span>
            </div>

            <div className="mc-slider-row">
              <label htmlFor="mc-sleep">Sleep Quality</label>
              <input
                id="mc-sleep"
                type="range"
                min={1}
                max={10}
                value={sleep}
                onChange={(e) => {
                  setSleep(Number(e.target.value));
                  setSaved(false);
                }}
              />
              <span>{sleep}/10</span>
            </div>

            <div className="mc-slider-row">
              <label htmlFor="mc-stress">Stress Level</label>
              <input
                id="mc-stress"
                type="range"
                min={1}
                max={10}
                value={stress}
                onChange={(e) => {
                  setStress(Number(e.target.value));
                  setSaved(false);
                }}
              />
              <span>{stress}/10</span>
            </div>
          </div>
        </section>

        {/* Right Card: Optional Journal + Save CTA */}
        <section className="mc-rose-card mc-journal-card" aria-labelledby="mc-journal-title">
          <div className="mc-journal-head">
            <Feather size={17} aria-hidden="true" />
            <h2 id="mc-journal-title">Journal (Optional)</h2>
          </div>

          <textarea
            rows={7}
            className="mc-journal-textarea"
            placeholder="Write your thoughts, feelings, or anything on your mind..."
            aria-label="Journal reflection"
            value={journal}
            onChange={(e) => {
              setJournal(e.target.value);
              setSaved(false);
            }}
          />

          <button type="submit" className="mc-save-pill">
            Save Check-in
          </button>

          {saved && (
            <div className="mc-saved-banner" role="status" aria-live="polite">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Check-in saved ({selectedMood}, Energy {energy}/10).</span>
            </div>
          )}
        </section>
      </form>
    </div>
  );
}
