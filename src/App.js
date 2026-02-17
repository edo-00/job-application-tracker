import { useState, useMemo } from 'react';
import './App.css';
import { loadJobs, saveJobs } from './utils/storage';
import StatsBar from './components/StatsBar';
import SearchFilter from './components/SearchFilter';
import JobList from './components/JobList';
import KanbanBoard from './components/KanbanBoard';
import JobModal from './components/JobModal';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function App() {
  const [jobs, setJobs] = useState(() => loadJobs());
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [view, setView] = useState('kanban');

  const persist = (updated) => {
    setJobs(updated);
    saveJobs(updated);
  };

  const handleSave = (form) => {
    if (editingJob) {
      persist(jobs.map((j) => (j.id === editingJob.id ? { ...editingJob, ...form } : j)));
    } else {
      const newJob = { ...form, id: generateId(), createdAt: new Date().toISOString() };
      persist([newJob, ...jobs]);
    }
    setModalOpen(false);
    setEditingJob(null);
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this job application?')) {
      persist(jobs.filter((j) => j.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    persist(jobs.map((j) => (j.id === id ? { ...j, status: newStatus } : j)));
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditingJob(null);
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return jobs.filter((j) => {
      const matchesSearch =
        !q ||
        j.company.toLowerCase().includes(q) ||
        j.role.toLowerCase().includes(q);
      const matchesStatus = view === 'kanban' || filterStatus === 'All' || j.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, filterStatus, view]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1 className="app-title">Job Tracker</h1>
            <p className="app-subtitle">Track your job applications</p>
          </div>
          <div className="header-actions">
            <div className="view-toggle">
              <button
                className={`view-toggle-btn${view === 'list' ? ' active' : ''}`}
                onClick={() => setView('list')}
                title="List view"
              >
                &#9776; List
              </button>
              <button
                className={`view-toggle-btn${view === 'kanban' ? ' active' : ''}`}
                onClick={() => setView('kanban')}
                title="Kanban view"
              >
                &#9638; Kanban
              </button>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => { setEditingJob(null); setModalOpen(true); }}
            >
              + Add Job
            </button>
          </div>
        </div>
      </header>

      <main className={`app-main${view === 'kanban' ? ' app-main-kanban' : ''}`}>
        <StatsBar jobs={jobs} />
        <SearchFilter
          search={search}
          filterStatus={filterStatus}
          onSearchChange={setSearch}
          onFilterChange={setFilterStatus}
          hideStatusFilter={view === 'kanban'}
        />
        {view === 'list' && (
          <>
            <div className="results-count">
              {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
              {(search || filterStatus !== 'All') && ' (filtered)'}
            </div>
            <JobList jobs={filtered} onEdit={handleEdit} onDelete={handleDelete} />
          </>
        )}
        {view === 'kanban' && (
          <KanbanBoard
            jobs={filtered}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}
      </main>

      {modalOpen && (
        <JobModal job={editingJob} onSave={handleSave} onClose={handleClose} />
      )}
    </div>
  );
}
