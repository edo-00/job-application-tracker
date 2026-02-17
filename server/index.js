const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// GET all jobs
app.get('/api/jobs', (req, res) => {
  const jobs = db.prepare('SELECT * FROM jobs ORDER BY createdAt DESC').all();
  res.json(jobs);
});

// POST create job
app.post('/api/jobs', (req, res) => {
  const { id, company, role, status, url, notes, createdAt } = req.body;
  db.prepare(
    'INSERT INTO jobs (id, company, role, status, url, notes, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, company, role, status, url || null, notes || null, createdAt);
  res.status(201).json(req.body);
});

// PUT update job
app.put('/api/jobs/:id', (req, res) => {
  const { company, role, status, url, notes } = req.body;
  const result = db.prepare(
    'UPDATE jobs SET company = ?, role = ?, status = ?, url = ?, notes = ? WHERE id = ?'
  ).run(company, role, status, url || null, notes || null, req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Not found' });
  res.json({ id: req.params.id, ...req.body });
});

// DELETE job
app.delete('/api/jobs/:id', (req, res) => {
  db.prepare('DELETE FROM jobs WHERE id = ?').run(req.params.id);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Job Tracker API running on http://localhost:${PORT}`);
});
