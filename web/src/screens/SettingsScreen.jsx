import { Bell, Eye, Moon, Shield, ShieldAlert, Sparkles, UserRoundCog } from 'lucide-react';
import { ListPanel } from '../components/Common.jsx';

export function SettingsScreen({ settings, onToggle, onNavigate }) {
  return (
    <div className="settings-list screen-list">
      <div className="section-heading"><h3>Preferences</h3></div>
      {[['darkMode', Moon, 'Dark mode', 'Preview the app in a softer night palette.'], ['notifications', Bell, 'Notifications', 'Match, message, and activity reminders.'], ['onlineStatus', Eye, 'Online status', 'Let matches see recent activity.'], ['profileVisible', UserRoundCog, 'Profile visibility', 'Show your profile in Discover.']].map(([key, Icon, title, copy]) => <button className="setting-row" key={key} onClick={() => onToggle(key)}><Icon /><div><strong>{title}</strong><p>{copy}</p></div><label className="switch"><input type="checkbox" checked={settings[key]} readOnly /><span /></label></button>)}
      <ListPanel icon={Sparkles} title="Infinity Plus" copy="Review spotlight, filters, first messages, private browsing, and interest insights." action="Open" onClick={() => onNavigate('premium')} />
      <ListPanel icon={ShieldAlert} title="Moderation Queue" copy="Review pending events, reports, profiles, photos, and escalations." action="Staff" onClick={() => onNavigate('moderation')} />
      <ListPanel icon={Shield} title="Safety" copy="Report, block, and review safe dating practices." action="Open" onClick={() => onNavigate('safety')} />
      <ListPanel title="Community standards" copy="Expectations for honest, respectful interaction." action="Open" onClick={() => onNavigate('community')} />
    </div>
  );
}
