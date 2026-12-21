import { useEffect, useState } from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';
import {
  applyTextScale,
  applyTheme,
  getStoredTextScale,
  getStoredTheme,
  subscribeThemeChange,
} from '../../utils/theme';
import type { TextScale, ThemeMode } from '../../utils/theme';
import './Settings.css';

type SettingsTab = 'profile' | 'preferences' | 'notifications' | 'privacy' | 'account';
type ThemeChoice = 'light' | 'dark' | 'system';

const TABS: { id: SettingsTab; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'preferences', label: 'Preferences' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'privacy', label: 'Privacy & Data' },
  { id: 'account', label: 'Account' },
];

export function Settings() {
  const [tab, setTab] = useState<SettingsTab>('profile');
  const [fullName, setFullName] = useState('Suchna Ghosh');
  const [email, setEmail] = useState('suchna.ghosh@iter.ac.in');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>(() => getStoredTheme());
  const [textScale, setTextScale] = useState<TextScale>(() => getStoredTextScale());
  const [editing, setEditing] = useState(true);
  const [dailyReminders, setDailyReminders] = useState(true);
  const [localStorageOnly, setLocalStorageOnly] = useState(true);
  const [savedNote, setSavedNote] = useState('');

  useEffect(() => {
    return subscribeThemeChange((mode: ThemeMode) => {
      setThemeChoice(mode);
    });
  }, []);

  const handleThemeSelect = (choice: ThemeChoice) => {
    setThemeChoice(choice);
    if (choice === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark ? 'dark' : 'light');
    } else {
      applyTheme(choice);
    }
  };

  return (
    <div className="page-container st-rose-page">
      <header className="st-rose-header">
        <h1>
          Settings <span aria-hidden="true">⚙️</span>
        </h1>
      </header>

      <div className="st-rose-tabs" role="tablist" aria-label="Settings sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className="st-rose-tab"
            onClick={() => {
              setTab(t.id);
              setSavedNote('');
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="st-profile-grid" role="tabpanel">
          <article className="st-card st-avatar-card">
            <div className="st-avatar-ring">
              <div className="st-avatar-circle" aria-hidden="true">
                {fullName.trim().charAt(0).toUpperCase() || 'S'}
              </div>
              <span className="st-cam-badge" aria-hidden="true">
                <Camera size={13} />
              </span>
            </div>
            <h2>{fullName}</h2>
            <p>{email}</p>
            <button
              type="button"
              className="st-edit-pill"
              onClick={() => setEditing((v) => !v)}
            >
              {editing ? 'Save Profile' : 'Edit Profile'}
            </button>
          </article>

          <article className="st-card">
            <h2>Personal Information</h2>
            <div className="st-form-rows">
              <label className="st-field-row">
                <span>Full Name</span>
                <input
                  type="text"
                  value={fullName}
                  disabled={!editing}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </label>

              <label className="st-field-row">
                <span>Language</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
                >
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </label>

              <div className="st-field-row">
                <span>Theme</span>
                <div className="st-theme-pills" role="group" aria-label="Theme mode">
                  {(['light', 'dark', 'system'] as const).map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      aria-pressed={themeChoice === choice}
                      className={`st-theme-chip ${themeChoice === choice ? 'active' : ''}`}
                      onClick={() => handleThemeSelect(choice)}
                    >
                      {choice.charAt(0).toUpperCase() + choice.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}

      {tab === 'preferences' && (
        <article className="st-card" role="tabpanel">
          <h2>Personalization &amp; Readability</h2>
          <label className="st-field-row">
            <span>Email Address</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <div className="st-field-row">
            <span>Text Size</span>
            <div className="st-theme-pills" role="group" aria-label="Text size">
              <button
                type="button"
                aria-pressed={textScale === 'normal'}
                className={`st-theme-chip ${textScale === 'normal' ? 'active' : ''}`}
                onClick={() => {
                  setTextScale('normal');
                  applyTextScale('normal');
                }}
              >
                Standard
              </button>
              <button
                type="button"
                aria-pressed={textScale === 'large'}
                className={`st-theme-chip ${textScale === 'large' ? 'active' : ''}`}
                onClick={() => {
                  setTextScale('large');
                  applyTextScale('large');
                }}
              >
                Large &amp; Easy Read
              </button>
            </div>
          </div>
          <p className="st-muted-note">
            Choose Large &amp; Easy Read for bigger labels and comfortable reading across all pages.
          </p>
        </article>
      )}

      {tab === 'notifications' && (
        <article className="st-card" role="tabpanel">
          <h2>Notifications</h2>
          <label className="st-toggle-item">
            <div>
              <strong>Gentle Daily Reminders</strong>
              <p>Receive one calm reminder for your daily mission and breathing break.</p>
            </div>
            <input
              type="checkbox"
              checked={dailyReminders}
              onChange={(e) => setDailyReminders(e.target.checked)}
            />
          </label>
        </article>
      )}

      {tab === 'privacy' && (
        <article className="st-card" role="tabpanel">
          <h2>Privacy &amp; Data</h2>
          <label className="st-toggle-item">
            <div>
              <strong>Private Local Reflection Storage</strong>
              <p>Store mood check-ins and journal reflections locally in your browser.</p>
            </div>
            <input
              type="checkbox"
              checked={localStorageOnly}
              onChange={(e) => setLocalStorageOnly(e.target.checked)}
            />
          </label>
        </article>
      )}

      {tab === 'account' && (
        <article className="st-card st-account-card" role="tabpanel">
          <div>
            <h2>Account &amp; Data Deletion</h2>
            <p className="st-muted-note">
              Clear saved local mood logs and reset demo workspace preferences.
            </p>
          </div>
          <button
            type="button"
            className="st-danger-pill"
            onClick={() => setSavedNote('Demo mode: Workspace preferences are preserved.')}
          >
            Delete My Data
          </button>
          {savedNote && (
            <div className="st-status-msg" role="status">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{savedNote}</span>
            </div>
          )}
        </article>
      )}
    </div>
  );
}
