import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, HeartHandshake, Menu, Moon, PhoneCall, Search, Sun } from 'lucide-react';
import { applyTheme, getStoredTheme, subscribeThemeChange } from '../../utils/theme';
import type { ThemeMode } from '../../utils/theme';
import './Topbar.css';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Home',
  '/first-aid': 'Emotional First-Aid Room',
  '/ai-buddy': 'AI Buddy',
  '/memory-lab': 'Memory & Adventure',
  '/mind-check': 'Mind Check & Guided Tools',
  '/mind-motion': 'Mind & Motion',
  '/my-growth': 'My Growth',
  '/support': 'Support & Helplines',
  '/notifications': 'Notifications',
  '/explore': 'Beyond Brain Games',
  '/settings': 'Settings',
};

const SEARCH_ITEMS = [
  { title: 'Emotional First-Aid Room', hint: 'Calm space when overwhelmed, anxious, or stuck', path: '/first-aid' },
  { title: 'Tele-MANAS (14416) & Support', hint: '24×7 helpline, crisis assistance & trusted contacts', path: '/support' },
  { title: 'Home Dashboard', hint: 'Daily Mind Journey & quick actions', path: '/' },
  { title: 'AI Buddy (Dippy)', hint: '5 conversation modes in EN / HI / Hinglish', path: '/ai-buddy' },
  { title: 'Memory & Adventure', hint: 'All memory games, Mindland RPG, XP & missions', path: '/memory-lab' },
  { title: 'Memory Sequence', hint: 'Adaptive 3×3 pattern memory game', path: '/memory-lab/game/Memory Sequence' },
  { title: 'Memory Match', hint: 'Visual card pair matching game', path: '/memory-lab/game/Memory Match' },
  { title: 'Number Recall', hint: 'Working memory number sequence practice', path: '/memory-lab/game/Number Recall' },
  { title: 'Mindland RPG', hint: 'Mimo & the Memory Crystals 5-realm quest', path: '/memory-lab' },
  { title: 'Mind Check & Guided Tools', hint: 'CBT Thought Explorer, Small Steps, Problem Solver & check-in', path: '/mind-check' },
  { title: 'Mind & Motion, Mood & 3D Brain', hint: '4-7-8 Breathing, Emotional Check-in & 3D Brain', path: '/mind-motion' },
  { title: 'My Growth & Wellness Journey', hint: 'Sleep, stress, reflections, goals & activity analytics', path: '/my-growth' },
  { title: 'Explore InfluxNeuro', hint: 'Research evidence, approaches, pricing & safety', path: '/explore' },
  { title: 'Notifications', hint: 'Gentle reminders, mood insights & updates', path: '/notifications' },
  { title: 'Settings & Large Text', hint: 'Theme, language & readable text size', path: '/settings' },
];

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => getStoredTheme());
  const inputRef = useRef<HTMLInputElement | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeThemeChange(setTheme);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const currentPage = location.pathname.startsWith('/memory-lab/game/')
    ? decodeURIComponent(location.pathname.split('/').pop() || 'Memory Lab')
    : PAGE_TITLES[location.pathname] || 'Home';

  const handleToggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  const q = searchQuery.trim().toLowerCase();
  const matches = q
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
      )
    : SEARCH_ITEMS.slice(0, 6);

  const handlePick = (path: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(path);
  };

  return (
    <header className="topbar" role="banner">
      <div className="top-left">
        <button
          className="mobile-menu"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
        <span className="topbar-crumb">{currentPage}</span>
      </div>

      <div className="top-actions">
        <button
          type="button"
          className="topbar-calm-pill"
          onClick={() => navigate('/first-aid')}
          title="Open Emotional First-Aid Room"
        >
          <HeartHandshake size={15} aria-hidden="true" />
          <span>Need Calm?</span>
        </button>

        <button
          type="button"
          className="topbar-help-pill"
          onClick={() => navigate('/support')}
          title="Tele-MANAS 14416 & Support Directory"
        >
          <PhoneCall size={14} aria-hidden="true" />
          <span>14416 Help</span>
        </button>

        <div className="search-wrap" ref={searchWrapRef}>
          <div className="search-box" role="search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              placeholder="Search games, buddy, 3D brain..."
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matches[0]) {
                  e.preventDefault();
                  handlePick(matches[0].path);
                }
              }}
              aria-label="Search InfluxNeuro"
            />
            <kbd className="search-kbd">⌘K</kbd>
          </div>

          {searchOpen && (
            <div className="search-dropdown" role="listbox" aria-label="Quick navigation results">
              {matches.length === 0 ? (
                <div className="search-empty">No matching tools found.</div>
              ) : (
                matches.map((item) => (
                  <button
                    key={item.path + item.title}
                    type="button"
                    className="search-result-btn"
                    onClick={() => handlePick(item.path)}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.hint}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          className="icon-button theme-toggle-btn"
          onClick={handleToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? (
            <Sun size={17} aria-hidden="true" />
          ) : (
            <Moon size={17} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          className="icon-button"
          aria-label="Open notifications"
          title="Notifications"
          onClick={() => navigate('/notifications')}
        >
          <Bell size={19} aria-hidden="true" />
          <span className="notification-dot" aria-hidden="true" />
        </button>

        <Link to="/settings" className="avatar top-avatar" aria-label="Open settings and profile">
          S
        </Link>
      </div>
    </header>
  );
}
