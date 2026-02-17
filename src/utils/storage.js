const API = 'http://localhost:3001/api';

export const loadJobs = async () => {
  const res = await fetch(`${API}/jobs`);
  if (!res.ok) throw new Error('Failed to load jobs');
  return res.json();
};

export const createJob = async (job) => {
  const res = await fetch(`${API}/jobs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(job),
  });
  if (!res.ok) throw new Error('Failed to create job');
  return res.json();
};

export const updateJob = async (id, data) => {
  const res = await fetch(`${API}/jobs/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update job');
  return res.json();
};

export const deleteJob = async (id) => {
  const res = await fetch(`${API}/jobs/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete job');
};
