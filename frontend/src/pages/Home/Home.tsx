import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Check,
  Compass,
  Flame,
  Gamepad2,
  Heart,
  HeartHandshake,
  MessageCircle,
  PhoneCall,
  Ribbon,
  ShieldCheck,
  SkipForward,
  Trophy,
  Wind,
} from 'lucide-react';
import { DippyCat } from '../../components/DippyCat/DippyCat';
import './Home.css';

type JourneyStep = {
  id: string;
  time: string;
  title: string;
  route: string;
  status: 'pending' | 'done' | 'skipped';
};

const INITIAL_JOURNEY: JourneyStep[] = [
  { id: 'j1', time: '1 min', title: 'Morning mood reflection', route: '/mind-check', status: 'done' },
  { id: 'j2', time: '5 min', title: 'Memory challenge (Memory Match)', route: '/memory-lab/game/Memory Match', status: 'pending' },
  { id: 'j3', time: '5 min', title: 'Active-recall practice (Number Recall)', route: '/memory-lab/game/Number Recall', status: 'pending' },
  { id: 'j4', time: '3 min', title: '4-7-8 calm breathing pause', route: '/mind-motion', status: 'pending' },
  { id: 'j5', time: '2 min', title: 'Evening reflection with Dippy', route: '/ai-buddy', status: 'pending' },
];

