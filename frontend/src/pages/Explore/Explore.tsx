import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Check,
  Gamepad2,
  Heart,
  Moon,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import synqoraLogo from '../../assets/synqora-logo.png';
import './Explore.css';

const PROBLEMS = [
  { icon: '📚', title: 'Blanking in exams', desc: 'You know it at home, then it vanishes under pressure.' },
  { icon: '🎯', title: 'Hard to focus', desc: 'Attention slips while studying or working.' },
  { icon: '💬', title: 'Feeling alone', desc: 'Sometimes you just need a safe place to talk.' },
  { icon: '🗓️', title: 'Everyday forgetting', desc: 'Appointments, routines and instructions slip away.' },
  { icon: '🔁', title: 'Inconsistent habits', desc: 'Motivation fades and routines break.' },
];

const SYSTEMS = [
  {
    icon: Brain,
    title: 'Memory Intelligence',
    desc: 'Task-specific practice and performance across memory types.',
    route: '/memory-lab',
    cta: 'Open Memory Lab',
  },
  {
    icon: Heart,
    title: 'Emotional Intelligence',
    desc: 'Reflection and supportive conversation with Dippy.',
    route: '/ai-buddy',
    cta: 'Talk to AI Buddy',
  },
  {
    icon: Gamepad2,
    title: 'Adaptive Engagement',
    desc: 'Games, Mindland RPG, missions and cosmetic rewards in one hub.',
    route: '/memory-lab',
    cta: 'Open Memory & Adventure',
  },
  {
    icon: Moon,
    title: 'Habit Intelligence',
    desc: 'Sleep, routines, breathing and activity in one picture.',
    route: '/mind-check',
    cta: 'Open Mind Check',
  },
  {
    icon: TrendingUp,
    title: 'Growth Intelligence',
    desc: 'Your real activity history and 3D brain science insights.',
    route: '/my-growth',
    cta: 'Open My Growth',
  },
];

const GAME_WORLDS = [
  { name: 'Memory Galaxy', desc: 'Visual patterns', route: '/memory-lab/game/Memory Sequence' },
  { name: 'Memory Match', desc: 'Card pair recall', route: '/memory-lab/game/Memory Match' },
  { name: 'Number Nebula', desc: 'Number sequences', route: '/memory-lab/game/Number Recall' },
  { name: 'Focus Hunter', desc: 'Target spotting', route: '/memory-lab' },
  { name: 'Pattern Forge', desc: 'Changing patterns', route: '/memory-lab' },
  { name: 'Story Vault', desc: 'Story recall', route: '/memory-lab' },
];

const JOURNEY_STEPS = [
  { time: '1 min', icon: '🌅', title: 'Morning mood reflection', route: '/mind-check' },
  { time: '5 min', icon: '🧩', title: 'Memory challenge', route: '/memory-lab' },
  { time: '5 min', icon: '🔍', title: 'Active-recall practice', route: '/memory-lab/game/Number Recall' },
  { time: '3 min', icon: '🌿', title: 'Short relaxation exercise', route: '/mind-motion' },
  { time: '2 min', icon: '🌙', title: 'Evening reflection', route: '/ai-buddy' },
];

const ECOSYSTEM_CARDS = [
  { icon: '🪪', title: 'Memory Signature', desc: 'See how you perform across visual, number, recall and attention tasks. A practice profile, not a medical score.' },
  { icon: '🎓', title: 'Context-Aware Coach', desc: 'Asks about sleep, time pressure and recall habits, then suggests active recall or mock-exam practice.' },
  { icon: '🔬', title: 'Brain Science Lab', desc: 'Spaced repetition, active recall, sleep and memory, with an interactive 3D brain explorer in My Growth.' },
  { icon: '🔔', title: 'Real-Life Assistant', desc: 'Reminders, notes, schedules and voice-to-text for everyday memory.' },
  { icon: '👵', title: 'Older Adult Mode', desc: 'Larger text, high contrast, simple navigation, voice help and consent-based caregiver access.' },
  { icon: '🏫', title: 'For Institutions', desc: 'Campus wellness programmes with privacy-protected aggregate reports.' },
];

