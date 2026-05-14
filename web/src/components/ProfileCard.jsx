import { BadgeCheck } from 'lucide-react';

export function ProfileCard({ profile, className = '', onOpen }) {
  return (
    <article
      className={`profile-card ${className}`}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (onOpen && (event.key === 'Enter' || event.key === ' ')) onOpen();
      }}
      style={{ userSelect: 'none' }}
    >
      <img 
        src={profile.photo} 
        alt={`${profile.name}'s profile`}
        style={{ pointerEvents: 'none' }}
      />
      <div className="card-body">
        <div className="card-topline">
          <div>
            <h3>{profile.name}, {profile.age}</h3>
            <p>{profile.location} - {profile.distance}</p>
          </div>
          <span className="compatibility"><BadgeCheck />{profile.compatibility}%</span>
        </div>
        <p className="prompt-answer">{profile.prompt}</p>
        <div className="tag-row">{profile.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {onOpen ? <button className="profile-card-link" type="button">View full profile</button> : null}
      </div>
    </article>
  );
}

export function TagRow({ items }) {
  return <div className="tag-row">{items.map((item) => <span key={item}>{item}</span>)}</div>;
}
