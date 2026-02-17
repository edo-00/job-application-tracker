import { useState } from 'react';
import JobCard from './JobCard';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function KanbanBoard({ jobs, onEdit, onDelete, onStatusChange }) {
  const [dragOverStatus, setDragOverStatus] = useState(null);

  const handleDragOver = (e, status) => {
    e.preventDefault();
    setDragOverStatus(status);
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const jobId = e.dataTransfer.getData('jobId');
    if (jobId) onStatusChange(jobId, status);
    setDragOverStatus(null);
  };

  const handleDragLeave = (e) => {
    // Only clear if leaving the column entirely (not entering a child)
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDragOverStatus(null);
    }
  };

  return (
    <div className="kanban-board">
      {STATUSES.map((status) => {
        const columnJobs = jobs.filter((j) => j.status === status);
        const isOver = dragOverStatus === status;
        return (
          <div
            key={status}
            className={`kanban-column kanban-column-${status.toLowerCase()}${isOver ? ' kanban-column-drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, status)}
            onDrop={(e) => handleDrop(e, status)}
            onDragLeave={handleDragLeave}
          >
            <div className="kanban-column-header">
              <span className="kanban-column-title">{status}</span>
              <span className="kanban-column-count">{columnJobs.length}</span>
            </div>
            <div className="kanban-column-body">
              {columnJobs.length === 0 && (
                <div className={`kanban-empty${isOver ? ' kanban-empty-over' : ''}`}>
                  {isOver ? 'Drop here' : 'No applications'}
                </div>
              )}
              {columnJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onStatusChange={onStatusChange}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
