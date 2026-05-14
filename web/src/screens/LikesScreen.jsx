import { EyeOff, Heart } from 'lucide-react';

export function LikesScreen({ profiles, onMatch, ninjaMode, onToggleNinja, onOpenPremium }) {
  const liked = profiles.filter((profile) => profile.likedYou);
  return (
    <>
      <div className="section-heading"><h3>Interested in you</h3><button className="text-btn" onClick={onOpenPremium}>Unlock all</button></div>
      <div className="likes-grid">
        {liked.map((profile) => (
          <button className="like-card" key={profile.id} onClick={() => onMatch(profile)}>
            <img src={profile.photo} alt={profile.name} />
            <div><strong>{profile.name}, {profile.age}</strong><span>{profile.compatibility}% compatible</span></div>
          </button>
        ))}
      </div>
      <div className="panel">
        <div className="panel-icon"><EyeOff /></div>
        <div><h4>Private Browse</h4><p>Stay hidden except from people you show interest in.</p></div>
        <label className="switch"><input type="checkbox" checked={ninjaMode} onChange={onToggleNinja} /><span /></label>
      </div>
      <div className="panel">
        <div className="panel-icon"><Heart /></div>
        <div><h4>First Messages</h4><p>Send a message before matching to stand out respectfully.</p></div>
      </div>
    </>
  );
}
