import { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  Check,
  Copy,
  Eye,
  EyeOff,
  Gamepad2,
  Moon,
  Plus,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
} from 'lucide-react';
import './MyGrowth.css';

type GrowthTab = 'journey' | 'mood' | 'timeline' | 'performance' | 'achievements';

type StoredCheckIn = {
  id: string;
  dateISO: string;
  mood: string;
  energy: number;
  stress: number;
  sleep: number;
  note: string;
};

type WellnessGoal = {
  id: string;
  title: string;
  done: boolean;
};

const MOOD_POINTS = [
  { date: 'Nov 16', score: 2.8, label: 'Okay' },
  { date: 'Nov 20', score: 3.1, label: 'Okay' },
  { date: 'Nov 24', score: 2.9, label: 'Okay' },
  { date: 'Nov 28', score: 3.6, label: 'Good' },
  { date: 'Dec 2', score: 3.9, label: 'Good' },
  { date: 'Dec 6', score: 4.3, label: 'Good' },
  { date: 'Dec 10', score: 3.5, label: 'Good' },
  { date: 'Dec 14', score: 3.8, label: 'Good' },
];

const MOOD_LEGEND = [
  { label: 'Great', pct: 18, color: '#a8d5a2' },
  { label: 'Good', pct: 58, color: '#8b3b5c' },
  { label: 'Okay', pct: 14, color: '#f3d085' },
  { label: 'Low', pct: 7, color: '#f2a1b3' },
  { label: 'Stressed', pct: 3, color: '#c48ea6' },
];

const ACTIVITY_BARS = [
  { day: 'Mon', pct: 52 },
  { day: 'Tue', pct: 74 },
  { day: 'Wed', pct: 60 },
  { day: 'Thu', pct: 86 },
  { day: 'Fri', pct: 68 },
  { day: 'Sat', pct: 48 },
  { day: 'Sun', pct: 92 },
];

const SLEEP_STRESS_WEEK = [
  { day: 'Mon', sleep: 7.5, stress: 3, movement: true },
  { day: 'Tue', sleep: 6.0, stress: 6, movement: false },
  { day: 'Wed', sleep: 7.0, stress: 4, movement: true },
  { day: 'Thu', sleep: 5.5, stress: 7, movement: false },
  { day: 'Fri', sleep: 8.0, stress: 3, movement: true },
  { day: 'Sat', sleep: 8.0, stress: 2, movement: true },
  { day: 'Sun', sleep: 7.2, stress: 3, movement: true },
];

const INITIAL_GOALS: WellnessGoal[] = [
  { id: 'g1', title: 'Complete 3 calm movement breaks this week', done: true },
  { id: 'g2', title: 'Aim for 7+ hours of sleep before exam prep days', done: false },
  { id: 'g3', title: 'Check in with one trusted friend or family member', done: true },
];

const INITIAL_SOCIAL = [
  { id: 'so1', label: 'Lunch with study group (30 mins)', done: true },
  { id: 'so2', label: 'Phone call with family / friend', done: true },
  { id: 'so3', label: 'Shared evening walk or tea break', done: false },
];

function loadRecentReflections(): StoredCheckIn[] {
  try {
    const raw = localStorage.getItem('synqora-mood-checkins-v1');
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return (parsed as StoredCheckIn[]).slice(0, 4);
      }
    }
  } catch {
    // ignore read error
  }
  return [
    {
      id: 'ref-1',
      dateISO: 'Recent',
      mood: 'Calm',
      energy: 7,
      stress: 3,
      sleep: 8,
      note: '4-7-8 breathing and a short stretch helped clear my head.',
    },
    {
      id: 'ref-2',
      dateISO: 'Earlier this week',
      mood: 'Overwhelmed',
      energy: 4,
      stress: 8,
      sleep: 5,
      note: 'Too many deadlines at once — taking one small task helped.',
    },
  ];
}

