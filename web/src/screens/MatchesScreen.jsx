import { ChevronLeft, Send } from 'lucide-react';

export function MatchesScreen({ matches, profiles, activeMatch, draft, onOpenChat, onCloseChat, onDraft, onSend, onQuickReply }) {
  const getProfile = (id) => profiles.find((profile) => profile.id === id);
  if (activeMatch) {
    const profile = getProfile(activeMatch.profileId);
    return (
      <div className="chat-panel inline-chat">
        <div className="chat-header">
          <button className="icon-btn" onClick={onCloseChat} aria-label="Back to conversations"><ChevronLeft /></button>
          <img src={profile.photo} alt={profile.name} />
          <div><strong>{profile.name}</strong><span>{profile.online}</span></div>
        </div>
        <div className="chat-messages">
          {activeMatch.messages.map((message) => <div key={message.id} className={`message ${message.type}`}>{message.text}</div>)}
        </div>
        <div className="quick-replies">
          {['What is your favorite Sunday tradition?', 'Want to choose a date idea together?', 'What are you looking forward to this week?'].map((text) => <button key={text} onClick={() => onQuickReply(text)}>{text.split('?')[0]}</button>)}
        </div>
        <form className="message-composer" onSubmit={onSend}>
          <input value={draft} onChange={(event) => onDraft(event.target.value)} placeholder="Write a message" />
          <button className="icon-btn filled" aria-label="Send message"><Send /></button>
        </form>
      </div>
    );
  }
  return (
    <>
      <div className="match-strip">
        {matches.map((match) => {
          const profile = getProfile(match.profileId);
          return <button className="match-bubble" key={match.id} onClick={() => onOpenChat(match)}><img src={profile.photo} alt={profile.name} /><span>{profile.name}</span></button>;
        })}
      </div>
      <div className="conversation-list">
        {matches.map((match) => {
          const profile = getProfile(match.profileId);
          return <button className="conversation" key={match.id} onClick={() => onOpenChat(match)}><img src={profile.photo} alt={profile.name} /><div><strong>{profile.name}</strong><p>{match.last}</p></div><time>{match.time}</time>{match.unread ? <span className="unread">{match.unread}</span> : null}</button>;
        })}
      </div>
    </>
  );
}
