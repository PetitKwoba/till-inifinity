import { CalendarHeart, Heart, MessageCircle, Settings, Sparkles, User, Search } from 'lucide-react';
import { appBrand } from '../data/brand.js';

const tabs = [
  { id: 'discover', label: 'Discover', icon: Search },
  { id: 'likes', label: 'Likes', icon: Heart },
  { id: 'matches', label: 'Matches', icon: MessageCircle },
  { id: 'events', label: 'Events', icon: CalendarHeart },
  { id: 'profile', label: 'Profile', icon: User }
];

export function AppShell({ activeScreen, screenMeta, onNavigate, onOpenSheet, children }) {
  return (
    <main className="phone-stage" aria-live="polite">
      <header className="top-bar">
        <button className="icon-btn" onClick={() => onNavigate('settings')} aria-label="Open settings">
          <Settings />
        </button>
        <div>
          <p className="top-kicker">{screenMeta.kicker}</p>
          <h2><img className="top-brand-icon" src={appBrand.icon} alt="" />{screenMeta.title}</h2>
        </div>
        <button className="icon-btn notification-dot" onClick={() => onNavigate('premium')} aria-label="Open premium tools">
          <img className="premium-brand-icon" src={appBrand.icon} alt="" />
        </button>
      </header>
      <section className="screen is-active">{children}</section>
      <nav className="bottom-nav" aria-label="Primary navigation">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} className={`nav-item ${activeScreen === tab.id ? 'is-active' : ''}`} onClick={() => onNavigate(tab.id)}>
              <Icon />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </main>
  );
}


