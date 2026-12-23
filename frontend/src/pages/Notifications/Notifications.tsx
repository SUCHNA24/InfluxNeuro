import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  Gamepad2,
  Heart,
  MessageCircle,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wind,
} from 'lucide-react';
import './Notifications.css';

type NotificationCategory = 'all' | 'unread' | 'reminders' | 'insights' | 'games';

type AppNotification = {
  id: string;
  category: Exclude<NotificationCategory, 'all' | 'unread'>;
  title: string;
  body: string;
  time: string;
  route: string;
  actionLabel: string;
  read: boolean;
};

const STORAGE_KEY = 'synqora-notifications-v1';

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    category: 'insights',
    title: 'Emotion Pattern Insight Ready',
    body: 'You recorded feeling overwhelmed on 3 days this week. Explore your notes or try a calming exercise.',
    time: '15m ago',
    route: '/mind-motion',
    actionLabel: 'View Insight',
    read: false,
  },
  {
    id: 'n2',
    category: 'reminders',
    title: 'Gentle Evening Wind-Down',
    body: 'Optional 3-minute 4-7-8 breathing session or quick mood check-in whenever you feel ready.',
    time: '1h ago',
    route: '/mind-motion',
    actionLabel: 'Start Breathing',
    read: false,
  },
  {
    id: 'n3',
    category: 'games',
    title: 'Mindland: Crystal Cave Awaits',
    body: 'Mimo recovered 1/5 Memory Crystals. Cast pattern spells to earn +100 XP in Memory & Adventure.',
    time: '3h ago',
    route: '/memory-lab',
    actionLabel: 'Play Mindland',
    read: false,
  },
  {
    id: 'n4',
    category: 'reminders',
    title: 'Dippy is ready to listen',
    body: 'Switch between Just Listen, Study, Motivation, Reflection, or Action mode anytime.',
    time: 'Yesterday',
    route: '/ai-buddy',
    actionLabel: 'Open AI Buddy',
    read: true,
  },
  {
    id: 'n5',
    category: 'insights',
    title: 'Wellness Journey Observation',
    body: 'You reported feeling more relaxed on days with a movement activity. Review your weekly summary.',
    time: '2 days ago',
    route: '/my-growth',
    actionLabel: 'Open My Growth',
    read: true,
  },
];

function loadNotifications(): AppNotification[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as AppNotification[];
      }
    }
  } catch {
    // ignore storage read error
  }
  return INITIAL_NOTIFICATIONS;
}

function saveNotifications(list: AppNotification[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage write error
  }
}

function NotificationIcon({ category }: { category: AppNotification['category'] }) {
  if (category === 'games') return <Gamepad2 size={18} aria-hidden="true" />;
  if (category === 'insights') return <Sparkles size={18} aria-hidden="true" />;
  return <Wind size={18} aria-hidden="true" />;
}

