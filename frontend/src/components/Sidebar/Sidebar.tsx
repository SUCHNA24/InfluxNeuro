import { useLocation, NavLink } from 'react-router-dom';
import {
  Home,
  MessageCircle,
  Gamepad2,
  Brain,
  Heart,
  Flower2,
  TrendingUp,
  Compass,
  Settings,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './Sidebar.css';

type NavItem = {
  name: string;
  path: string;
  icon: LucideIcon;
};

const navigation: NavItem[] = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'AI Buddy', path: '/ai-buddy', icon: MessageCircle },
  { name: 'Memory & Adventure', path: '/memory-lab', icon: Gamepad2 },
  { name: 'Mind Check', path: '/mind-check', icon: Heart },
  { name: 'Mind & Motion', path: '/mind-motion', icon: Flower2 },
  { name: 'My Growth', path: '/my-growth', icon: TrendingUp },
  { name: 'Explore SYNQORA', path: '/explore', icon: Compass },
];

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const location = useLocation();

  return (
    <aside
      className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="brand">
        <div className="brand-symbol" aria-hidden="true">
          <Brain size={21} />
        </div>
        <div>
          <h2>SYNQORA</h2>
        </div>
        <button
          className="mobile-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="navigation" aria-label="Primary">
        {navigation.map((item) => {
          const isActive =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
            >
              <item.icon size={18} aria-hidden="true" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

        <NavLink
          to="/settings"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          onClick={onClose}
          aria-current={location.pathname === '/settings' ? 'page' : undefined}
        >
          <Settings size={18} aria-hidden="true" />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="profile-mini" onClick={onClose}>
          <div className="avatar" aria-hidden="true">S</div>
          <div className="profile-text">
            <strong>Suchna</strong>
            <span>Lv. 7 • 2,450 XP</span>
          </div>
        </NavLink>
      </div>
    </aside>
  );
}
