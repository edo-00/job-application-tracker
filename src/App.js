import { useState, useMemo, useEffect } from 'react';
import './App.css';
import { loadJobs, createJob, updateJob, deleteJob } from './utils/storage';
import StatsBar from './components/StatsBar';
import SearchFilter from './components/SearchFilter';
import JobList from './components/JobList';
import KanbanBoard from './components/KanbanBoard';
import JobModal from './components/JobModal';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [view, setView] = useState('kanban');
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('jobtracker_theme') === 'dark'
  );

  useEffect(() => {
    loadJobs().then(setJobs).catch(console.error);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('jobtracker_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleSave = async (form) => {
    if (editingJob) {
      const updated = await updateJob(editingJob.id, { ...editingJob, ...form });
      setJobs((prev) => prev.map((j) => (j.id === editingJob.id ? updated : j)));
    } else {
      const newJob = { ...form, id: generateId(), createdAt: new Date().toISOString() };
      await createJob(newJob);
      setJobs((prev) => [newJob, ...prev]);
    }
    setModalOpen(false);
    setEditingJob(null);
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this job application?')) {
      await deleteJob(id);
      setJobs((prev) => prev.filter((j) => j.id !== id));
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    const job = jobs.find((j) => j.id === id);
    const updated = await updateJob(id, { ...job, status: newStatus });
    setJobs((prev) => prev.map((j) => (j.id === id ? updated : j)));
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
            <button
              className="theme-toggle-btn"
              onClick={() => setDarkMode(d => !d)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1" x2="12" y2="3"/>
                  <line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/>
                  <line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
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
