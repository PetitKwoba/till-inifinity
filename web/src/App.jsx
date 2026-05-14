import { useMemo, useState } from 'react';
import { AppShell } from './components/AppShell.jsx';
import { Sheet, Toast } from './components/Overlay.jsx';
import { CommunityScreen } from './screens/CommunityScreen.jsx';
import { DiscoverScreen } from './screens/DiscoverScreen.jsx';
import { EventsScreen } from './screens/EventsScreen.jsx';
import { LikesScreen } from './screens/LikesScreen.jsx';
import { MatchesScreen } from './screens/MatchesScreen.jsx';
import { ModerationScreen } from './screens/ModerationScreen.jsx';
import { PremiumScreen } from './screens/PremiumScreen.jsx';
import { ProfileScreen } from './screens/ProfileScreen.jsx';
import { SafetyScreen } from './screens/SafetyScreen.jsx';
import { SettingsScreen } from './screens/SettingsScreen.jsx';
import { currentUser, dateIdeas, events as seedEvents, initialMatches, moderationItems as seedModerationItems, profiles as seedProfiles } from './data/mockData.js';
import { appBrand } from './data/brand.js';
import { Camera, Check, ClipboardList, LogIn, MessageSquareText, ShieldCheck, UserPlus } from 'lucide-react';

const meta = {
  discover: { title: appBrand.name, kicker: 'Discover' },
  likes: { title: 'Likes', kicker: 'Infinity Plus' },
  matches: { title: 'Matches', kicker: 'Chat' },
  events: { title: 'Activities', kicker: 'Events' },
  profile: { title: 'Profile', kicker: 'You' },
  settings: { title: 'Settings', kicker: 'Account' },
  premium: { title: 'Infinity Plus', kicker: 'Plans' },
  moderation: { title: 'Moderation', kicker: 'Staff' },
  safety: { title: 'Safety', kicker: 'Protection' },
  community: { title: 'Standards', kicker: 'Community' }
};

