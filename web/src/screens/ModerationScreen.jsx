import { AlertTriangle, CheckCircle2, EyeOff, Flag, ShieldAlert, UserX } from 'lucide-react';

const roles = ['Admin', 'Senior Moderator', 'Moderator', 'Event Moderator', 'Support Agent'];
const queues = [
  ['events', 'Pending Events'],
  ['reports', 'User Reports'],
  ['profiles', 'Profile Review'],
  ['photos', 'Photo Review'],
  ['escalations', 'Escalations']
];

function canReviewQueue(role, queue) {
  if (role === 'Admin' || role === 'Senior Moderator') return true;
  if (role === 'Event Moderator') return queue === 'events' || queue === 'escalations';
  if (role === 'Support Agent') return queue === 'reports';
  return true;
}

export function ModerationScreen({ staffRole, onRoleChange, events, moderationItems, onEventDecision, onQueueAction }) {
  const pendingEvents = events.filter((event) => event.status === 'pending' || event.status === 'escalated');
  const counts = {
    events: pendingEvents.length,
    reports: moderationItems.filter((item) => item.queue === 'reports' && item.status === 'open').length,
    profiles: moderationItems.filter((item) => item.queue === 'profiles' && item.status === 'open').length,
    photos: moderationItems.filter((item) => item.queue === 'photos' && item.status === 'open').length,
    escalations: moderationItems.filter((item) => item.queue === 'escalations' && item.status === 'open').length + events.filter((event) => event.status === 'escalated').length
  };
  const visibleQueues = queues.filter(([queue]) => canReviewQueue(staffRole, queue));
  const activeQueue = visibleQueues[0]?.[0] || 'events';

  return (
    <div className="moderation-screen screen-list">
      <section className="moderation-hero">
        <p className="eyebrow">Staff workspace</p>
        <h3>Moderation Queue</h3>
        <p>Review events, reports, profiles, photos, and escalations without exposing pricing controls.</p>
        <label>Current role<select value={staffRole} onChange={(event) => onRoleChange(event.target.value)}>{roles.map((role) => <option key={role}>{role}</option>)}</select></label>
      </section>

      <div className="moderation-tabs">
        {visibleQueues.map(([queue, label]) => <a key={queue} href={`#${queue}`}>{label}<span>{counts[queue]}</span></a>)}
      </div>

      {visibleQueues.map(([queue, label]) => (
        <section id={queue} className="moderation-section" key={queue}>
          <div className="section-heading"><h3>{label}</h3><span>{queue === activeQueue ? 'Open' : 'Review'}</span></div>
          {queue === 'events' ? <PendingEvents events={pendingEvents} onEventDecision={onEventDecision} /> : <QueueItems queue={queue} items={moderationItems.filter((item) => item.queue === queue)} onQueueAction={onQueueAction} />}
        </section>
      ))}
    </div>
  );
}

function PendingEvents({ events, onEventDecision }) {
  if (!events.length) return <article className="moderation-card"><CheckCircle2 /><div><strong>No pending events</strong><p>Approved events are already visible in Activities.</p></div></article>;
  return events.map((event) => (
    <article className="moderation-card" key={event.id}>
      <Flag />
      <div>
        <strong>{event.title}</strong>
        <p>{event.description}</p>
        <div className="risk-row"><span>{event.category}</span><span>{event.limit} seat cap</span><span>{event.status}</span></div>
        <div className="moderation-actions">
          <button onClick={() => onEventDecision(event.id, 'approve')}><CheckCircle2 /> Approve</button>
          <button onClick={() => onEventDecision(event.id, 'reject')}><EyeOff /> Reject</button>
          <button onClick={() => onEventDecision(event.id, 'escalate')}><ShieldAlert /> Escalate</button>
        </div>
      </div>
    </article>
  ));
}

function QueueItems({ queue, items, onQueueAction }) {
  const openItems = items.filter((item) => item.status === 'open');
  if (!openItems.length) return <article className="moderation-card"><CheckCircle2 /><div><strong>No open items</strong><p>This queue is clear.</p></div></article>;
  return openItems.map((item) => (
    <article className="moderation-card" key={item.id}>
      <AlertTriangle />
      <div>
        <strong>{item.title}</strong>
        <p>{item.subject}</p>
        <p>{item.reason}</p>
        <div className="risk-row"><span>{item.risk} risk</span><span>{item.history}</span></div>
        <div className="note-stack">{item.notes.map((note) => <em key={note}>{note}</em>)}</div>
        <div className="moderation-actions">
          <button onClick={() => onQueueAction(item.id, 'approve')}><CheckCircle2 /> Approve</button>
          <button onClick={() => onQueueAction(item.id, 'warn')}><AlertTriangle /> Warn</button>
          <button onClick={() => onQueueAction(item.id, 'hide')}><EyeOff /> Hide</button>
          <button onClick={() => onQueueAction(item.id, 'suspend')}><UserX /> Suspend</button>
          {queue !== 'escalations' ? <button onClick={() => onQueueAction(item.id, 'escalate')}><ShieldAlert /> Escalate</button> : null}
        </div>
      </div>
    </article>
  ));
}
