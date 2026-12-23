import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Feather,
  HeartHandshake,
  MessageCircle,
  Sparkles,
  Wind,
} from 'lucide-react';
import './EmotionalCheckIn.css';

type MoodName =
  | 'Happy'
  | 'Calm'
  | 'Sad'
  | 'Anxious'
  | 'Overwhelmed'
  | 'Lonely'
  | 'Frustrated';

type HistoryRange = 'weekly' | 'monthly';

type CheckInEntry = {
  id: string;
  dateISO: string;
  mood: MoodName;
  energy: number;
  stress: number;
  sleep: number;
  note: string;
};

type MoodOption = {
  name: MoodName;
  emoji: string;
  tone: string;
};

const MOOD_OPTIONS: readonly MoodOption[] = [
  { name: 'Happy', emoji: '😊', tone: '#4caa8c' },
  { name: 'Calm', emoji: '😌', tone: '#6898c8' },
  { name: 'Sad', emoji: '😔', tone: '#7d82a8' },
  { name: 'Anxious', emoji: '😟', tone: '#d99a4e' },
  { name: 'Overwhelmed', emoji: '😵‍💫', tone: '#c76484' },
  { name: 'Lonely', emoji: '🥺', tone: '#9d76b8' },
  { name: 'Frustrated', emoji: '😤', tone: '#d26868' },
];

const STORAGE_KEY = 'synqora-mood-checkins-v1';

function toLocalISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function offsetDateISO(daysAgo: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return toLocalISODate(d);
}

function formatShortDate(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function buildSeedEntries(): CheckInEntry[] {
  const pattern: {
    daysAgo: number;
    mood: MoodName;
    energy: number;
    stress: number;
    sleep: number;
    note: string;
  }[] = [
    { daysAgo: 26, mood: 'Calm', energy: 7, stress: 3, sleep: 8, note: 'Quiet evening reading helped me unwind.' },
    { daysAgo: 24, mood: 'Happy', energy: 8, stress: 2, sleep: 8, note: 'Finished practice test ahead of schedule.' },
    { daysAgo: 22, mood: 'Anxious', energy: 5, stress: 7, sleep: 5, note: 'Lots of deadlines lined up this week.' },
    { daysAgo: 20, mood: 'Calm', energy: 7, stress: 3, sleep: 7, note: 'Morning walk cleared my head.' },
    { daysAgo: 18, mood: 'Lonely', energy: 5, stress: 5, sleep: 6, note: 'Missed catching up with friends.' },
    { daysAgo: 16, mood: 'Happy', energy: 8, stress: 3, sleep: 8, note: 'Great focus during study group.' },
    { daysAgo: 14, mood: 'Frustrated', energy: 4, stress: 7, sleep: 5, note: 'Got stuck on a tough chapter for hours.' },
    { daysAgo: 12, mood: 'Calm', energy: 7, stress: 3, sleep: 7, note: 'Slept earlier and felt steady.' },
    { daysAgo: 10, mood: 'Happy', energy: 8, stress: 2, sleep: 8, note: 'Balanced study breaks every 45 mins.' },
    { daysAgo: 8, mood: 'Sad', energy: 4, stress: 6, sleep: 6, note: 'Low energy afternoon.' },
    { daysAgo: 6, mood: 'Overwhelmed', energy: 4, stress: 8, sleep: 5, note: 'Too many assignments due back-to-back.' },
    { daysAgo: 5, mood: 'Calm', energy: 7, stress: 3, sleep: 8, note: '4-7-8 breathing helped me reset.' },
    { daysAgo: 4, mood: 'Overwhelmed', energy: 5, stress: 8, sleep: 5, note: 'Exam prep felt heavy after late night.' },
    { daysAgo: 3, mood: 'Happy', energy: 8, stress: 3, sleep: 8, note: 'Cleared my practice notes step by step.' },
    { daysAgo: 2, mood: 'Anxious', energy: 6, stress: 6, sleep: 6, note: 'Felt rushed before morning class.' },
    { daysAgo: 1, mood: 'Overwhelmed', energy: 4, stress: 8, sleep: 5, note: 'Skipped breaks while catching up on lectures.' },
  ];

  return pattern.map((item, idx) => ({
    id: `seed-${idx}`,
    dateISO: offsetDateISO(item.daysAgo),
    mood: item.mood,
    energy: item.energy,
    stress: item.stress,
    sleep: item.sleep,
    note: item.note,
  }));
}

function loadEntries(): CheckInEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as CheckInEntry[];
      }
    }
  } catch {
    // ignore storage read error and fall back to seed data
  }
  return buildSeedEntries();
}

