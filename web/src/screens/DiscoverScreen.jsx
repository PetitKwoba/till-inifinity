import { ArrowUp, Heart, MessageSquarePlus, RotateCcw, SlidersHorizontal, Star, X, Zap } from 'lucide-react';
import { ProfileCard } from '../components/ProfileCard.jsx';
import { useState, useRef } from 'react';

export function DiscoverScreen({ profiles, deckIndex, feed, onFeed, onAction, onOpenSheet, onOpenProfile }) {
  const [dragState, setDragState] = useState({ x: 0, y: 0, isDragging: false });
  const deckRef = useRef(null);
  const startPos = useRef({ x: 0, y: 0 });

  const ordered = feed === 'top' ? [...profiles].sort((a, b) => b.compatibility - a.compatibility) : feed === 'new' ? [...profiles].reverse() : profiles;
  const visible = ordered.slice(deckIndex, deckIndex + 3);

  const handleMouseDown = (e) => {
    if (e.target.closest('.swipe-controls') || e.target.closest('.feature-row')) return;
    startPos.current = { x: e.clientX, y: e.clientY };
    setDragState(prev => ({ ...prev, isDragging: true }));
  };

  const handleMouseMove = (e) => {
    if (!dragState.isDragging || !deckRef.current) return;
    
    const deltaX = e.clientX - startPos.current.x;
    const deltaY = e.clientY - startPos.current.y;
    const rotation = (deltaX / 100) * 15;
    
    setDragState({ x: deltaX, y: deltaY, isDragging: true });
    
    if (deckRef.current.firstChild) {
      deckRef.current.firstChild.style.transform = `translateX(${deltaX}px) translateY(${deltaY}px) rotate(${rotation}deg)`;
      deckRef.current.firstChild.style.opacity = 1 - Math.abs(deltaX) / 500;
    }
  };

  const handleMouseUp = () => {
    setDragState(prev => ({ ...prev, isDragging: false }));
    
    if (!deckRef.current?.firstChild) return;
    
    const SWIPE_THRESHOLD = 100;
    
    if (dragState.x > SWIPE_THRESHOLD) {
      animateOut('right', () => onAction('like'));
    } else if (dragState.x < -SWIPE_THRESHOLD) {
      animateOut('left', () => onAction('pass'));
    } else {
      resetCard();
    }
  };

  const animateOut = (direction, callback) => {
    const card = deckRef.current?.firstChild;
    if (!card) return;
    
    const finalX = direction === 'right' ? 500 : -500;
    const rotation = direction === 'right' ? 20 : -20;
    
    card.style.transition = 'all 0.3s ease-out';
    card.style.transform = `translateX(${finalX}px) rotate(${rotation}deg)`;
    card.style.opacity = '0';
    
    setTimeout(() => {
      callback();
      resetCard();
    }, 300);
  };

  const resetCard = () => {
    const card = deckRef.current?.firstChild;
    if (card) {
      card.style.transition = 'all 0.2s ease';
      card.style.transform = 'translateX(0) translateY(0) rotate(0deg)';
      card.style.opacity = '1';
    }
    setDragState({ x: 0, y: 0, isDragging: false });
  };

  const handleQuickAction = (action) => {
    if (!deckRef.current?.firstChild) return;
    
    if (action === 'like') {
      animateOut('right', () => onAction('like'));
    } else if (action === 'pass') {
      animateOut('left', () => onAction('pass'));
    } else {
      onAction(action);
    }
  };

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
      <div 
        className="deck"
        ref={deckRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: dragState.isDragging ? 'grabbing' : 'grab' }}
      >
        {visible.length ? visible.map((profile, index) => <ProfileCard key={profile.id} profile={profile} className={`stack-${index}`} onOpen={index === 0 ? () => onOpenProfile(profile) : undefined} />) : <article className="profile-card empty-card"><div className="card-body"><h3>No more profiles nearby</h3><p>Try Top Picks, expand filters, or use Second Look.</p></div></article>}
      </div>
      <div className="swipe-controls">
        <button className="round-btn danger" onClick={() => handleQuickAction('pass')} aria-label="Pass"><X /></button>
        <button className="round-btn neutral" onClick={() => handleQuickAction('undo')} aria-label="Undo"><RotateCcw /></button>
        <button className="round-btn note" onClick={() => onOpenSheet('note')} aria-label="Send note"><MessageSquarePlus /></button>
        <button className="round-btn super" onClick={() => handleQuickAction('superLike')} aria-label="Super like"><Star /></button>
        <button className="round-btn success" onClick={() => handleQuickAction('like')} aria-label="Like"><ArrowUp /></button>
      </div>
      <section className="feature-row">
        <button className="feature-pill" onClick={() => onOpenSheet('likes')}><Heart /> Interested in you</button>
        <button className="feature-pill" onClick={() => onOpenSheet('boost')}><Zap /> Spotlight profile</button>
      </section>
    </>
  );
}