const ROADMAP = [
  { phase: 'PHASE 1', title: 'Student MVP', desc: 'AI Buddy, Memory Lab, Mind Check, Daily Journey, My Growth.' },
  { phase: 'PHASE 2', title: 'Personalisation', desc: 'Memory Signature, adaptive difficulty, smart reminders.' },
  { phase: 'PHASE 3', title: 'All ages', desc: 'Older Adult Mode, voice, caregiver features.' },
  { phase: 'PHASE 4', title: 'Research', desc: 'University and expert partnerships.' },
  { phase: 'PHASE 5', title: 'Global', desc: 'More languages, regional privacy compliance.' },
];

const RESEARCH_APPROACHES = [
  {
    approach: 'Cognitive Behavioural Therapy (CBT)',
    involves: 'Exploring relationships between thoughts, emotions and behaviours',
    feature: 'Thought Explorer',
    route: '/mind-check',
  },
  {
    approach: 'Behavioural Activation',
    involves: 'Planning manageable, meaningful activities',
    feature: 'Small Steps',
    route: '/mind-check',
  },
  {
    approach: 'Mindfulness',
    involves: 'Paying attention to present experiences',
    feature: 'Mindful Moments',
    route: '/mind-motion',
  },
  {
    approach: 'Problem-Solving Therapy',
    involves: 'Breaking problems into manageable steps',
    feature: 'Problem Solver',
    route: '/mind-check',
  },
  {
    approach: 'Emotional Regulation',
    involves: 'Recognising and managing emotional responses',
    feature: 'Emotion Skills',
    route: '/first-aid',
  },
  {
    approach: 'Interpersonal Therapy (IPT)',
    involves: 'Addressing relationship and interpersonal difficulties',
    feature: 'Connection Journey',
    route: '/support',
  },
];

const RESEARCH_FINDINGS = [
  {
    source: 'Meta-analysis of 176 RCTs',
    summary:
      'Found small average effects on depressive and generalised anxiety symptoms for mental health apps, with larger effects in some outcomes when CBT features or chatbot technology were included.',
  },
  {
    source: 'Systematic review in young people',
    summary:
      'Found promising evidence for guided digital interventions across depression, anxiety, and stress, while noting limitations in long-term follow-up evidence.',
  },
  {
    source: '2025 Digital Behavioural Activation Review',
    summary:
      'Found improvements in depressive symptoms at short- and medium-term follow-ups, though sustained 12-month benefits were not established.',
  },
  {
    source: 'WHO Adolescent & Psychological Guidance',
    summary:
      'Supports emotional regulation, mindfulness, problem-solving, stress management, and structured therapies like CBT/BA/IPT—delivered responsibly alongside human care.',
  },
];

