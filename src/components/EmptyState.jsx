export default function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className="nb-card empty">
      <span className="empty-icon"><Icon size={34} aria-hidden="true" /></span>
      <h3 style={{ fontSize: '1.4rem' }}>{title}</h3>
      {description && <p className="muted" style={{ maxWidth: '40ch' }}>{description}</p>}
      {children}
    </div>
  );
}
