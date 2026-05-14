export function EmptyState({ title, copy }) {
  return (
    <article className="empty-state">
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}

export function ListPanel({ icon: Icon, title, copy, action, onClick }) {
  return (
    <button className="list-panel" onClick={onClick}>
      {Icon ? <Icon /> : null}
      <div>
        <strong>{title}</strong>
        <p>{copy}</p>
      </div>
      {action ? <span>{action}</span> : null}
    </button>
  );
}