export function Explore() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [email, setEmail] = useState('');
  const [waitlistMsg, setWaitlistMsg] = useState('');

  // Lightweight animated neural network canvas for hero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let pts: { x: number; y: number; vx: number; vy: number }[] = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(55, Math.max(18, Math.floor(width / 18)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of pts) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(184, 106, 135, ${0.42 * (1 - d / 130)})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = '#d883a3';
        ctx.beginPath();
        ctx.arc(pts[i].x, pts[i].y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleWaitlist = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (/^\S+@\S+\.\S+$/.test(email.trim())) {
      setWaitlistMsg('Thanks! You are on the demo early-access preview list (not stored externally).');
      setEmail('');
    } else {
      setWaitlistMsg('Please enter a valid email address.');
    }
  };

  return (
    <div className="page-container ex-page">
      {/* Hero Banner */}
      <section className="ex-hero" aria-labelledby="ex-hero-title">
        <canvas ref={canvasRef} className="ex-hero-canvas" aria-hidden="true" />
        <div className="ex-hero-inner">
          <div className="ex-hero-brand">
            <img src={synqoraLogo} alt="InfluxNeuro logo" className="ex-hero-logo" />
            <span className="ex-pill">AI-POWERED COGNITIVE WELLNESS</span>
          </div>
          <h1 id="ex-hero-title">
            Beyond <span>Brain Games</span>
          </h1>
          <p className="ex-lead">
            Adaptive memory practice, a companion that truly listens, everyday memory support and
            brain science, all in one personal journey. Your mind. Your journey. Your growth.
          </p>

          <div className="ex-cta-row">
            <button type="button" className="ex-btn-primary" onClick={() => navigate('/')}>
              <span>Open My Dashboard</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ex-btn-secondary"
              onClick={() => navigate('/memory-lab/game/Memory Sequence')}
            >
              <Play size={15} fill="currentColor" aria-hidden="true" />
              <span>Play Memory Sequence</span>
            </button>
            <button
              type="button"
              className="ex-btn-secondary"
              onClick={() => navigate('/ai-buddy')}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>Talk to Dippy</span>
            </button>
          </div>

          <div className="ex-stats-bar">
            <div>
              <strong>7</strong>
              <span>game worlds</span>
            </div>
            <div>
              <strong>5</strong>
              <span>AI Buddy modes</span>
            </div>
            <div>
              <strong>3</strong>
              <span>English, Hindi, Hinglish</span>
            </div>
            <div>
              <strong>0</strong>
              <span>data sold, ever</span>
            </div>
          </div>
        </div>
      </section>

      {/* Non-medical & Safety Highlight */}
      <section className="ex-trust-banner" aria-label="Safety and transparency">
        <ShieldCheck size={20} aria-hidden="true" />
        <p>
          <strong>Built for cognitive wellness, never medical diagnosis:</strong> InfluxNeuro is not a
          medical, diagnostic, or therapy service. Practice metrics reflect task-specific activity,
          and crisis language in AI Buddy immediately directs to human support and helplines.
        </p>
      </section>

      {/* Problems Addressed */}
      <section className="ex-section">
        <div className="ex-section-head">
          <h2>
            Memory is personal. <span>So is support.</span>
          </h2>
          <p>
            People forget for many reasons, and InfluxNeuro never assumes a medical cause. It helps you
            notice patterns and practise what matters.
          </p>
        </div>
        <div className="ex-grid">
          {PROBLEMS.map((item) => (
            <article className="ex-card" key={item.title}>
              <span className="ex-emoji" aria-hidden="true">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5 Mind Engine Systems */}
      <section className="ex-section">
        <div className="ex-section-head">
          <h2>
            The <span>Mind Engine</span>
          </h2>
          <p>
            Five connected intelligence systems work together. Jump directly into any live module
            below.
          </p>
        </div>
        <div className="ex-grid">
          {SYSTEMS.map((sys) => {
            const Icon = sys.icon;
            return (
              <article className="ex-card ex-system-card" key={sys.title}>
                <div className="ex-sys-icon" aria-hidden="true">
                  <Icon size={19} />
                </div>
                <h3>{sys.title}</h3>
                <p>{sys.desc}</p>
                <Link to={sys.route} className="ex-card-link">
                  {sys.cta} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Memory Game Universe + Daily Mind Journey */}
      <section className="ex-two-col">
        <article className="ex-panel">
          <h2>
            Memory <span>Game Universe</span>
          </h2>
          <p className="ex-panel-sub">
            Adaptive difficulty rises with steady success and eases when you struggle. Rewards are
            cosmetic only—no loot boxes or streak guilt.
          </p>
          <div className="ex-mini-grid">
            {GAME_WORLDS.map((gw) => (
              <button
                key={gw.name}
                type="button"
                className="ex-world-btn"
                onClick={() => navigate(gw.route)}
              >
                <strong>{gw.name}</strong>
                <span>{gw.desc}</span>
              </button>
            ))}
          </div>
        </article>

        <article className="ex-panel">
          <h2>
            Your <span>Daily Mind Journey</span>
          </h2>
          <p className="ex-panel-sub">
            About 16 minutes a day, fully customisable, and every step can be skipped. Wellness
            should never feel like another obligation.
          </p>
          <div className="ex-timeline">
            {JOURNEY_STEPS.map((step) => (
              <button
                key={step.title}
                type="button"
                className="ex-tl-row"
                onClick={() => navigate(step.route)}
              >
                <b>{step.time}</b>
                <span aria-hidden="true">{step.icon}</span>
                <strong>{step.title}</strong>
                <ArrowRight size={14} className="ex-tl-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>
        </article>
      </section>

      {/* Everything Around Your Memory */}
      <section className="ex-section">
        <div className="ex-section-head">
          <h2>
            Everything <span>around your memory</span>
          </h2>
          <p>Designed to grow with students, working adults, and older adults.</p>
        </div>
        <div className="ex-grid">
          {ECOSYSTEM_CARDS.map((card) => (
            <article className="ex-card" key={card.title}>
              <span className="ex-emoji" aria-hidden="true">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Research-Backed Psychological Approaches & Evidence */}
      <section className="ex-two-col" aria-label="Research-backed psychological approaches and evidence">
        <article className="ex-panel">
          <h2>
            Psychological <span>Approaches Integrated</span>
          </h2>
          <p className="ex-panel-sub">
            The WHO recommends structured interventions (CBT, behavioural activation, IPT, and
            problem-solving) for moderate-to-severe depression. InfluxNeuro adapts self-guided skill
            exercises for everyday wellness — it does not claim to deliver clinical therapy.
          </p>
          <div className="ex-approach-list">
            {RESEARCH_APPROACHES.map((item) => (
              <button
                key={item.feature}
                type="button"
                className="ex-approach-row"
                onClick={() => navigate(item.route)}
              >
                <div>
                  <strong>{item.approach}</strong>
                  <span>{item.involves}</span>
                </div>
                <span className="ex-feature-badge">{item.feature}</span>
              </button>
            ))}
          </div>
        </article>

        <article className="ex-panel">
          <h2>
            What Research Says <span>About Digital Wellness</span>
          </h2>
          <p className="ex-panel-sub">
            Evidence depends on intervention design, population, guidance level, and study quality.
            These findings motivate exploring these methods — they do not prove InfluxNeuro itself will
            produce the same outcomes.
          </p>
          <div className="ex-findings-list">
            {RESEARCH_FINDINGS.map((f) => (
              <div className="ex-finding-card" key={f.source}>
                <strong>{f.source}</strong>
                <p>{f.summary}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Pricing & Responsible AI */}
      <section className="ex-two-col">
        <article className="ex-panel">
          <h2>
            Simple <span>pricing</span>
          </h2>
          <p className="ex-panel-sub">
            Private conversations and mood records are never sold or used for advertising.
          </p>
          <div className="ex-pricing-grid">
            <div className="ex-price-box">
              <h3>Free</h3>
              <ul>
                <li>Core memory games</li>
                <li>Basic AI Buddy</li>
                <li>Daily mood check-in</li>
                <li>Basic reminders &amp; progress</li>
              </ul>
            </div>
            <div className="ex-price-box is-featured">
              <h3>Plus</h3>
              <ul>
                <li>Personal practice plans</li>
                <li>Expanded AI Buddy</li>
                <li>Detailed analytics</li>
                <li>Extra game worlds</li>
              </ul>
            </div>
            <div className="ex-price-box">
              <h3>Institutions</h3>
              <ul>
                <li>College programmes</li>
                <li>Group challenges</li>
                <li>Aggregate reports</li>
                <li>Accessibility tools</li>
              </ul>
            </div>
          </div>
        </article>

        <article className="ex-panel">
          <h2>
            Built <span>responsibly</span>
          </h2>
          <p className="ex-panel-sub">Trust is the product.</p>
          <div className="ex-promise-cols">
            <div>
              <h3>What we promise</h3>
              <ul className="ex-check-list">
                <li><Check size={14} aria-hidden="true" /> Not a diagnostic or therapy service</li>
                <li><Check size={14} aria-hidden="true" /> Clear consent &amp; data deletion</li>
                <li><Check size={14} aria-hidden="true" /> Crisis language leads to human support</li>
                <li><Check size={14} aria-hidden="true" /> Findings published with limitations</li>
              </ul>
            </div>
            <div>
              <h3>What we never build</h3>
              <ul className="ex-never-list">
                <li>Face-based emotion or depression detection</li>
                <li>Memory regeneration claims</li>
                <li>AI diagnosis of disorders</li>
                <li>Loot boxes or guilt-based streaks</li>
              </ul>
            </div>
          </div>
        </article>
      </section>

      {/* Roadmap */}
      <section className="ex-section">
        <div className="ex-section-head">
          <h2>
            The <span>roadmap</span>
          </h2>
        </div>
        <div className="ex-roadmap-grid">
          {ROADMAP.map((item) => (
            <article className="ex-card" key={item.phase}>
              <span className="ex-phase-tag">{item.phase}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Early Access Waitlist */}
      <section className="ex-waitlist-card" aria-labelledby="ex-waitlist-title">
        <h2 id="ex-waitlist-title">
          Be among the <span>first</span>
        </h2>
        <p>Join the early-access list. No spam, and your email is never sold.</p>
        <form className="ex-waitlist-form" onSubmit={handleWaitlist}>
          <input
            type="email"
            placeholder="you@example.com"
            aria-label="Email address for early access"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="ex-btn-primary">
            Join
          </button>
        </form>
        {waitlistMsg && (
          <p className="ex-waitlist-msg" role="status" aria-live="polite">
            {waitlistMsg}
          </p>
        )}
      </section>
    </div>
  );
}