export default function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [activeScreen, setActiveScreen] = useState('discover');
  const [profiles, setProfiles] = useState(seedProfiles);
  const [matches, setMatches] = useState(initialMatches);
  const [events, setEvents] = useState(seedEvents);
  const [moderationItems, setModerationItems] = useState(seedModerationItems);
  const [staffRole, setStaffRole] = useState('Moderator');
  const [deckIndex, setDeckIndex] = useState(0);
  const [lastIndex, setLastIndex] = useState(null);
  const [feed, setFeed] = useState('nearby');
  const [sheet, setSheet] = useState(null);
  const [toast, setToast] = useState('');
  const [activeMatchId, setActiveMatchId] = useState(null);
  const [draft, setDraft] = useState('');
  const [eventCategory, setEventCategory] = useState('all');
  const [settings, setSettings] = useState({ darkMode: false, notifications: true, onlineStatus: true, profileVisible: true, ninjaMode: false });
  const [note, setNote] = useState('');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const orderedProfiles = useMemo(() => feed === 'top' ? [...profiles].sort((a, b) => b.compatibility - a.compatibility) : feed === 'new' ? [...profiles].reverse() : profiles, [feed, profiles]);
  const activeMatch = matches.find((match) => match.id === activeMatchId) || null;

  function notify(message) {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(''), 2400);
  }

  function ensureMatch(profile) {
    const existing = matches.find((match) => match.profileId === profile.id);
    if (existing) return existing;
    const match = { id: Date.now(), profileId: profile.id, unread: 0, last: 'You matched. Start the conversation.', time: 'now', messages: [{ id: 1, type: 'received', text: `You and ${profile.name} matched.` }] };
    setMatches((items) => [match, ...items]);
    return match;
  }

  function handleDiscoverAction(action) {
    const current = orderedProfiles[deckIndex];
    if (action === 'undo') {
      if (lastIndex === null) return notify('No previous profile to undo.');
      setDeckIndex(lastIndex);
      setLastIndex(null);
      return notify('Previous profile restored.');
    }
    if (!current) return notify('No profile is currently visible.');
    if (action === 'pass') {
      setLastIndex(deckIndex);
      setDeckIndex((value) => value + 1);
      return notify('Profile passed.');
    }
    if (action === 'like' || action === 'superLike') {
      setLastIndex(deckIndex);
      setDeckIndex((value) => value + 1);
      if (current.likedYou || action === 'superLike') {
        ensureMatch(current);
        return notify(`${action === 'superLike' ? 'Super liked and matched with' : 'Matched with'} ${current.name}.`);
      }
      return notify(`You liked ${current.name}.`);
    }
  }

  function handleMatch(profile) {
    const match = ensureMatch(profile);
    setActiveMatchId(match.id);
    setActiveScreen('matches');
    notify(`Matched with ${profile.name}.`);
  }

  function sendMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeMatch) return;
    setMatches((items) => items.map((match) => match.id === activeMatch.id ? { ...match, last: text, time: 'now', messages: [...match.messages, { id: match.messages.length + 1, type: 'sent', text }] } : match));
    setDraft('');
  }

  function rsvp(event) {
    setEvents((items) => items.map((item) => item.id === event.id ? { ...item, attendees: Math.min(item.limit, item.attendees + 1) } : item));
    notify(`RSVP added for ${event.title}.`);
  }

  function decideEvent(eventId, decision) {
    setEvents((items) => items.map((item) => {
      if (item.id !== eventId) return item;
      if (decision === 'approve') return { ...item, status: 'approved', badges: ['Approved'] };
      if (decision === 'reject') return { ...item, status: 'rejected', rejectionReason: 'Needs changes before publishing.' };
      return { ...item, status: 'escalated', badges: ['Escalated'] };
    }));
    notify(decision === 'approve' ? 'Event approved and published.' : decision === 'reject' ? 'Event rejected with a reason.' : 'Event escalated for senior review.');
  }

  function handleQueueAction(itemId, action) {
    setModerationItems((items) => items.map((item) => item.id === itemId ? {
      ...item,
      status: action === 'escalate' ? 'open' : 'closed',
      queue: action === 'escalate' ? 'escalations' : item.queue,
      notes: [...item.notes, `${staffRole} marked this item: ${action}.`]
    } : item));
    notify(action === 'escalate' ? 'Item escalated.' : `Moderation action recorded: ${action}.`);
  }

  function renderScreen() {
    switch (activeScreen) {
      case 'likes':
        return <LikesScreen profiles={profiles} onMatch={handleMatch} ninjaMode={settings.ninjaMode} onToggleNinja={() => setSettings((value) => ({ ...value, ninjaMode: !value.ninjaMode }))} onOpenPremium={() => setActiveScreen('premium')} />;
      case 'matches':
        return <MatchesScreen matches={matches} profiles={profiles} activeMatch={activeMatch} draft={draft} onOpenChat={(match) => setActiveMatchId(match.id)} onCloseChat={() => setActiveMatchId(null)} onDraft={setDraft} onSend={sendMessage} onQuickReply={setDraft} />;
      case 'events':
        return <EventsScreen events={events} category={eventCategory} onCategory={setEventCategory} onRsvp={rsvp} onOpenCreate={() => setSheet('createEvent')} onOpenDetail={(event) => { setSelectedEvent(event); setSheet('eventDetail'); }} />;
      case 'profile':
        return <ProfileScreen user={currentUser} onEdit={() => setSheet('editProfile')} onSetup={() => setSheet('setup')} onSafety={() => setActiveScreen('safety')} />;
      case 'settings':
        return <SettingsScreen settings={settings} onToggle={(key) => setSettings((value) => ({ ...value, [key]: !value[key] }))} onNavigate={setActiveScreen} />;
      case 'moderation':
        return <ModerationScreen staffRole={staffRole} onRoleChange={setStaffRole} events={events} moderationItems={moderationItems} onEventDecision={decideEvent} onQueueAction={handleQueueAction} />;
      case 'premium':
        return <PremiumScreen onActivate={() => notify('Infinity Plus activated for this prototype.')} />;
      case 'safety':
        return <SafetyScreen onToast={notify} />;
      case 'community':
        return <CommunityScreen />;
      default:
        return <DiscoverScreen profiles={profiles} deckIndex={deckIndex} feed={feed} onFeed={(value) => { setFeed(value); setDeckIndex(0); notify(`${value === 'top' ? 'Top Picks' : value} profiles loaded.`); }} onAction={handleDiscoverAction} onOpenSheet={setSheet} onOpenProfile={(profile) => { setSelectedProfile(profile); setSheet('fullProfile'); }} />;
    }
  }

  if (!signedIn) {
    return <WelcomeScreen onStart={() => setSheet('signup')} onLogin={() => setSheet('login')} onSetup={() => { setSignedIn(true); setSheet('setup'); }} onSignedIn={() => { setSignedIn(true); setSheet(null); notify('Signed in. Discovery is ready.'); }} sheet={sheet} setSheet={setSheet} />;
  }

  return (
    <>
      <AppShell activeScreen={activeScreen} screenMeta={meta[activeScreen] || meta.discover} onNavigate={setActiveScreen} onOpenSheet={setSheet}>{renderScreen()}</AppShell>
      <AppSheets sheet={sheet} setSheet={setSheet} note={note} setNote={setNote} notify={notify} onDiscoverAction={handleDiscoverAction} events={events} setEvents={setEvents} selectedProfile={selectedProfile} selectedEvent={selectedEvent} onRsvp={rsvp} />
      <Toast message={toast} />
    </>
  );
}

