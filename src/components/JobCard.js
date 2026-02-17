const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function JobCard({ job, onEdit, onDelete, onStatusChange }) {
  const formatted = job.dateApplied
    ? new Date(job.dateApplied + 'T00:00:00').toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

  const handleStatusClick = () => {
    if (!onStatusChange) return;
    const idx = STATUSES.indexOf(job.status);
    const next = STATUSES[(idx + 1) % STATUSES.length];
    onStatusChange(job.id, next);
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('jobId', job.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="job-card"
      draggable={!!onStatusChange}
      onDragStart={onStatusChange ? handleDragStart : undefined}
    >
      <div className="job-card-header">
        <div>
          <h3 className="job-role">{job.role}</h3>
          <p className="job-company">{job.company}</p>
        </div>
        <span
          className={`status-badge status-${job.status.toLowerCase()}${onStatusChange ? ' status-badge-clickable' : ''}`}
          onClick={handleStatusClick}
          title={onStatusChange ? `Move to: ${STATUSES[(STATUSES.indexOf(job.status) + 1) % STATUSES.length]}` : undefined}
        >
          {job.status}
        </span>
      </div>

      <div className="job-card-meta">
        <span className="meta-item">Applied {formatted}</span>
        {job.url && (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="meta-link"
          >
            Job Posting &#8599;
          </a>
        )}
      </div>

      {job.notes && (
        <p className="job-notes">{job.notes}</p>
      )}

      <div className="job-card-actions">
        <button className="btn btn-sm btn-ghost" onClick={() => onEdit(job)}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(job.id)}>Delete</button>
      </div>
    </div>
  );
}
