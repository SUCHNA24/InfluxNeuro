import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Feather,
  HeartHandshake,
  Lightbulb,
  ListChecks,
  Puzzle,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import './MindCheck.css';

const MOODS = [
  { name: 'Great', emoji: '😄' },
  { name: 'Good', emoji: '🙂' },
  { name: 'Okay', emoji: '😐' },
  { name: 'Low', emoji: '😔' },
  { name: 'Stressed', emoji: '😣' },
] as const;

type ToolId = 'cbt' | 'ba' | 'mindful' | 'pst' | 'reg' | 'ipt';

type ApproachTool = {
  id: ToolId;
  featureName: string;
  approachName: string;
  whatItInvolves: string;
};

const APPROACHES: readonly ApproachTool[] = [
  {
    id: 'cbt',
    featureName: 'Thought Explorer',
    approachName: 'Cognitive Behavioural Therapy (CBT)',
    whatItInvolves: 'Exploring relationships between thoughts, emotions, and behaviours.',
  },
  {
    id: 'ba',
    featureName: 'Small Steps',
    approachName: 'Behavioural Activation',
    whatItInvolves: 'Planning manageable, meaningful activities to build steady momentum.',
  },
  {
    id: 'mindful',
    featureName: 'Mindful Moments',
    approachName: 'Mindfulness',
    whatItInvolves: 'Paying gentle, non-judgmental attention to present experiences.',
  },
  {
    id: 'pst',
    featureName: 'Problem Solver',
    approachName: 'Problem-Solving Therapy',
    whatItInvolves: 'Breaking stressful problems down into small, manageable steps.',
  },
  {
    id: 'reg',
    featureName: 'Emotion Skills',
    approachName: 'Emotional Regulation',
    whatItInvolves: 'Recognising emotional waves and calming physical arousal responses.',
  },
  {
    id: 'ipt',
    featureName: 'Connection Journey',
    approachName: 'Interpersonal Therapy (IPT)',
    whatItInvolves: 'Addressing relationship stress and building supportive communication.',
  },
];

const INITIAL_SMALL_STEPS = [
  { id: 's1', label: 'Step outside for 5 minutes of daylight', done: false },
  { id: 's2', label: 'Drink water and tidy one corner of my desk', done: false },
  { id: 's3', label: 'Review 3 study flashcards without pressure', done: false },
  { id: 's4', label: 'Play one calm 3-minute Memory Match round', done: false },
];

const BODY_SIGNALS = ['Tight shoulders', 'Racing thoughts', 'Shallow breath', 'Restless legs', 'Low energy'];

