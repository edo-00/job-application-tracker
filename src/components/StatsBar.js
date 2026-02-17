const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function StatsBar({ jobs }) {
  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = jobs.filter((j) => j.status === s).length;
    return acc;
  }, {});

  return (
    <div className="stats-bar">
      <div className="stat-card stat-total">
        <span className="stat-count">{jobs.length}</span>
        <span className="stat-label">Total</span>
      </div>
      {STATUSES.map((s) => (
        <div key={s} className={`stat-card stat-${s.toLowerCase()}`}>
          <span className="stat-count">{counts[s]}</span>
          <span className="stat-label">{s}</span>
        </div>
      ))}
    </div>
  );
}