function WelcomeScreen({ onStart, onLogin, onSetup, onSignedIn, sheet, setSheet }) {
  return (
    <>
    <section className="auth-screen screen is-active" aria-label="Welcome">
      <div className="auth-art"><div className="photo-grid"><img alt="Portrait" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=480&q=80" /><img alt="Portrait" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80" /><img alt="Outdoor group" src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=480&q=80" /><img alt="Temple inspired architecture" src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=480&q=80" /></div></div>
      <div className="auth-content"><div className="brand-mark"><img src={appBrand.icon} alt="" /></div><p className="eyebrow">Faith-centered dating</p><h1>Meet people who share your standards.</h1><p className="auth-copy">Build a profile, review compatible singles, send notes, match, chat, and plan better first dates.</p><button className="primary-btn" onClick={onStart}><UserPlus /> Get Started</button><button className="ghost-btn" onClick={onLogin}><LogIn /> Log In</button><button className="ghost-btn" onClick={onSetup}><ClipboardList /> Preview setup flow</button></div>
    </section>
    <Sheet open={sheet === 'signup'} title="Create account" onClose={() => setSheet(null)}><AuthFields mode="signup" onSubmit={onSignedIn} /></Sheet>
    <Sheet open={sheet === 'login'} title="Log in" onClose={() => setSheet(null)}><AuthFields mode="login" onSubmit={onSignedIn} /></Sheet>
    </>
  );
}

function AuthFields({ mode, onSubmit }) {
  return (
    <form className="auth-form" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
      {mode === 'signup' ? <><label>Name</label><input placeholder="Emma Carter" required /></> : null}
      <label>Email</label>
      <input type="email" placeholder="you@example.com" required />
      <label>Password</label>
      <input type="password" placeholder="Password" required />
      <button className="primary-btn">{mode === 'signup' ? 'Create account' : 'Log in'}</button>
    </form>
  );
}

