const categories = ['all', 'temple', 'service', 'fhe', 'outdoor', 'social'];

export function EventsScreen({ events, category, onCategory, onRsvp, onOpenCreate, onOpenDetail }) {
  const publicEvents = events.filter((event) => !event.status || event.status === 'approved');
  const filtered = category === 'all' ? publicEvents : publicEvents.filter((event) => event.category === category);
  return (
    <>
      <div className="section-heading"><h3>Upcoming activities</h3><button className="small-btn" onClick={onOpenCreate}>Create</button></div>
      <div className="category-strip">{categories.map((item) => <button key={item} className={category === item ? 'is-active' : ''} onClick={() => onCategory(item)}>{item.toUpperCase()}</button>)}</div>
      <div className="event-list">
        {filtered.map((event) => <article className="event-card" key={event.id}><img src={event.image} alt={event.title} /><div><span>{event.category}</span><h3>{event.title}</h3><p>{event.description}</p>{event.badges?.length ? <div className="badge-row">{event.badges.map((badge) => <strong key={badge}>{badge}</strong>)}</div> : null}<div className="event-meta"><strong>{event.date}</strong><span>{event.location}</span><span>{event.attendees}/{event.limit} attending</span></div><div className="event-actions"><button className="ghost-btn compact" onClick={() => onOpenDetail(event)}>Details</button><button className="primary-btn compact" onClick={() => onRsvp(event)}>RSVP</button></div></div></article>)}
      </div>
    </>
  );
}
