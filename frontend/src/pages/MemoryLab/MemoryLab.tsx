import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Check,
  ExternalLink,
  Flame,
  Flower2,
  Gamepad2,
  Heart,
  Maximize2,
  Minimize2,
  Play,
  Sparkles,
  Wind,
} from 'lucide-react';
import './MemoryLab.css';

type GameId = 'sequence' | 'match' | 'number' | 'mindland';

type PlayableGame = {
  id: GameId;
  name: string;
  description: string;
  level: string;
  tag: string;
  action: 'route' | 'mindland';
};

const GAMES: readonly PlayableGame[] = [
  {
    id: 'sequence',
    name: 'Memory Sequence',
    description: 'Recall the color pattern',
    level: 'Beginner – Advanced',
    tag: 'Pattern Recall',
    action: 'route',
  },
  {
    id: 'match',
    name: 'Memory Match',
    description: 'Find the matching pairs',
    level: 'Beginner – Expert',
    tag: 'Visual Memory',
    action: 'route',
  },
  {
    id: 'number',
    name: 'Number Recall',
    description: 'Remember the number series',
    level: 'Beginner – Advanced',
    tag: 'Working Memory',
    action: 'route',
  },
  {
    id: 'mindland',
    name: 'Mindland RPG',
    description: 'Help Mimo recover 5 Memory Crystals',
    level: '5 Realms • 6 Spells',
    tag: 'Adventure RPG',
    action: 'mindland',
  },
];

const UPCOMING_WORLDS = [
  { name: 'Focus Hunter', desc: 'Attention & target spotting' },
  { name: 'Pattern Forge', desc: 'Adaptive changing patterns' },
  { name: 'Story Vault', desc: 'Contextual story recall' },
] as const;

type AdventureTab = 'daily' | 'weekly' | 'achievements';

type Mission = {
  id: string;
  title: string;
  xp: number;
  icon: 'game' | 'breath' | 'mood';
  done: boolean;
};

const INITIAL_DAILY: Mission[] = [
  { id: 'm1', title: 'Play a memory game', xp: 100, icon: 'game', done: true },
  { id: 'm2', title: 'Do a breathing session', xp: 50, icon: 'breath', done: false },
  { id: 'm3', title: 'Check-in your mood', xp: 50, icon: 'mood', done: false },
];

const WEEKLY_GOALS = [
  { id: 'w1', title: 'Complete 5 Memory Lab rounds', progress: '3 / 5', xp: '+250 XP' },
  { id: 'w2', title: 'Maintain a 7-day check-in streak', progress: '6 / 7', xp: '+300 XP' },
  { id: 'w3', title: 'Try 3 Mind & Motion pauses', progress: '2 / 3', xp: '+150 XP' },
];

const ACHIEVEMENTS = [
  { id: 'a1', title: 'First Bloom', desc: 'Reached Level 5 with your Sakura Tree', unlocked: true },
  { id: 'a2', title: 'Calm Streak', desc: 'Checked in 11 days in a row', unlocked: true },
  { id: 'a3', title: 'Memory Master', desc: 'Completed 50 brain training games', unlocked: true },
  { id: 'a4', title: 'Radiant Grove', desc: 'Reach 3,000 XP to unlock Level 8', unlocked: false },
];