export function Notifications() {
  const navigate = useNavigate();
  const [items, setItems] = useState<AppNotification[]>(loadNotifications);
  const [filter, setFilter] = useState<NotificationCategory>('all');
  const [gentleReminders, setGentleReminders] = useState(true);
  const [calmEvening, setCalmEvening] = useState(true);

  const unreadCount = items.filter((n) => !n.read).length;

  const updateItems = (next: AppNotification[]) => {
    setItems(next);
    saveNotifications(next);
  };

  const markAllRead = () => {
    updateItems(items.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    updateItems(items.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const removeItem = (id: string) => {
    updateItems(items.filter((n) => n.id !== id));
  };

  const resetSamples = () => {
    updateItems(INITIAL_NOTIFICATIONS);
  };

  const handleOpen = (item: AppNotification) => {
    if (!item.read) {
      updateItems(items.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
    }
    navigate(item.route);
  };

  const visibleItems = items.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !item.read;
    return item.category === filter;
  });

  return (
    <div className="page-container nt-page">
      <header className="nt-header">
        <div>
          <span className="nt-eyebrow">GENTLE UPDATES • NO STREAK GUILT</span>
          <h1>
            Notifications <span aria-hidden="true">🔔</span>
          </h1>
          <p className="page-description nt-sub">
            {unreadCount > 0
              ? `You have ${unreadCount} unread gentle update${unreadCount === 1 ? '' : 's'}.`
              : 'You are all caught up. Take everything at your own pace.'}
          </p>
        </div>

        <div className="nt-header-actions">
          {unreadCount > 0 && (
            <button type="button" className="nt-pill-btn is-primary" onClick={markAllRead}>
              <CheckCheck size={15} aria-hidden="true" />
              <span>Mark all read</span>
            </button>
          )}
          <button
            type="button"
            className="nt-pill-btn"
            onClick={() => navigate('/settings')}
          >
            <Settings size={15} aria-hidden="true" />
            <span>Notification Settings</span>
          </button>
        </div>
      </header>

      <div className="nt-tabs" role="tablist" aria-label="Filter notifications">
        {(
          [
            { id: 'all', label: `All (${items.length})` },
            { id: 'unread', label: `Unread (${unreadCount})` },
            { id: 'reminders', label: 'Reminders' },
            { id: 'insights', label: 'Insights' },
            { id: 'games', label: 'Games & XP' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            className="nt-tab-btn"
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="nt-grid">
        {/* Notifications Feed */}
        <section className="nt-feed" aria-label="Notifications list">
          {visibleItems.length === 0 ? (
            <article className="nt-empty-card">
              <Bell size={28} aria-hidden="true" />
              <h2>Nothing in this view</h2>
              <p>Switch filters or restore gentle sample updates anytime.</p>
              <button type="button" className="nt-pill-btn" onClick={resetSamples}>
                Restore Sample Notifications
              </button>
            </article>
          ) : (
            visibleItems.map((item) => (
              <article
                key={item.id}
                className={`nt-card ${item.read ? 'is-read' : 'is-unread'}`}
              >
                <div className="nt-card-ico">
                  <NotificationIcon category={item.category} />
                </div>

                <div className="nt-card-body">
                  <div className="nt-card-top">
                    <div className="nt-title-wrap">
                      {!item.read && <span className="nt-unread-dot" aria-label="Unread" />}
                      <h3>{item.title}</h3>
                    </div>
                    <span className="nt-time">{item.time}</span>
                  </div>

                  <p>{item.body}</p>

                  <div className="nt-card-actions">
                    <button
                      type="button"
                      className="nt-open-btn"
                      onClick={() => handleOpen(item)}
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      className="nt-ghost-btn"
                      onClick={() => toggleRead(item.id)}
                    >
                      <Check size={14} aria-hidden="true" />
                      <span>{item.read ? 'Mark unread' : 'Mark read'}</span>
                    </button>

                    <button
                      type="button"
                      className="nt-ghost-btn is-danger"
                      aria-label={`Dismiss ${item.title}`}
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        {/* Right Side: Quick Reminder Preferences */}
        <aside className="nt-side">
          <article className="nt-side-card">
            <h2>Quick Preferences</h2>
            <p className="nt-side-sub">
              Every reminder is optional and pauseable — wellness never adds extra pressure.
            </p>

            <label className="nt-toggle-row">
              <div>
                <strong>Daily Gentle Check-in</strong>
                <span>Soft nudge to notice mood &amp; sleep</span>
              </div>
              <input
                type="checkbox"
                checked={gentleReminders}
                onChange={(e) => setGentleReminders(e.target.checked)}
              />
            </label>

            <label className="nt-toggle-row">
              <div>
                <strong>Evening Calm Pause</strong>
                <span>Optional 4-7-8 breathing reminder</span>
              </div>
              <input
                type="checkbox"
                checked={calmEvening}
                onChange={(e) => setCalmEvening(e.target.checked)}
              />
            </label>

            <div className="nt-quick-links">
              <button type="button" onClick={() => navigate('/mind-check')}>
                <Heart size={15} aria-hidden="true" />
                <span>Log Mind Check</span>
              </button>
              <button type="button" onClick={() => navigate('/ai-buddy')}>
                <MessageCircle size={15} aria-hidden="true" />
                <span>Talk to Dippy</span>
              </button>
            </div>
          </article>

          <article className="nt-safe-card">
            <ShieldCheck size={18} aria-hidden="true" />
            <p>
              InfluxNeuro never sends guilt-inducing alerts or punishing streak warnings.
            </p>
          </article>
        </aside>
      </div>
    </div>
  );
}