function AppSheets({ sheet, setSheet, note, setNote, notify, onDiscoverAction, events, setEvents, selectedProfile, selectedEvent, onRsvp }) {
  const close = () => setSheet(null);
  const randomIdea = dateIdeas[Math.floor(Math.random() * dateIdeas.length)];
  return (
    <>
      <Sheet open={sheet === 'filters'} title="Filters" onClose={close}><div className="filter-stack"><label>Distance <span>50 miles</span></label><input type="range" min="5" max="500" defaultValue="50" /><label>More filters</label><div className="check-grid">{['Active member', 'Mission served', 'Temple focused', 'College grad', 'Family goals', 'Nearby stake'].map((item) => <button className="choice" key={item}>{item}</button>)}</div><button className="primary-btn" onClick={() => { close(); notify('Filters applied.'); }}>Apply filters</button></div></Sheet>
      <Sheet open={sheet === 'note'} title="Send a note" onClose={close}><p className="sheet-copy">Notes help you stand out before you match.</p><textarea value={note} onChange={(event) => setNote(event.target.value)} rows="4" placeholder="I noticed your service trip photo. What was the best part?" /><button className="primary-btn" onClick={() => { if (!note.trim()) return notify('Write a short note first.'); setNote(''); close(); onDiscoverAction('like'); notify('Note sent with your like.'); }}>Send note</button></Sheet>
      <Sheet open={sheet === 'likes'} title="Interested in you" onClose={close}><p className="sheet-copy">Open the Likes tab to review and match with profiles showing interest.</p><button className="primary-btn" onClick={close}>Continue</button></Sheet>
      <Sheet open={sheet === 'boost'} title="Spotlight profile" onClose={close}><div className="boost-meter"><span /></div><p className="sheet-copy">Your profile will get extra visibility in nearby discovery for the next 24 hours in this prototype.</p><button className="primary-btn" onClick={() => { close(); notify('Profile spotlight is active.'); }}>Activate spotlight</button></Sheet>
      <Sheet open={sheet === 'setup'} title="Profile setup" onClose={close} tall><div className="setup-steps">{[['Photos', 'Add clear, recent photos.', Camera], ['Basics', 'Age, location, education, and work.', Check], ['Prompts', 'Show personality and dating intent.', MessageSquareText], ['Verification', 'Confirm profile authenticity.', ShieldCheck]].map(([title, copy, Icon], index) => <article className={`setup-step ${index < 2 ? 'is-complete' : index === 2 ? 'is-active' : ''}`} key={title}><span>{index + 1}</span><div><strong><Icon /> {title}</strong><p>{copy}</p></div></article>)}</div><button className="primary-btn" onClick={() => { close(); notify('Profile setup updated.'); }}>Finish setup</button></Sheet>
      <Sheet open={sheet === 'editProfile'} title="Edit profile" onClose={close}><label>Headline</label><input defaultValue={currentUser.headline} /><label>Dating intent</label><select defaultValue="Temple marriage"><option>Temple marriage</option><option>Intentional dating</option><option>Meeting new people</option></select><button className="primary-btn" onClick={() => { close(); notify('Profile changes saved.'); }}>Save changes</button></Sheet>
      <Sheet open={sheet === 'createEvent'} title="Suggest activity" onClose={close} tall><p className="sheet-copy">Starter activity ideas go to moderators first. Approved activities appear publicly in Events.</p><label>Name</label><input id="event-name" placeholder="Temple trip to Jordan River" /><label>Category</label><select id="event-category" defaultValue="temple"><option value="temple">Temple</option><option value="service">Service</option><option value="fhe">FHE</option><option value="outdoor">Outdoor</option><option value="social">Social</option></select><label>Description</label><textarea id="event-description" rows="3" placeholder="Describe the activity" /><button className="primary-btn" onClick={() => { const title = document.getElementById('event-name').value.trim(); if (!title) return notify('Activity name is required.'); setEvents([{ id: Date.now(), title, category: document.getElementById('event-category').value, date: 'New date TBD', location: 'Location TBD', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80', description: document.getElementById('event-description').value || randomIdea.copy, attendees: 1, limit: 20, status: 'pending', source: 'community', badges: ['Pending review'] }, ...events]); close(); notify('Activity sent to moderation.'); }}>Send for review</button></Sheet>
      <Sheet open={sheet === 'fullProfile' && Boolean(selectedProfile)} title="Full profile" onClose={close} tall>{selectedProfile ? <div className="detail-sheet"><img src={selectedProfile.photo} alt={selectedProfile.name} /><h3>{selectedProfile.name}, {selectedProfile.age}</h3><p>{selectedProfile.location} - {selectedProfile.distance}</p><p>{selectedProfile.prompt}</p><div className="tag-row">{selectedProfile.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="primary-btn" onClick={() => { close(); onDiscoverAction('like'); }}>Like profile</button></div> : null}</Sheet>
      <Sheet open={sheet === 'eventDetail' && Boolean(selectedEvent)} title="Event detail" onClose={close} tall>{selectedEvent ? <div className="detail-sheet"><img src={selectedEvent.image} alt={selectedEvent.title} /><h3>{selectedEvent.title}</h3><p>{selectedEvent.description}</p><div className="event-meta"><strong>{selectedEvent.date}</strong><span>{selectedEvent.location}</span><span>{selectedEvent.attendees}/{selectedEvent.limit} attending</span></div><button className="primary-btn" onClick={() => { onRsvp(selectedEvent); close(); }}>RSVP</button></div> : null}</Sheet>
    </>
  );
}

