import { useState } from 'react';
import { Award, BarChart3, Gamepad2, Star, Trophy } from 'lucide-react';
import './MyGrowth.css';

type GrowthTab = 'timeline' | 'performance' | 'mood' | 'achievements';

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

export function MyGrowth() {
  const [tab, setTab] = useState<GrowthTab>('mood');
  const [activeIdx, setActiveIdx] = useState<number>(5);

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

  return (
    <div className="page-container mg-rose-page">
      <header className="mg-rose-header">
        <h1>
          My Growth <span aria-hidden="true">📈</span>
        </h1>
        <p className="page-description mg-rose-sub">
          Your journey, progress, and insights.
        </p>
      </header>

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
          aria-selected={tab === 'mood'}
          className="mg-rose-tab"
          onClick={() => setTab('mood')}
        >
          Mood Journey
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