export function Home() {
  const navigate = useNavigate();
  const [journey, setJourney] = useState<JourneyStep[]>(INITIAL_JOURNEY);
  const [todayLabel] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  );

  const completedCount = journey.filter((s) => s.status === 'done').length;

  const toggleDone = (id: string) => {
    setJourney((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === 'done' ? 'pending' : 'done' } : s))
    );
  };

  const toggleSkip = (id: string) => {
    setJourney((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === 'skipped' ? 'pending' : 'skipped' } : s))
    );
  };

  return (
    <div className="page-container home-rose-page">
      {/* Greeting Header */}
      <section className="hr-header-row">
        <div>
          <h1>
            Good Morning, Suchna! <span aria-hidden="true">☀️</span>
          </h1>
          <p>Your mind. Your journey. Your growth — every step is optional and at your pace.</p>
        </div>
        <div className="hr-header-actions">
          <Link to="/explore" className="hr-explore-pill">
            <Compass size={15} aria-hidden="true" />
            <span>Explore InfluxNeuro</span>
          </Link>
          <span className="hr-date-pill">{todayLabel}</span>
        </div>
      </section>

      {/* Prominent Quick Launch Strip (Easy for Everyone) */}
      <section className="hr-quick-strip" aria-label="Quick actions">
        <button
          type="button"
          className="hr-quick-btn is-primary"
          onClick={() => navigate('/first-aid')}
        >
          <HeartHandshake size={17} aria-hidden="true" />
          <span>Emotional First-Aid Room</span>
        </button>
        <button
          type="button"
          className="hr-quick-btn"
          onClick={() => navigate('/memory-lab')}
        >
          <Brain size={17} aria-hidden="true" />
          <span>Play Memory Games</span>
        </button>
        <button
          type="button"
          className="hr-quick-btn"
          onClick={() => navigate('/ai-buddy')}
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>Talk to Dippy</span>
        </button>
        <button
          type="button"
          className="hr-quick-btn"
          onClick={() => navigate('/mind-motion')}
        >
          <Wind size={17} aria-hidden="true" />
          <span>Mood &amp; 3D Brain</span>
        </button>
        <button
          type="button"
          className="hr-quick-btn"
          onClick={() => navigate('/support')}
        >
          <PhoneCall size={17} aria-hidden="true" />
          <span>Help &amp; Tele-MANAS (14416)</span>
        </button>
      </section>

      {/* Hero Row: Meet Dippy + Today's Focus */}
      <section className="hr-top-bento">
        <article className="hr-dippy-card" aria-labelledby="hr-dippy-title">
          <div className="hr-dippy-copy">
            <span className="hr-dippy-kicker">5 MODES • EN / HI / HINGLISH</span>
            <h2 id="hr-dippy-title">Meet Dippy</h2>
            <p>A supportive companion who listens first—never a therapist, always judgment-free.</p>
            <button
              type="button"
              className="hr-dippy-go"
              aria-label="Open AI Buddy"
              onClick={() => navigate('/ai-buddy')}
            >
              <span>Chat Now</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <div className="hr-dippy-art">
            <DippyCat mood="idle" glasses="plum" />
          </div>
        </article>

        <article className="hr-focus-card" aria-labelledby="hr-focus-title">
          <h2 id="hr-focus-title">Today&apos;s Focus</h2>
          <div className="hr-focus-ring-wrap">
            <svg viewBox="0 0 120 120" className="hr-focus-svg" role="img" aria-label="2 hours 15 minutes of 3 hours goal">
              <circle cx="60" cy="60" r="46" fill="none" stroke="#f3dce4" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#8b3b5c"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="216 289"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="hr-focus-center">
              <strong>2h 15m</strong>
              <span>/ 3h</span>
            </div>
          </div>
        </article>
      </section>

      {/* 4 Mini Stat Cards */}
      <section className="hr-stats-row" aria-label="Daily stats">
        <article className="hr-stat-tile">
          <div className="hr-stat-icon tone-rose" aria-hidden="true">
            <Gamepad2 size={18} />
          </div>
          <div>
            <small>Games</small>
            <strong>3 Played</strong>
          </div>
        </article>

        <article className="hr-stat-tile">
          <div className="hr-stat-icon tone-gold" aria-hidden="true">
            <Trophy size={18} />
          </div>
          <div>
            <small>XP</small>
            <strong>2,450</strong>
          </div>
        </article>

        <article className="hr-stat-tile">
          <div className="hr-stat-icon tone-peach" aria-hidden="true">
            <Flame size={18} />
          </div>
          <div>
            <small>Gentle Streak</small>
            <strong>11 Days</strong>
          </div>
        </article>

        <article className="hr-stat-tile">
          <div className="hr-stat-icon tone-pink" aria-hidden="true">
            <Heart size={18} fill="currentColor" />
          </div>
          <div>
            <small>Mood</small>
            <strong>Good</strong>
          </div>
        </article>
      </section>

      {/* Interactive 16-Minute Daily Mind Journey (Customisable & Skippable) */}
      <section className="hr-journey-card" aria-labelledby="hr-journey-title">
        <div className="hr-journey-head">
          <div className="hr-mission-left">
            <div className="hr-mission-icon" aria-hidden="true">
              <Ribbon size={18} />
            </div>
            <div>
              <h2 id="hr-journey-title">Daily Mind Journey (~16 min)</h2>
              <p>Customisable and skippable — pick what feels helpful today.</p>
            </div>
          </div>

          <div className="hr-mission-progress">
            <div className="hr-mission-track">
              <div
                className="hr-mission-fill"
                style={{ width: `${Math.round((completedCount / journey.length) * 100)}%` }}
              />
            </div>
            <span>
              {completedCount}/{journey.length} done
            </span>
          </div>
        </div>

        <div className="hr-journey-steps">
          {journey.map((step) => (
            <div className={`hr-step-row status-${step.status}`} key={step.id}>
              <button
                type="button"
                className={`hr-step-check ${step.status === 'done' ? 'is-done' : ''}`}
                aria-label={`Mark ${step.title} as ${step.status === 'done' ? 'pending' : 'done'}`}
                onClick={() => toggleDone(step.id)}
              >
                {step.status === 'done' && <Check size={13} strokeWidth={3} aria-hidden="true" />}
              </button>

              <span className="hr-step-time">{step.time}</span>
              <strong className="hr-step-title">{step.title}</strong>

              <div className="hr-step-actions">
                <button
                  type="button"
                  className="hr-step-skip"
                  onClick={() => toggleSkip(step.id)}
                >
                  <SkipForward size={13} aria-hidden="true" />
                  <span>{step.status === 'skipped' ? 'Unskip' : 'Skip'}</span>
                </button>
                <button
                  type="button"
                  className="hr-step-go"
                  onClick={() => navigate(step.route)}
                >
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Thoughtful Non-Medical Reassurance Note */}
      <footer className="hr-safety-footer">
        <ShieldCheck size={16} aria-hidden="true" />
        <span>
          InfluxNeuro supports cognitive wellness and everyday habits—it is not a medical, diagnostic,
          or therapy service.
        </span>
      </footer>
    </div>
  );
}
