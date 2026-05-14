import { X } from 'lucide-react';

export function Sheet({ open, title, children, onClose, tall = false }) {
  if (!open) return null;
  return (
    <div className="modal-layer">
      <button className="modal-backdrop" aria-label="Close sheet" onClick={onClose} />
      <section className={`sheet ${tall ? 'tall' : ''}`} aria-label={title}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label={`Close ${title}`}><X /></button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function Toast({ message }) {
  return <div className={`toast ${message ? 'is-visible' : ''}`} role="status" aria-live="polite">{message}</div>;
}
