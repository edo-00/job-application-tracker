const KEY = 'jobtracker_jobs';

export const loadJobs = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
};

export const saveJobs = (jobs) => {
  localStorage.setItem(KEY, JSON.stringify(jobs));
};
