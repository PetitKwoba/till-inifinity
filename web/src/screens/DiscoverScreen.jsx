import { ArrowUp, Heart, MessageSquarePlus, RotateCcw, SlidersHorizontal, Star, X, Zap } from 'lucide-react';
import { ProfileCard } from '../components/ProfileCard.jsx';

export function DiscoverScreen({ profiles, deckIndex, feed, onFeed, onAction, onOpenSheet, onOpenProfile }) {
  const ordered = feed === 'top' ? [...profiles].sort((a, b) => b.compatibility - a.compatibility) : feed === 'new' ? [...profiles].reverse() : profiles;
  const visible = ordered.slice(deckIndex, deckIndex + 3);
  return (
    <>
      <div className="home-toolbar">
        <div className="segmented" role="tablist" aria-label="Discovery mode">
          {['nearby', 'top', 'new'].map((item) => <button key={item} className={`segment ${feed === item ? 'is-active' : ''}`} onClick={() => onFeed(item)}>{item === 'top' ? 'Top Picks' : item[0].toUpperCase() + item.slice(1)}</button>)}
        </div>
        <button className="small-btn" onClick={() => onOpenSheet('filters')}><SlidersHorizontal /> Filters</button>
      </div>
      <div className="insight-strip">
        <article><strong>16</strong><span>new profiles</span></article>
        <article><strong>{profiles.filter((p) => p.likedYou).length}</strong><span>liked you</span></article>
        <article><strong>3</strong><span>date ideas</span></article>
      </div>
      <div className="deck">
        {visible.length ? visible.map((profile, index) => <ProfileCard key={profile.id} profile={profile} className={`stack-${index}`} onOpen={index === 0 ? () => onOpenProfile(profile) : undefined} />) : <article className="profile-card empty-card"><div className="card-body"><h3>No more profiles nearby</h3><p>Try Top Picks, expand filters, or use Second Look.</p></div></article>}
      </div>
      <div className="swipe-controls">
        <button className="round-btn danger" onClick={() => onAction('pass')} aria-label="Pass"><X /></button>
        <button className="round-btn neutral" onClick={() => onAction('undo')} aria-label="Undo"><RotateCcw /></button>
        <button className="round-btn note" onClick={() => onOpenSheet('note')} aria-label="Send note"><MessageSquarePlus /></button>
        <button className="round-btn super" onClick={() => onAction('superLike')} aria-label="Super like"><Star /></button>
        <button className="round-btn success" onClick={() => onAction('like')} aria-label="Like"><ArrowUp /></button>
      </div>
      <section className="feature-row">
        <button className="feature-pill" onClick={() => onOpenSheet('likes')}><Heart /> Interested in you</button>
        <button className="feature-pill" onClick={() => onOpenSheet('boost')}><Zap /> Spotlight profile</button>
      </section>
    </>
  );
}
