export default function StatCard({ label, value, unit, icon: Icon, tone }) {
  return (
    <div className={`nb-card stat bg-${tone}`}>
      <span className="stat-label"><Icon size={20} aria-hidden="true" />{label}</span>
      <span className="stat-value">{value}<small style={{ fontSize: '1rem', marginLeft: '.4rem', letterSpacing: 0 }}>{unit}</small></span>
    </div>
  );
}
