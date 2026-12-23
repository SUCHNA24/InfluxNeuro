import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Check,
  HeartHandshake,
  MessageCircle,
  Pause,
  PhoneCall,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import './FirstAidRoom.css';

type NeedId =
  | 'overwhelmed'
  | 'listen'
  | 'concentrate'
  | 'lonely'
  | 'anxious'
  | 'positive'
  | 'help';

type NeedScenario = {
  id: NeedId;
  emoji: string;
  label: string;
  acknowledgment: string;
  promptQuestion: string;
  includeBreathing: boolean;
  steps: string[];
  primaryAction: { label: string; route: string };
  secondaryAction?: { label: string; route: string };
  showHelpBanner?: boolean;
};

const SCENARIOS: Record<NeedId, NeedScenario> = {
  overwhelmed: {
    id: 'overwhelmed',
    emoji: '🌊',
    label: 'I feel overwhelmed',
    acknowledgment:
      'It makes sense to pause when everything feels like too much at once. You do not need to solve everything in the next five minutes.',
    promptQuestion: 'Would you like to talk gently with Dippy, or try a short 60-second calming breath first?',
    includeBreathing: true,
    steps: [
      'Drink one glass of water and drop your shoulders away from your ears.',
      'Write down just ONE task that can wait until tomorrow.',
      'Spend 2 minutes on one small piece — then rest.',
    ],
    primaryAction: { label: 'Talk with Dippy (Just Listen)', route: '/ai-buddy' },
    secondaryAction: { label: 'Open Full Mind & Motion', route: '/mind-motion' },
    showHelpBanner: true,
  },
  listen: {
    id: 'listen',
    emoji: '💬',
    label: 'I want someone to listen',
    acknowledgment:
      'Sometimes you do not want fixes or lectures — you just want a safe, quiet space to put thoughts into words.',
    promptQuestion: 'Type what is on your mind below to let it out, or switch straight into Dippy’s Just Listen mode.',
    includeBreathing: false,
    steps: [
      'Say or write what is weighing on you without editing or judging yourself.',
      'Choose a human connection too if it feels heavy — text one trusted friend or family member.',
    ],
    primaryAction: { label: 'Open Dippy (Just Listen Mode)', route: '/ai-buddy' },
    secondaryAction: { label: 'Save Private Note in Mind Check', route: '/mind-check' },
  },
  concentrate: {
    id: 'concentrate',
    emoji: '🎯',
    label: 'I cannot concentrate',
    acknowledgment:
      'Attention naturally dips when we are tired, stressed, or juggling too many tabs at once. Fighting yourself rarely helps — a soft reset does.',
    promptQuestion: 'Try a 60-second breath to clear mental noise, then pick one tiny 3-minute starting point.',
    includeBreathing: true,
    steps: [
      'Close extra tabs/notifications for just 10 minutes.',
      'Pick ONE tiny sub-task (read 1 page or solve 1 question).',
      'Warm up your focus gently with a 3-minute Memory Sequence round.',
    ],
    primaryAction: { label: 'Warm Up in Memory Lab', route: '/memory-lab/game/Memory Sequence' },
    secondaryAction: { label: 'Try Problem Solver Tool', route: '/mind-check' },
  },
  lonely: {
    id: 'lonely',
    emoji: '🫂',
    label: 'I feel lonely',
    acknowledgment:
      'Feeling disconnected can hurt quietly, even around other people. Wishing for genuine company is completely human.',
    promptQuestion: 'You can chat gently with Dippy now, and also pick one low-pressure human step when you are ready.',
    includeBreathing: false,
    steps: [
      'Send a simple "Hey, thinking of you — how is your week going?" message to one person.',
      'Spend 10 minutes in a shared space (a library, café, or family room) even without talking.',
      'Remember Dippy is an AI companion, not a substitute for real people — human support matters.',
    ],
    primaryAction: { label: 'Chat Gently with Dippy', route: '/ai-buddy' },
    secondaryAction: { label: 'Trusted Contacts & Support', route: '/support' },
  },
  anxious: {
    id: 'anxious',
    emoji: '🍃',
    label: 'I am feeling anxious',
    acknowledgment:
      'When your mind jumps ahead to "what ifs", bringing attention back to slow exhales and your physical surroundings helps settle the nervous system.',
    promptQuestion: 'Follow the paced breath timer below or try a quick 5-4-3-2-1 grounding check.',
    includeBreathing: true,
    steps: [
      'Name 3 things you can see and 2 things you can physically touch right now.',
      'Keep your exhale slightly longer than your inhale for 4 slow cycles.',
      'Ask: "What is one safe, realistic thing I can handle right now?"',
    ],
    primaryAction: { label: 'Open Mood & Thought Tools', route: '/mind-check' },
    secondaryAction: { label: 'View Crisis & Counselling Info', route: '/support' },
    showHelpBanner: true,
  },
  positive: {
    id: 'positive',
    emoji: '🌱',
    label: 'I need a small positive activity',
    acknowledgment:
      'Tiny, manageable actions often lift momentum better than waiting until you feel 100% motivated.',
    promptQuestion: 'Choose one gentle 3–5 minute activity right here — no streak pressure.',
    includeBreathing: false,
    steps: [
      'Play a relaxed round of Memory Match or Mindland RPG.',
      'Step away from your desk for a 5-minute stretch or sunlight break.',
      'Message someone a small piece of appreciation or a meme.',
    ],
    primaryAction: { label: 'Open Memory & Adventure', route: '/memory-lab' },
    secondaryAction: { label: '5-Min Stretch & Motion', route: '/mind-motion' },
  },
  help: {
    id: 'help',
    emoji: '🩺',
    label: 'I need professional help',
    acknowledgment:
      'Reaching out for human, professional support is a strong and caring step. You do not have to navigate heavy distress alone.',
    promptQuestion: 'Use the free 24×7 helpline details below or open the full Support & Helplines directory.',
    includeBreathing: false,
    steps: [
      'In India, call Tele-MANAS at 14416 (free, 24 hours a day, trained counsellors).',
      'For immediate emergency danger, call 112 (or your local emergency number) right away.',
      'Reach out to a trusted friend, parent, mentor, or campus counsellor to stay with you while you call.',
    ],
    primaryAction: { label: 'Open Full Support Directory', route: '/support' },
    showHelpBanner: true,
  },
};