export function MyGrowth() {
  const [tab, setTab] = useState<GrowthTab>('journey');
  const [activeIdx, setActiveIdx] = useState<number>(5);
  const [movementAdded, setMovementAdded] = useState<boolean>(false);
  const [goals, setGoals] = useState<WellnessGoal[]>(INITIAL_GOALS);
  const [newGoal, setNewGoal] = useState<string>('');
  const [socialActivities, setSocialActivities] = useState(INITIAL_SOCIAL);
  const [showSummary, setShowSummary] = useState<boolean>(true);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const reflections = useMemo(() => loadRecentReflections(), []);

  const w = 440;
  const h = 165;
  const padL = 28;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const coords = MOOD_POINTS.map((p, idx) => ({
    x: padL + (idx / (MOOD_POINTS.length - 1)) * plotW,
    y: padT + plotH - ((p.score - 1) / 4) * plotH,
    ...p,
  }));

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const activePoint = coords[activeIdx] || coords[5];

  const handleAddMovementRoutine = () => {
    if (movementAdded) return;
    setMovementAdded(true);
    setGoals((prev) => [
      { id: `mov-${Date.now()}`, title: 'Weekly routine: 10-min movement break 3×/week', done: false },
      ...prev,
    ]);
  };

  const toggleGoal = (id: string) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, done: !g.done } : g)));
  };

  const handleAddGoal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = newGoal.trim();
    if (!clean) return;
    setGoals((prev) => [...prev, { id: `g-${Date.now()}`, title: clean, done: false }]);
    setNewGoal('');
  };

  const toggleSocial = (id: string) => {
    setSocialActivities((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const avgSleep = (
    SLEEP_STRESS_WEEK.reduce((sum, d) => sum + d.sleep, 0) / SLEEP_STRESS_WEEK.length
  ).toFixed(1);
  const avgStress = (
    SLEEP_STRESS_WEEK.reduce((sum, d) => sum + d.stress, 0) / SLEEP_STRESS_WEEK.length
  ).toFixed(1);
  const doneGoalsCount = goals.filter((g) => g.done).length;
  const doneSocialCount = socialActivities.filter((s) => s.done).length;

  const summaryText = `InfluxNeuro Personal Summary: Average sleep ${avgSleep}h/night, self-reported stress ${avgStress}/10, ${doneGoalsCount}/${goals.length} wellness goals & ${doneSocialCount}/${socialActivities.length} social activities completed, 50 memory games finished. (Self-reported reflection, not a clinical assessment.)`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(true);
    }
  };

  return (
    <div className="page-container mg-rose-page">
      <header className="mg-rose-header">
        <h1>
          My Growth &amp; Wellness Journey <span aria-hidden="true">📈</span>
        </h1>
        <p className="page-description mg-rose-sub">
          Understand your moods, sleep, stress, movement, reflections, and cognitive practice over time.
        </p>
      </header>

      {/* Personal Observation Insight Card */}
      <article className="mg-observation-card" aria-live="polite">
        <div className="mg-obs-badge">
          <Sparkles size={15} aria-hidden="true" />
          <span>Personal Journey Observation</span>
        </div>
        <p className="mg-obs-headline">
          “You reported feeling more relaxed on days when you completed a movement activity. Would
          you like to include it in your weekly routine?”
        </p>
        <div className="mg-obs-foot">
          <button
            type="button"
            className={`mg-obs-btn ${movementAdded ? 'is-added' : ''}`}
            onClick={handleAddMovementRoutine}
          >
            {movementAdded ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
            <span>{movementAdded ? 'Added to Weekly Wellness Goals' : 'Include in Weekly Routine'}</span>
          </button>
          <span className="mg-obs-caveat">
            Presented as a personal observation from your logs — not a proven cause-and-effect relationship.
          </span>
        </div>
      </article>

      {/* 4 Stat Cards */}
      <section className="mg-rose-stats" aria-label="Overall progress stats">
        <article className="mg-rose-stat">
          <div className="mg-stat-ico tone-rose" aria-hidden="true">
            <BarChart3 size={18} />
          </div>
          <div>
            <small>Total Activities</small>
            <strong>748</strong>
          </div>
        </article>

        <article className="mg-rose-stat">
          <div className="mg-stat-ico tone-pink" aria-hidden="true">
            <Gamepad2 size={18} />
          </div>
          <div>
            <small>Games Completed</small>
            <strong>50</strong>
          </div>
        </article>

        <article className="mg-rose-stat">
          <div className="mg-stat-ico tone-gold" aria-hidden="true">
            <Star size={18} fill="currentColor" />
          </div>
          <div>
            <small>Total XP</small>
            <strong>2,450</strong>
          </div>
        </article>

        <article className="mg-rose-stat">
          <div className="mg-stat-ico tone-plum" aria-hidden="true">
            <Trophy size={18} />
          </div>
          <div>
            <small>Current Level</small>
            <strong>Lv. 7</strong>
          </div>
        </article>
      </section>

      {/* Navigation Pills */}
      <div className="mg-rose-tabs" role="tablist" aria-label="Analytics views">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'journey'}
          className="mg-rose-tab"
          onClick={() => setTab('journey')}
        >
          Wellness Journey
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'mood'}
          className="mg-rose-tab"
          onClick={() => setTab('mood')}
        >
          Mood Charts
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'timeline'}
          className="mg-rose-tab"
          onClick={() => setTab('timeline')}
        >
          Activity Timeline
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'performance'}
          className="mg-rose-tab"
          onClick={() => setTab('performance')}
        >
          Game Performance
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'achievements'}
          className="mg-rose-tab"
          onClick={() => setTab('achievements')}
        >
          Achievements
        </button>
      </div>

      {tab === 'journey' && (
        <div className="mg-journey-wrap" role="tabpanel">
          <div className="mg-mood-grid">
            {/* Sleep Patterns & Self-Reported Stress */}
            <article className="mg-rose-card">
              <div className="mg-card-head-row">
                <h2>Sleep &amp; Self-Reported Stress</h2>
                <span className="mg-chip-info">
                  <Moon size={13} aria-hidden="true" /> Avg {avgSleep}h • Stress {avgStress}/10
                </span>
              </div>

              <div className="mg-sleep-grid">
                {SLEEP_STRESS_WEEK.map((d) => (
                  <div className="mg-sleep-col" key={d.day}>
                    <div className="mg-sleep-bars">
                      <div
                        className="mg-bar-sleep"
                        style={{ height: `${Math.round((d.sleep / 9) * 100)}%` }}
                        title={`${d.day}: ${d.sleep}h sleep`}
                      />
                      <div
                        className="mg-bar-stress"
                        style={{ height: `${Math.round((d.stress / 10) * 100)}%` }}
                        title={`${d.day}: Stress ${d.stress}/10`}
                      />
                    </div>
                    <span>{d.day}</span>
                    {d.movement && (
                      <small className="mg-move-dot" title="Movement completed">
                        <Activity size={11} aria-hidden="true" />
                      </small>
                    )}
                  </div>
                ))}
              </div>
              <div className="mg-mini-legend">
                <span><i className="dot-sleep" /> Sleep hours</span>
                <span><i className="dot-stress" /> Stress level</span>
                <span><Activity size={12} aria-hidden="true" /> Movement activity completed</span>
              </div>
            </article>

            {/* Wellness Goals + Social Activities */}
            <article className="mg-rose-card">
              <div className="mg-card-head-row">
                <h2>Wellness Goals &amp; Social Activities</h2>
                <span className="mg-chip-info">
                  <Target size={13} aria-hidden="true" /> {doneGoalsCount}/{goals.length} goals
                </span>
              </div>

              <div className="mg-checklist">
                {goals.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`mg-check-row ${g.done ? 'is-done' : ''}`}
                    onClick={() => toggleGoal(g.id)}
                  >
                    <span className={`mg-check-dot ${g.done ? 'checked' : ''}`}>
                      {g.done && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span>{g.title}</span>
                  </button>
                ))}
              </div>

              <form className="mg-goal-form" onSubmit={handleAddGoal}>
                <input
                  type="text"
                  placeholder="Add a personal wellness goal..."
                  aria-label="Add a personal wellness goal"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                />
                <button type="submit">Add</button>
              </form>

              <div className="mg-social-head">
                <Users size={14} aria-hidden="true" />
                <strong>Social Activities</strong>
              </div>
              <div className="mg-social-chips">
                {socialActivities.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`mg-social-chip ${s.done ? 'is-done' : ''}`}
                    onClick={() => toggleSocial(s.id)}
                  >
                    {s.done && <Check size={12} aria-hidden="true" />}
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
            </article>
          </div>

          {/* Personal Reflections + Optional Progress Summary */}
          <div className="mg-mood-grid">
            <article className="mg-rose-card">
              <h2>Recent Personal Reflections</h2>
              <div className="mg-reflections-list">
                {reflections.map((r) => (
                  <div className="mg-reflection-item" key={r.id}>
                    <div className="mg-reflection-top">
                      <strong>{r.mood}</strong>
                      <span>{r.dateISO}</span>
                    </div>
                    <p>{r.note || `Energy ${r.energy}/10 • Sleep ${r.sleep}/10 • Stress ${r.stress}/10`}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="mg-rose-card">
              <div className="mg-card-head-row">
                <h2>Optional Progress Summary</h2>
                <button
                  type="button"
                  className="mg-toggle-summary"
                  onClick={() => setShowSummary((v) => !v)}
                >
                  {showSummary ? <EyeOff size={14} /> : <Eye size={14} />}
                  <span>{showSummary ? 'Hide' : 'Show'}</span>
                </button>
              </div>

              {showSummary ? (
                <>
                  <p className="mg-summary-text">{summaryText}</p>
                  <button type="button" className="mg-copy-summary" onClick={() => void copySummary()}>
                    {copiedSummary ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedSummary ? 'Summary Copied' : 'Copy Optional Summary'}</span>
                  </button>
                </>
              ) : (
                <p className="mg-summary-hidden">
                  Progress summary hidden. Toggle Show whenever you want an overview — no pressure.
                </p>
              )}
              <small className="mg-perf-note">
                Task-specific practice performance &amp; self-reported logs — not a clinical assessment.
              </small>
            </article>
          </div>
        </div>
      )}

      {tab === 'mood' && (
        <div className="mg-mood-grid" role="tabpanel">
          <article className="mg-rose-card">
            <h2>Mood Journey (Last 30 Days)</h2>
            <div className="mg-chart-box">
              <svg viewBox={`0 0 ${w} ${h}`} className="mg-line-svg" role="img" aria-label="Mood score over last 30 days">
                {[1, 2, 3, 4, 5].map((tick) => {
                  const y = padT + plotH - ((tick - 1) / 4) * plotH;
                  return (
                    <g key={tick}>
                      <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="var(--color-border)" strokeWidth="1" />
                      <text x={padL - 8} y={y + 4} textAnchor="end" className="mg-svg-label">
                        {tick}
                      </text>
                    </g>
                  );
                })}

                <polyline
                  fill="none"
                  stroke="#9c486b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePoints}
                />

                {coords.map((pt, idx) => (
                  <g key={pt.date}>
                    <text x={pt.x} y={h - 6} textAnchor="middle" className="mg-svg-label">
                      {pt.date}
                    </text>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={idx === activeIdx ? 6 : 4}
                      fill={idx === activeIdx ? '#6b2743' : '#ffffff'}
                      stroke="#8b3b5c"
                      strokeWidth="2.2"
                      className="mg-pt-dot"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                    />
                  </g>
                ))}
              </svg>

              <div
                className="mg-tooltip-pill"
                style={{
                  left: `${(activePoint.x / w) * 100}%`,
                  top: `${Math.max(4, ((activePoint.y - 42) / h) * 100)}%`,
                }}
              >
                <strong>{activePoint.date}</strong>
                <span>{activePoint.label}</span>
              </div>
            </div>
          </article>

          <article className="mg-rose-card">
            <h2>Mood Distribution</h2>
            <div className="mg-dist-layout">
              <div className="mg-donut-wrap">
                <svg viewBox="0 0 120 120" className="mg-donut-svg" role="img" aria-label="Good 58 percent">
                  <circle cx="60" cy="60" r="42" fill="none" stroke="#f3dce4" strokeWidth="18" />
                  <circle cx="60" cy="60" r="42" fill="none" stroke="#8b3b5c" strokeWidth="18" strokeDasharray="153 264" strokeDashoffset="0" transform="rotate(-90 60 60)" />
                  <circle cx="60" cy="60" r="42" fill="none" stroke="#a8d5a2" strokeWidth="18" strokeDasharray="48 264" strokeDashoffset="-153" transform="rotate(-90 60 60)" />
                  <circle cx="60" cy="60" r="42" fill="none" stroke="#f3d085" strokeWidth="18" strokeDasharray="37 264" strokeDashoffset="-201" transform="rotate(-90 60 60)" />
                  <circle cx="60" cy="60" r="42" fill="none" stroke="#f2a1b3" strokeWidth="18" strokeDasharray="26 264" strokeDashoffset="-238" transform="rotate(-90 60 60)" />
                </svg>
                <div className="mg-donut-center">
                  <small>Good</small>
                  <strong>58%</strong>
                </div>
              </div>

              <div className="mg-legend-list">
                {MOOD_LEGEND.map((item) => (
                  <div className="mg-legend-row" key={item.label}>
                    <span className="mg-legend-dot" style={{ background: item.color }} />
                    <span>{item.label}</span>
                    <strong>{item.pct}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}

      {tab === 'timeline' && (
        <article className="mg-rose-card" role="tabpanel">
          <h2>Weekly Activity Consistency</h2>
          <div className="mg-bars-row">
            {ACTIVITY_BARS.map((bar) => (
              <div className="mg-bar-col" key={bar.day}>
                <div className="mg-bar-track">
                  <div className="mg-bar-fill" style={{ height: `${bar.pct}%` }} />
                </div>
                <span>{bar.day}</span>
              </div>
            ))}
          </div>
        </article>
      )}

      {tab === 'performance' && (
        <div className="mg-perf-cards" role="tabpanel">
          <article className="mg-rose-card">
            <h2>Memory Match</h2>
            <p className="mg-perf-val">92% Accuracy</p>
            <small className="mg-perf-note">Average round time: 01:42 across 24 games</small>
          </article>
          <article className="mg-rose-card">
            <h2>Memory Sequence</h2>
            <p className="mg-perf-val">86% Accuracy</p>
            <small className="mg-perf-note">Longest pattern recalled: 9 steps</small>
          </article>
          <article className="mg-rose-card">
            <h2>Number Recall</h2>
            <p className="mg-perf-val">84% Accuracy</p>
            <small className="mg-perf-note">Average digit span: 7 digits</small>
          </article>
        </div>
      )}

      {tab === 'achievements' && (
        <div className="mg-perf-cards" role="tabpanel">
          {[
            { title: '11-Day Calm Streak', note: 'Checked in every day for 11 days' },
            { title: 'Memory Explorer', note: 'Completed 50 Memory Lab sessions' },
            { title: 'Sakura Level 7', note: 'Earned 2,450 total wellness XP' },
          ].map((badge) => (
            <article className="mg-rose-card" key={badge.title}>
              <div className="mg-stat-ico tone-rose" aria-hidden="true">
                <Award size={18} />
              </div>
              <h2>{badge.title}</h2>
              <small className="mg-perf-note">{badge.note}</small>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
