import JobCard from './JobCard';

export default function JobList({ jobs, onEdit, onDelete }) {
  if (jobs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">&#128196;</div>
        <p>No jobs found.</p>
        <p className="empty-sub">Add your first application or adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