export function MindCheck() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string>('Good');
  const [energy, setEnergy] = useState<number>(7);
  const [sleep, setSleep] = useState<number>(6);
  const [stress, setStress] = useState<number>(3);
  const [journal, setJournal] = useState<string>('');
  const [saved, setSaved] = useState<boolean>(false);

  // Research-Backed Self-Care Toolkit state
  const [activeTool, setActiveTool] = useState<ToolId>('cbt');
  const [cbtThought, setCbtThought] = useState('');
  const [cbtBalance, setCbtBalance] = useState('');
  const [cbtSaved, setCbtSaved] = useState(false);

  const [smallSteps, setSmallSteps] = useState(INITIAL_SMALL_STEPS);
  const [customStep, setCustomStep] = useState('');

  const [senseSee, setSenseSee] = useState('');
  const [senseFeel, setSenseFeel] = useState('');

  const [problemIssue, setProblemIssue] = useState('');
  const [problemStep, setProblemStep] = useState('');

  const [selectedSignals, setSelectedSignals] = useState<string[]>([]);
  const [iptDraft, setIptDraft] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      localStorage.setItem('synqora-daily-mood', selectedMood);
    } catch {
      // ignore storage errors
    }
    setSaved(true);
  };

  const toggleSmallStep = (id: string) => {
    setSmallSteps((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
  };

  const addCustomStep = () => {
    const clean = customStep.trim();
    if (!clean) return;
    setSmallSteps((prev) => [...prev, { id: `cs-${Date.now()}`, label: clean, done: false }]);
    setCustomStep('');
  };

  const toggleSignal = (sig: string) => {
    setSelectedSignals((prev) =>
      prev.includes(sig) ? prev.filter((item) => item !== sig) : [...prev, sig]
    );
  };

  const currentApproach = APPROACHES.find((a) => a.id === activeTool) ?? APPROACHES[0];

  return (
    <div className="page-container mc-rose-page">
      <header className="mc-rose-header">
        <div>
          <h1>
            Mind Check &amp; Guided Tools <span aria-hidden="true">💗</span>
          </h1>
          <p className="page-description mc-rose-sub">
            Reflect on your emotions and practise research-informed self-care skills at your pace.
          </p>
        </div>

        <button
          type="button"
          className="mc-calm-shortcut"
          onClick={() => navigate('/first-aid')}
        >
          <HeartHandshake size={15} aria-hidden="true" />
          <span>Need Calm? First-Aid Room</span>
        </button>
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

      {/* Research-Backed Psychological Approaches Toolkit */}
      <section className="mc-tools-section" aria-labelledby="mc-tools-heading">
        <div className="mc-tools-head">
          <div>
            <span className="mc-tools-eyebrow">RESEARCH-INFORMED PSYCHOLOGICAL TOOLS</span>
            <h2 id="mc-tools-heading">Interactive Self-Care Skills</h2>
            <p>
              Practical interactive exercises inspired by structured psychological frameworks — pick
              the skill that fits what you are navigating right now.
            </p>
          </div>
        </div>

        <div className="mc-tools-tabs" role="tablist" aria-label="Psychological skill tools">
          {APPROACHES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeTool === item.id}
              className="mc-tool-tab"
              onClick={() => setActiveTool(item.id)}
            >
              <strong>{item.featureName}</strong>
              <span>{item.approachName}</span>
            </button>
          ))}
        </div>

        <article className="mc-tool-panel" role="tabpanel">
          <div className="mc-tool-meta">
            <span className="mc-tool-approach-pill">{currentApproach.approachName}</span>
            <h3>{currentApproach.featureName}</h3>
            <p>{currentApproach.whatItInvolves}</p>
          </div>

          {activeTool === 'cbt' && (
            <div className="mc-tool-body">
              <label className="mc-field">
                <span>1. Notice a stressful thought right now</span>
                <input
                  type="text"
                  placeholder="e.g., I'm going to forget everything in tomorrow's exam..."
                  value={cbtThought}
                  onChange={(e) => {
                    setCbtThought(e.target.value);
                    setCbtSaved(false);
                  }}
                />
              </label>
              <label className="mc-field">
                <span>2. Write a gentler, more balanced thought (based on real evidence)</span>
                <input
                  type="text"
                  placeholder="e.g., Being nervous is normal; reviewing core points one by one helps..."
                  value={cbtBalance}
                  onChange={(e) => {
                    setCbtBalance(e.target.value);
                    setCbtSaved(false);
                  }}
                />
              </label>
              <div className="mc-tool-foot">
                <button
                  type="button"
                  className="mc-action-btn"
                  onClick={() => setCbtSaved(true)}
                >
                  <Lightbulb size={15} aria-hidden="true" />
                  <span>Save Thought Reframe</span>
                </button>
                {cbtSaved && <span className="mc-inline-ok">Reframe noted for reflection.</span>}
              </div>
            </div>
          )}

          {activeTool === 'ba' && (
            <div className="mc-tool-body">
              <div className="mc-steps-list">
                {smallSteps.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`mc-step-item ${s.done ? 'is-done' : ''}`}
                    onClick={() => toggleSmallStep(s.id)}
                  >
                    <span className={`mc-step-check ${s.done ? 'checked' : ''}`}>
                      {s.done && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
              <div className="mc-add-row">
                <input
                  type="text"
                  placeholder="Add one tiny 5-minute activity..."
                  value={customStep}
                  onChange={(e) => setCustomStep(e.target.value)}
                />
                <button type="button" className="mc-action-btn" onClick={addCustomStep}>
                  <ListChecks size={15} aria-hidden="true" />
                  <span>Add Step</span>
                </button>
              </div>
            </div>
          )}

          {activeTool === 'mindful' && (
            <div className="mc-tool-body">
              <label className="mc-field">
                <span>Right now, name 2 things you can see around you</span>
                <input
                  type="text"
                  placeholder="e.g., Warm lamp light, a notebook on my desk..."
                  value={senseSee}
                  onChange={(e) => setSenseSee(e.target.value)}
                />
              </label>
              <label className="mc-field">
                <span>Notice 1 physical sensation (feet on the floor, air on your hands)</span>
                <input
                  type="text"
                  placeholder="e.g., Cool floor under my feet, slower shoulders..."
                  value={senseFeel}
                  onChange={(e) => setSenseFeel(e.target.value)}
                />
              </label>
              <div className="mc-tool-foot">
                <button
                  type="button"
                  className="mc-action-btn"
                  onClick={() => navigate('/mind-motion')}
                >
                  <Wind size={15} aria-hidden="true" />
                  <span>Continue with 4-7-8 Breathing</span>
                </button>
              </div>
            </div>
          )}

          {activeTool === 'pst' && (
            <div className="mc-tool-body">
              <label className="mc-field">
                <span>What single problem feels stuck right now?</span>
                <input
                  type="text"
                  placeholder="e.g., Behind on three lecture chapters..."
                  value={problemIssue}
                  onChange={(e) => setProblemIssue(e.target.value)}
                />
              </label>
              <label className="mc-field">
                <span>What is the smallest 10-minute first step?</span>
                <input
                  type="text"
                  placeholder="e.g., Skim Chapter 1 summary headings only..."
                  value={problemStep}
                  onChange={(e) => setProblemStep(e.target.value)}
                />
              </label>
              <div className="mc-tool-foot">
                <button
                  type="button"
                  className="mc-action-btn"
                  onClick={() => navigate('/ai-buddy')}
                >
                  <Puzzle size={15} aria-hidden="true" />
                  <span>Break It Down with Dippy (Action Mode)</span>
                </button>
              </div>
            </div>
          )}

          {activeTool === 'reg' && (
            <div className="mc-tool-body">
              <p className="mc-reg-prompt">
                Notice what your body is signalling right now (tap any that fit):
              </p>
              <div className="mc-signal-chips">
                {BODY_SIGNALS.map((sig) => {
                  const on = selectedSignals.includes(sig);
                  return (
                    <button
                      key={sig}
                      type="button"
                      className={`mc-signal-chip ${on ? 'is-on' : ''}`}
                      onClick={() => toggleSignal(sig)}
                    >
                      {sig}
                    </button>
                  );
                })}
              </div>
              <div className="mc-tool-foot">
                <button
                  type="button"
                  className="mc-action-btn"
                  onClick={() => navigate('/first-aid')}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Open 60-Second Calm Reset</span>
                </button>
              </div>
            </div>
          )}

          {activeTool === 'ipt' && (
            <div className="mc-tool-body">
              <label className="mc-field">
                <span>Draft a low-pressure message to someone you trust</span>
                <input
                  type="text"
                  placeholder="e.g., Hey, tough week — free to grab chai or talk for 10 mins?"
                  value={iptDraft}
                  onChange={(e) => setIptDraft(e.target.value)}
                />
              </label>
              <div className="mc-tool-foot">
                <button
                  type="button"
                  className="mc-action-btn"
                  onClick={() => navigate('/support')}
                >
                  <Users size={15} aria-hidden="true" />
                  <span>Open Trusted Contacts &amp; Support</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          <p className="mc-who-note">
            <BookOpen size={14} aria-hidden="true" />
            <span>
              The WHO recommends structured psychological interventions (such as CBT, behavioural
              activation, interpersonal therapy, and problem-solving therapy) delivered with
              qualified care. An AI app does not claim to deliver equivalent clinical treatment.
            </span>
          </p>
        </article>
      </section>
    </div>
  );
}