export function EmotionalCheckIn({ onExploreBreathing }: { onExploreBreathing?: () => void }) {
  const navigate = useNavigate();
  const [entries, setEntries] = useState<CheckInEntry[]>(loadEntries);
  const [selectedMood, setSelectedMood] = useState<MoodName>('Calm');
  const [energy, setEnergy] = useState<number>(7);
  const [stress, setStress] = useState<number>(4);
  const [sleep, setSleep] = useState<number>(7);
  const [note, setNote] = useState<string>('');
  const [savedToday, setSavedToday] = useState<boolean>(false);

  const [historyRange, setHistoryRange] = useState<HistoryRange>('weekly');
  const [highlightedMood, setHighlightedMood] = useState<MoodName | null>(null);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [showPatternModalNotes, setShowPatternModalNotes] = useState<boolean>(false);

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todayISO = offsetDateISO(0);
    const nextEntry: CheckInEntry = {
      id: `checkin-${todayISO}`,
      dateISO: todayISO,
      mood: selectedMood,
      energy,
      stress,
      sleep,
      note: note.trim(),
    };

    const updated = [nextEntry, ...entries.filter((e) => e.dateISO !== todayISO)].sort((a, b) =>
      b.dateISO.localeCompare(a.dateISO)
    );
    setEntries(updated);
    setSelectedEntryId(nextEntry.id);
    setSavedToday(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      localStorage.setItem('synqora-daily-mood', selectedMood);
    } catch {
      // ignore storage errors
    }
  };

  const weeklyCutISO = offsetDateISO(6);
  const monthlyCutISO = offsetDateISO(29);

  const weeklyEntries = useMemo(
    () =>
      entries
        .filter((e) => e.dateISO >= weeklyCutISO)
        .sort((a, b) => b.dateISO.localeCompare(a.dateISO)),
    [entries, weeklyCutISO]
  );

  const monthlyEntries = useMemo(
    () =>
      entries
        .filter((e) => e.dateISO >= monthlyCutISO)
        .sort((a, b) => b.dateISO.localeCompare(a.dateISO)),
    [entries, monthlyCutISO]
  );

  // Build Emotion Pattern Insight based on self-reported check-ins (no diagnosis)
  const insight = useMemo(() => {
    const counts = new Map<MoodName, CheckInEntry[]>();
    for (const entry of weeklyEntries) {
      const list = counts.get(entry.mood) ?? [];
      list.push(entry);
      counts.set(entry.mood, list);
    }

    let topMood: MoodName = 'Calm';
    let topList: CheckInEntry[] = [];
    for (const [mood, list] of counts.entries()) {
      if (list.length > topList.length) {
        topMood = mood;
        topList = list;
      }
    }

    const overwhelmedList = counts.get('Overwhelmed') ?? [];
    const targetMood = overwhelmedList.length >= 2 ? 'Overwhelmed' : topMood;
    const targetList = overwhelmedList.length >= 2 ? overwhelmedList : topList;

    if (targetList.length === 0) {
      return {
        mood: 'Calm' as MoodName,
        count: 0,
        headline: 'Record your first weekly check-in to start noticing personal mood patterns.',
        subtext: 'Consistent quick logs help connect sleep, stress, and energy without judgment.',
        days: [] as CheckInEntry[],
      };
    }

    const avgSleep = (
      targetList.reduce((sum, item) => sum + item.sleep, 0) / targetList.length
    ).toFixed(1);
    const avgStress = (
      targetList.reduce((sum, item) => sum + item.stress, 0) / targetList.length
    ).toFixed(1);

    const dayWord = targetList.length === 1 ? 'day' : 'days';
    const isHeavyMood =
      targetMood === 'Overwhelmed' ||
      targetMood === 'Anxious' ||
      targetMood === 'Sad' ||
      targetMood === 'Lonely' ||
      targetMood === 'Frustrated';

    return {
      mood: targetMood,
      count: targetList.length,
      headline: isHeavyMood
        ? `You recorded feeling ${targetMood.toLowerCase()} on ${targetList.length} ${dayWord} this week. Would you like to explore what was happening on those days?`
        : `You felt ${targetMood.toLowerCase()} on ${targetList.length} ${dayWord} this week — noticing what supported those steady moments can help build your routine.`,
      subtext: `On those ${targetList.length} ${dayWord}, average sleep quality was ${avgSleep}/10 and average stress was ${avgStress}/10.`,
      days: targetList,
    };
  }, [weeklyEntries]);

  const activeList = historyRange === 'weekly' ? weeklyEntries : monthlyEntries;
  const visibleList = highlightedMood
    ? activeList.filter((e) => e.mood === highlightedMood)
    : activeList;

  const activeSelectedEntry =
    visibleList.find((e) => e.id === selectedEntryId) ?? visibleList[0] ?? null;

  const monthlyBreakdown = useMemo(() => {
    const total = monthlyEntries.length || 1;
    return MOOD_OPTIONS.map((opt) => {
      const count = monthlyEntries.filter((e) => e.mood === opt.name).length;
      return {
        ...opt,
        count,
        pct: Math.round((count / total) * 100),
      };
    }).filter((item) => item.count > 0);
  }, [monthlyEntries]);

  const getMoodMeta = (mood: MoodName): MoodOption =>
    MOOD_OPTIONS.find((m) => m.name === mood) ?? MOOD_OPTIONS[0];

  return (
    <section
      id="emotional-checkin"
      className="ec-section"
      aria-labelledby="ec-heading"
    >
      <div className="ec-section-head">
        <div>
          <span className="ec-eyebrow">EMOTIONAL CHECK-IN &amp; MOOD INTELLIGENCE</span>
          <h2 id="ec-heading">How is your mind feeling today?</h2>
          <p>
            Track your mood, energy, stress, sleep, and notes — discover gentle weekly and monthly
            patterns without clinical labels.
          </p>
        </div>
      </div>

      {/* Insight Banner: Emotion Pattern Insights */}
      <article className="ec-insight-card" aria-live="polite">
        <div className="ec-insight-top">
          <div className="ec-insight-badge">
            <Sparkles size={16} aria-hidden="true" />
            <span>Emotion Pattern Insights</span>
          </div>
          {highlightedMood && (
            <button
              type="button"
              className="ec-clear-filter"
              onClick={() => {
                setHighlightedMood(null);
                setShowPatternModalNotes(false);
              }}
            >
              Show all moods
            </button>
          )}
        </div>

        <p className="ec-insight-headline">{insight.headline}</p>
        <p className="ec-insight-sub">{insight.subtext}</p>

        <div className="ec-insight-actions">
          {insight.days.length > 0 && (
            <button
              type="button"
              className="ec-insight-btn is-primary"
              onClick={() => {
                setHistoryRange('weekly');
                setHighlightedMood(insight.mood);
                setSelectedEntryId(insight.days[0]?.id ?? null);
                setShowPatternModalNotes((prev) => !prev);
              }}
            >
              <Calendar size={14} aria-hidden="true" />
              <span>
                {showPatternModalNotes ? 'Hide day notes' : `Explore those ${insight.count} days`}
              </span>
            </button>
          )}

          <button
            type="button"
            className="ec-insight-btn"
            onClick={() => navigate('/ai-buddy')}
          >
            <MessageCircle size={14} aria-hidden="true" />
            <span>Reflect with Dippy</span>
          </button>

          {onExploreBreathing && (
            <button
              type="button"
              className="ec-insight-btn"
              onClick={onExploreBreathing}
            >
              <Wind size={14} aria-hidden="true" />
              <span>Try 4-7-8 Breathing</span>
            </button>
          )}
        </div>

        {showPatternModalNotes && insight.days.length > 0 && (
          <div className="ec-pattern-days">
            {insight.days.map((d) => (
              <div className="ec-pattern-day-row" key={d.id}>
                <strong>{formatShortDate(d.dateISO)}</strong>
                <span>
                  {getMoodMeta(d.mood).emoji} {d.mood} • Sleep {d.sleep}/10 • Stress {d.stress}/10
                </span>
                <p>{d.note || 'No note added for this day.'}</p>
              </div>
            ))}
          </div>
        )}
      </article>

      {/* Main 2-Column Grid: Check-in Form + Weekly/Monthly Mood History */}
      <div className="ec-grid">
        {/* Left: Daily Emotional Check-in Form */}
        <form className="ec-card" onSubmit={handleSave}>
          <div className="ec-card-head">
            <h3>Daily Check-in</h3>
            <span className="ec-date-tag">Today</span>
          </div>

          <div className="ec-mood-grid" role="group" aria-label="Select your current mood">
            {MOOD_OPTIONS.map((item) => {
              const active = selectedMood === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  className={`ec-mood-btn ${active ? 'is-selected' : ''}`}
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedMood(item.name);
                    setSavedToday(false);
                  }}
                >
                  <span className="ec-mood-emoji" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="ec-mood-label">{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="ec-sliders">
            <label className="ec-slider-row">
              <div className="ec-slider-top">
                <span>Energy Level</span>
                <strong>{energy}/10</strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={energy}
                onChange={(e) => {
                  setEnergy(Number(e.target.value));
                  setSavedToday(false);
                }}
              />
            </label>

            <label className="ec-slider-row">
              <div className="ec-slider-top">
                <span>Stress Level</span>
                <strong>{stress}/10</strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={stress}
                onChange={(e) => {
                  setStress(Number(e.target.value));
                  setSavedToday(false);
                }}
              />
            </label>

            <label className="ec-slider-row">
              <div className="ec-slider-top">
                <span>Sleep Quality</span>
                <strong>{sleep}/10</strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={sleep}
                onChange={(e) => {
                  setSleep(Number(e.target.value));
                  setSavedToday(false);
                }}
              />
            </label>
          </div>

          <div className="ec-note-block">
            <label htmlFor="ec-personal-note" className="ec-note-label">
              <Feather size={14} aria-hidden="true" />
              <span>Personal Notes (Optional)</span>
            </label>
            <textarea
              id="ec-personal-note"
              rows={3}
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setSavedToday(false);
              }}
              placeholder="What happened today, what helped, or anything on your mind..."
            />
          </div>

          <div className="ec-form-foot">
            <button type="submit" className="ec-save-btn">
              {savedToday ? 'Update Today’s Check-in' : 'Save Emotional Check-in'}
            </button>
            {savedToday && (
              <span className="ec-saved-pill" role="status">
                <CheckCircle2 size={15} aria-hidden="true" />
                Saved for today
              </span>
            )}
          </div>
        </form>

        {/* Right: Weekly & Monthly Mood History */}
        <article className="ec-card" aria-label="Mood history and patterns">
          <div className="ec-card-head">
            <div>
              <h3>Mood History</h3>
              <span className="ec-sub-count">
                {highlightedMood
                  ? `Filtered: ${highlightedMood} (${visibleList.length})`
                  : `${visibleList.length} check-ins in view`}
              </span>
            </div>

            <div className="ec-range-tabs" role="tablist" aria-label="Mood history timeframe">
              <button
                type="button"
                role="tab"
                aria-selected={historyRange === 'weekly'}
                className="ec-range-tab"
                onClick={() => setHistoryRange('weekly')}
              >
                Weekly
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={historyRange === 'monthly'}
                className="ec-range-tab"
                onClick={() => setHistoryRange('monthly')}
              >
                Monthly
              </button>
            </div>
          </div>

          {historyRange === 'monthly' && monthlyBreakdown.length > 0 && (
            <div className="ec-breakdown" aria-label="30-day mood summary">
              {monthlyBreakdown.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`ec-breakdown-chip ${highlightedMood === item.name ? 'is-active' : ''}`}
                  onClick={() =>
                    setHighlightedMood((prev) => (prev === item.name ? null : item.name))
                  }
                >
                  <span>
                    {item.emoji} {item.name}
                  </span>
                  <strong>
                    {item.count} ({item.pct}%)
                  </strong>
                </button>
              ))}
            </div>
          )}

          <div className="ec-history-list" role="list">
            {visibleList.length === 0 ? (
              <p className="ec-empty-msg">No check-ins match this filter yet.</p>
            ) : (
              visibleList.map((entry) => {
                const meta = getMoodMeta(entry.mood);
                const selected = activeSelectedEntry?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="listitem"
                    className={`ec-history-row ${selected ? 'is-active' : ''}`}
                    onClick={() => setSelectedEntryId(entry.id)}
                  >
                    <span
                      className="ec-history-emoji"
                      style={{ backgroundColor: `${meta.tone}22` }}
                      aria-hidden="true"
                    >
                      {meta.emoji}
                    </span>

                    <div className="ec-history-meta">
                      <div className="ec-history-title">
                        <strong>{entry.mood}</strong>
                        <span>{formatShortDate(entry.dateISO)}</span>
                      </div>
                      <div className="ec-history-metrics">
                        Energy {entry.energy}/10 • Stress {entry.stress}/10 • Sleep {entry.sleep}/10
                      </div>
                      {entry.note && <p className="ec-history-note">{entry.note}</p>}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <p className="ec-disclaimer">
            <HeartHandshake size={14} aria-hidden="true" />
            <span>
              Self-reported emotional check-ins reflect personal patterns — not a clinical diagnosis.
            </span>
          </p>
        </article>
      </div>
    </section>
  );
}