function GameArtwork({ id }: { id: GameId }) {
  if (id === 'sequence') {
    return (
      <svg viewBox="0 0 180 120" className="ml-art-svg" aria-hidden="true">
        <polygon points="90,26 116,40 90,54 64,40" fill="#f3c56f" />
        <polygon points="64,40 90,54 90,82 64,68" fill="#e6a852" />
        <polygon points="116,40 90,54 90,82 116,68" fill="#f8d88e" />

        <polygon points="60,54 86,68 60,82 34,68" fill="#d97592" />
        <polygon points="34,68 60,82 60,108 34,94" fill="#b44f6d" />
        <polygon points="86,68 60,82 60,108 86,94" fill="#e691a9" />

        <polygon points="120,54 146,68 120,82 94,68" fill="#b77797" />
        <polygon points="94,68 120,82 120,108 94,94" fill="#8b3b5c" />
        <polygon points="146,68 120,82 120,108 146,94" fill="#cf93b1" />
      </svg>
    );
  }
  if (id === 'match') {
    return (
      <svg viewBox="0 0 180 120" className="ml-art-svg" aria-hidden="true">
        <rect x="40" y="28" width="44" height="58" rx="9" fill="#c96b8c" transform="rotate(-14 62 57)" />
        <rect x="68" y="22" width="46" height="60" rx="9" fill="#8b3b5c" stroke="#ffffff" strokeWidth="2" />
        <path d="M91 40 C98 46, 98 58, 91 64 C84 58, 84 46, 91 40 Z" fill="#f8d5e2" />
        <rect x="98" y="34" width="44" height="58" rx="9" fill="#f3a9c2" transform="rotate(14 120 63)" stroke="#ffffff" strokeWidth="2" />
        <circle cx="122" cy="61" r="9" fill="#8b3b5c" opacity="0.35" />
      </svg>
    );
  }
  if (id === 'number') {
    return (
      <svg viewBox="0 0 180 120" className="ml-art-svg" aria-hidden="true">
        <rect x="34" y="38" width="44" height="54" rx="9" fill="#b86081" transform="rotate(-12 56 65)" />
        <text x="53" y="72" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" transform="rotate(-12 56 65)">7</text>

        <rect x="68" y="26" width="46" height="58" rx="9" fill="#8b3b5c" stroke="#ffffff" strokeWidth="2" />
        <text x="91" y="63" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800">3</text>

        <rect x="104" y="38" width="44" height="54" rx="9" fill="#d987a6" transform="rotate(12 126 65)" stroke="#ffffff" strokeWidth="2" />
        <text x="127" y="73" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" transform="rotate(12 126 65)">9</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" className="ml-art-svg" aria-hidden="true">
      {/* Memory Crystal Diamond */}
      <polygon points="90,14 114,44 90,74 66,44" fill="#8b5cff" opacity="0.9" />
      <polygon points="90,14 114,44 90,44" fill="#b594ff" />
      <polygon points="66,44 90,44 90,74" fill="#6b3ce0" />
      {/* Orbiting Side Gems */}
      <polygon points="44,44 54,56 44,68 34,56" fill="#29d4ff" opacity="0.9" />
      <polygon points="136,44 146,56 136,68 126,56" fill="#ffd23f" opacity="0.95" />
      {/* Stylized Fox Badge */}
      <circle cx="90" cy="86" r="22" fill="#f3a25f" stroke="#ffffff" strokeWidth="2" />
      <polygon points="73,74 79,56 88,68" fill="#e07a38" />
      <polygon points="107,74 101,56 92,68" fill="#e07a38" />
      <circle cx="83" cy="85" r="2.5" fill="#2b1920" />
      <circle cx="97" cy="85" r="2.5" fill="#2b1920" />
      <polygon points="87,92 93,92 90,96" fill="#2b1920" />
    </svg>
  );
}

export function MemoryLab() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<AdventureTab>('daily');
  const [missions, setMissions] = useState<Mission[]>(INITIAL_DAILY);
  const [expandedMindland, setExpandedMindland] = useState(false);
  const mindlandRef = useRef<HTMLElement | null>(null);
  const gamesRef = useRef<HTMLElement | null>(null);

  const bonusXp = missions.filter((m) => m.done && m.id !== 'm1').reduce((s, m) => s + m.xp, 0);
  const totalXp = 2450 + bonusXp;
  const pct = Math.min(100, Math.round((totalXp / 3000) * 100));

  const toggleMission = (id: string) => {
    setMissions((prev) => prev.map((m) => (m.id === id ? { ...m, done: !m.done } : m)));
  };

  const scrollToMindland = () => {
    mindlandRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToGames = () => {
    gamesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-container ml-rose-page">
      {/* Page Header */}
      <header className="ml-header">
        <div>
          <h1>
            Memory Lab &amp; Brain Adventure <span aria-hidden="true">🧠🎮</span>
          </h1>
          <p className="page-description ml-subtitle">
            Play every cognitive game, explore Mindland RPG, complete daily quests, and earn XP.
          </p>
        </div>

        <div className="ml-header-badges">
          <button type="button" className="ml-jump-pill" onClick={scrollToGames}>
            <Gamepad2 size={15} aria-hidden="true" />
            <span>4 Playable Games</span>
          </button>
          <button type="button" className="ml-jump-pill is-accent" onClick={scrollToMindland}>
            <Play size={14} fill="currentColor" aria-hidden="true" />
            <span>Play Mindland RPG</span>
          </button>
        </div>
      </header>

      {/* Section 1: All Playable Memory & Adventure Games */}
      <section ref={gamesRef} className="ml-section-block" aria-labelledby="all-games-heading">
        <div className="ml-section-heading">
          <h2 id="all-games-heading">All Games</h2>
          <span>Interactive brain &amp; memory training — choose any game to begin</span>
        </div>

        <div className="ml-cards-grid" role="list">
          {GAMES.map((game) => (
            <article className="ml-game-card" key={game.id} role="listitem">
              <div className={`ml-art-stage ${game.id === 'mindland' ? 'is-mindland' : ''}`}>
                <GameArtwork id={game.id} />
                <span className="ml-game-tag">{game.tag}</span>
              </div>

              <div className="ml-card-body">
                <h3>{game.name}</h3>
                <p>{game.description}</p>
                <span className="ml-level-tag">{game.level}</span>
              </div>

              <button
                type="button"
                className="ml-play-pill"
                onClick={() =>
                  game.action === 'mindland'
                    ? scrollToMindland()
                    : navigate(`/memory-lab/game/${game.name}`)
                }
              >
                <span>Play</span>
                <Play size={14} fill="currentColor" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="ml-upcoming-strip" aria-label="Upcoming game previews">
          <span className="ml-upcoming-label">
            <Sparkles size={14} aria-hidden="true" /> More Challenge Worlds:
          </span>
          <div className="ml-upcoming-pills">
            {UPCOMING_WORLDS.map((world) => (
              <button
                key={world.name}
                type="button"
                className="ml-upcoming-btn"
                onClick={() => navigate(`/memory-lab/game/${world.name}`)}
                title={`${world.desc} (Preview)`}
              >
                <strong>{world.name}</strong>
                <span>{world.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Brain Adventure Missions, Sakura Island & XP */}
      <section className="ba-rose-grid" aria-label="Brain Adventure progress and missions">
        <div className="ba-island-stage" aria-label="Companion island illustration">
          <div className="ba-island-aura" aria-hidden="true" />
          <svg viewBox="0 0 360 360" className="ba-island-svg" role="img" aria-label="Floating cherry blossom island">
            <circle cx="180" cy="145" r="115" fill="rgba(244, 178, 206, 0.25)" />
            <path d="M84 226 Q180 202 276 226 L236 296 Q180 326 124 296 Z" fill="#926b58" />
            <path d="M124 296 Q180 326 236 296 L208 320 Q180 335 152 320 Z" fill="#785444" />
            <ellipse cx="180" cy="226" rx="98" ry="26" fill="#9fc67a" />
            <ellipse cx="180" cy="222" rx="84" ry="18" fill="#b4d98d" />
            <path
              d="M174 222 Q168 184 176 148 Q162 128 140 120 M176 154 Q196 134 214 126 M178 176 Q192 162 204 156"
              fill="none"
              stroke="#684539"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="180" cy="112" r="56" fill="#f3a8c3" />
            <circle cx="132" cy="128" r="40" fill="#f7bdd3" />
            <circle cx="226" cy="126" r="42" fill="#f7bdd3" />
            <circle cx="160" cy="88" r="38" fill="#fbd2e2" />
            <circle cx="204" cy="92" r="36" fill="#fbd2e2" />
            <circle cx="180" cy="128" r="44" fill="#ee96b6" opacity="0.65" />
            <ellipse cx="110" cy="186" rx="5" ry="3" fill="#f5abc7" transform="rotate(25 110 186)" />
            <ellipse cx="252" cy="176" rx="5" ry="3" fill="#f5abc7" transform="rotate(-20 252 176)" />
            <ellipse cx="96" cy="252" rx="4" ry="2.5" fill="#f5abc7" transform="rotate(40 96 252)" />
            <circle cx="268" cy="108" r="3.5" fill="#f8d27a" />
            <circle cx="98" cy="102" r="3" fill="#f8d27a" />
          </svg>
        </div>

        <div className="ba-rose-right">
          <article className="ba-level-card">
            <div className="ba-level-top">
              <h2>Level 7 • Brain Adventure</h2>
              <span>{totalXp.toLocaleString()} / 3,000 XP</span>
            </div>
            <div
              className="ba-level-track"
              role="progressbar"
              aria-valuenow={totalXp}
              aria-valuemin={0}
              aria-valuemax={3000}
            >
              <div className="ba-level-fill" style={{ width: `${pct}%` }} />
            </div>
          </article>

          <article className="ba-missions-card">
            <div className="ba-tabs-row" role="tablist" aria-label="Adventure sections">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'daily'}
                className="ba-tab-btn"
                onClick={() => setTab('daily')}
              >
                Daily Missions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'weekly'}
                className="ba-tab-btn"
                onClick={() => setTab('weekly')}
              >
                Weekly
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'achievements'}
                className="ba-tab-btn"
                onClick={() => setTab('achievements')}
              >
                Achievements
              </button>
            </div>

            {tab === 'daily' && (
              <div className="ba-list" role="tabpanel">
                {missions.map((m) => (
                  <div key={m.id} className={`ba-mission-row ${m.done ? 'is-done' : ''}`}>
                    <button
                      type="button"
                      className="ba-mission-main"
                      onClick={() => (m.id === 'm1' ? scrollToMindland() : toggleMission(m.id))}
                    >
                      <span className="ba-m-icon" aria-hidden="true">
                        {m.icon === 'game' && <Gamepad2 size={16} />}
                        {m.icon === 'breath' && <Wind size={16} />}
                        {m.icon === 'mood' && <Heart size={16} />}
                      </span>
                      <strong>{m.title}</strong>
                    </button>

                    <div className="ba-mission-right">
                      {m.id === 'm1' && (
                        <button
                          type="button"
                          className="ba-play-pill"
                          onClick={scrollToMindland}
                          aria-label="Play Mindland memory game"
                        >
                          <Play size={12} aria-hidden="true" />
                          Play Mindland
                        </button>
                      )}
                      <span className="ba-xp-text">+{m.xp} XP</span>
                      <button
                        type="button"
                        className={`ba-check-circle ${m.done ? 'checked' : ''}`}
                        onClick={() => toggleMission(m.id)}
                        aria-label={`Mark ${m.title} as ${m.done ? 'incomplete' : 'complete'}`}
                        aria-pressed={m.done}
                      >
                        {m.done && <Check size={13} strokeWidth={3} aria-hidden="true" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'weekly' && (
              <div className="ba-list" role="tabpanel">
                {WEEKLY_GOALS.map((g) => (
                  <div className="ba-mission-row" key={g.id}>
                    <div className="ba-mission-left">
                      <span className="ba-m-icon" aria-hidden="true">
                        <Flame size={16} />
                      </span>
                      <div>
                        <strong>{g.title}</strong>
                        <small>{g.progress}</small>
                      </div>
                    </div>
                    <span className="ba-xp-text">{g.xp}</span>
                  </div>
                ))}
              </div>
            )}

            {tab === 'achievements' && (
              <div className="ba-list" role="tabpanel">
                {ACHIEVEMENTS.map((a) => (
                  <div className={`ba-mission-row ${a.unlocked ? 'is-done' : ''}`} key={a.id}>
                    <div className="ba-mission-left">
                      <span className="ba-m-icon" aria-hidden="true">
                        {a.unlocked ? <Award size={16} /> : <Flower2 size={16} />}
                      </span>
                      <div>
                        <strong>{a.title}</strong>
                        <small>{a.desc}</small>
                      </div>
                    </div>
                    <span className="ba-xp-text">{a.unlocked ? 'Unlocked' : 'Locked'}</span>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>

      {/* Section 3: Playable Mindland – Mimo and the Memory Crystals */}
      <section
        ref={mindlandRef}
        id="mindland-game"
        className="ba-mindland-card"
        aria-label="Mindland Memory Game"
      >
        <div className="ba-mindland-header">
          <div className="ba-mindland-title">
            <span className="ba-mindland-badge" aria-hidden="true">
              🦊
            </span>
            <div>
              <h2>Mindland – Mimo and the Memory Crystals</h2>
              <p>
                Help Mimo recover the 5 Memory Crystals across 5 realms by casting pattern,
                sequence, digit, visual, word-pair, and 2-back memory spells.
              </p>
            </div>
          </div>

          <div className="ba-mindland-actions">
            <button
              type="button"
              className="ba-mindland-btn"
              onClick={() => setExpandedMindland((prev) => !prev)}
              aria-label={expandedMindland ? 'Compact Mindland view' : 'Expand Mindland view'}
            >
              {expandedMindland ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{expandedMindland ? 'Compact' : 'Expand'}</span>
            </button>
            <a
              href="/mindland.html"
              target="_blank"
              rel="noopener noreferrer"
              className="ba-mindland-btn"
            >
              <ExternalLink size={15} />
              <span>Full View</span>
            </a>
          </div>
        </div>

        <div className={`ba-mindland-frame-wrap ${expandedMindland ? 'is-expanded' : ''}`}>
          <iframe
            src="/mindland.html"
            title="Mindland – Mimo and the Memory Crystals"
            className="ba-mindland-iframe"
            loading="lazy"
          />
        </div>

        <p className="ba-mindland-note">
          For fun and practice. Not a medical or diagnostic test.
        </p>
      </section>
    </div>
  );
}