const NEED_ORDER: NeedId[] = [
  'overwhelmed',
  'listen',
  'concentrate',
  'lonely',
  'anxious',
  'positive',
  'help',
];

export function FirstAidRoom() {
  const navigate = useNavigate();
  const [selectedNeed, setSelectedNeed] = useState<NeedId>('overwhelmed');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [ventText, setVentText] = useState('');
  const [breathingOn, setBreathingOn] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    if (!breathingOn) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setBreathingOn(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathingOn]);

  const scenario = SCENARIOS[selectedNeed];
  const elapsed = 60 - secondsLeft;
  const breathPhase =
    !breathingOn && elapsed === 0
      ? 'Ready for 60s calm breath'
      : elapsed % 10 < 4
        ? 'Breathe in slowly (4s)'
        : 'Breathe out gently (6s)';

  const toggleStep = (step: string) => {
    setCompletedSteps((prev) => ({ ...prev, [step]: !prev[step] }));
  };

  return (
    <div className="page-container far-page">
      <header className="far-header">
        <div>
          <span className="far-eyebrow">CALM-DOWN SPACE • ONE CLICK AWAY</span>
          <h1>
            Emotional First-Aid Room <span aria-hidden="true">🕊️</span>
          </h1>
          <p className="page-description far-sub">
            Pick what you need right now — get one gentle, clear, and safe next step without digging
            through menus.
          </p>
        </div>

        <button
          type="button"
          className="far-help-pill"
          onClick={() => navigate('/support')}
        >
          <PhoneCall size={15} aria-hidden="true" />
          <span>Helplines &amp; Tele-MANAS (14416)</span>
        </button>
      </header>

      {/* Step 1: Choose what you need right now */}
      <section className="far-needs-grid" role="radiogroup" aria-label="What do you need right now?">
        {NEED_ORDER.map((id) => {
          const item = SCENARIOS[id];
          const active = selectedNeed === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              className={`far-need-btn ${active ? 'is-active' : ''} ${id === 'help' ? 'is-urgent' : ''}`}
              onClick={() => {
                setSelectedNeed(id);
                setBreathingOn(false);
                setSecondsLeft(60);
              }}
            >
              <span className="far-need-emoji" aria-hidden="true">
                {item.emoji}
              </span>
              <strong>{item.label}</strong>
            </button>
          );
        })}
      </section>

      {/* Step 2: Calm, Guided Response Card */}
      <section className="far-response-grid" aria-live="polite">
        <article className="far-main-card">
          <div className="far-card-title">
            <span className="far-title-emoji" aria-hidden="true">
              {scenario.emoji}
            </span>
            <div>
              <h2>{scenario.label}</h2>
              <p>{scenario.acknowledgment}</p>
            </div>
          </div>

          <div className="far-prompt-box">
            <Sparkles size={16} aria-hidden="true" />
            <span>{scenario.promptQuestion}</span>
          </div>

          {scenario.id === 'listen' && (
            <div className="far-vent-box">
              <label htmlFor="far-vent-input">Put it into words (stays only in this view):</label>
              <textarea
                id="far-vent-input"
                rows={4}
                value={ventText}
                onChange={(e) => setVentText(e.target.value)}
                placeholder="Write freely — whatever feels heavy right now..."
              />
            </div>
          )}

          {scenario.includeBreathing && (
            <div className={`far-breath-widget ${breathingOn ? 'is-running' : ''}`}>
              <div className="far-breath-info">
                <div className="far-breath-badge">
                  <Wind size={15} aria-hidden="true" />
                  <span>Optional 60-Second Reset</span>
                </div>
                <strong>{breathPhase}</strong>
                <small>{secondsLeft}s remaining</small>
              </div>

              <div className="far-breath-controls">
                <button
                  type="button"
                  className="far-btn-primary"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(60);
                    setBreathingOn((v) => !v);
                  }}
                >
                  {breathingOn ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
                  <span>{breathingOn ? 'Pause' : 'Start 60s Breath'}</span>
                </button>
                {(breathingOn || secondsLeft < 60) && (
                  <button
                    type="button"
                    className="far-btn-icon"
                    aria-label="Reset 60 second timer"
                    onClick={() => {
                      setBreathingOn(false);
                      setSecondsLeft(60);
                    }}
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* One Manageable Next Step */}
          <div className="far-steps-block">
            <h3>Pick just one manageable next step</h3>
            <div className="far-steps-list">
              {scenario.steps.map((step) => {
                const done = !!completedSteps[step];
                return (
                  <button
                    key={step}
                    type="button"
                    className={`far-step-btn ${done ? 'is-done' : ''}`}
                    onClick={() => toggleStep(step)}
                  >
                    <span className={`far-step-box ${done ? 'checked' : ''}`}>
                      {done && <Check size={13} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span>{step}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="far-cta-row">
            <button
              type="button"
              className="far-btn-primary"
              onClick={() => navigate(scenario.primaryAction.route)}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>{scenario.primaryAction.label}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>

            {scenario.secondaryAction && (
              <button
                type="button"
                className="far-btn-secondary"
                onClick={() => navigate(scenario.secondaryAction!.route)}
              >
                <Brain size={15} aria-hidden="true" />
                <span>{scenario.secondaryAction.label}</span>
              </button>
            )}
          </div>
        </article>

        {/* Right Side Panel: Always-visible Human & Crisis Support */}
        <aside className="far-side-stack">
          <article className={`far-support-card ${scenario.showHelpBanner ? 'is-highlighted' : ''}`}>
            <div className="far-support-head">
              <ShieldAlert size={18} aria-hidden="true" />
              <h3>Immediate Human Support</h3>
            </div>
            <p>
              If things feel unsafe or too heavy to carry alone, connect with a real person rather
              than staying in an app.
            </p>

            <div className="far-helpline-box">
              <strong>Tele-MANAS (India) — 14416</strong>
              <span>Free • 24 hours a day • Trained mental health counsellors</span>
              <div className="far-call-row">
                <a href="tel:14416" className="far-call-btn">
                  <PhoneCall size={14} aria-hidden="true" />
                  <span>Call 14416</span>
                </a>
                <a href="tel:112" className="far-call-btn is-emergency">
                  <span>Emergency 112</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              className="far-directory-link"
              onClick={() => navigate('/support')}
            >
              <Users size={15} aria-hidden="true" />
              <span>Open Support &amp; Counselling Directory</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </article>

          <article className="far-reminder-card">
            <HeartHandshake size={18} aria-hidden="true" />
            <div>
              <h4>Not a medical or crisis service</h4>
              <p>
                InfluxNeuro offers calm exercises and reflective prompts for everyday support—never a
                replacement for licensed care.
              </p>
            </div>
          </article>
        </aside>
      </section>
    </div>
  );
}
