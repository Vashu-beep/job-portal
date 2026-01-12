import api from './api';

// Get all jobs
const getJobs = async (filters = {}, token = null) => {
  const config = token ? {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  } : {};

  const params = new URLSearchParams(filters);
  const response = await api.get(`/jobs?${params.toString()}`, config);
  return response.data;
};

// Get single job
const getJobById = async (jobId, token = null) => {
  const config = token ? {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  } : {};

  const response = await api.get(`/jobs/${jobId}`, config);
  return response.data;
};

// Create job
// Create job
const createJob = async (jobData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await api.post('/jobs', jobData, config);
  return response.data;
};

// Update job
const updateJob = async (jobId, jobData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await api.put(`/jobs/${jobId}`, jobData, config);
  return response.data;
};

// Delete job
const deleteJob = async (jobId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await api.delete(`/jobs/${jobId}`, config);
  return response.data;
};

// Apply for job
const applyForJob = async (jobId, applicationData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await api.post(`/jobs/${jobId}/apply`, applicationData, config);
  return response.data;
};

// Get employer jobs
const getEmployerJobs = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await api.get('/jobs/employer/my-jobs', config);
  return response.data;
};

// Get job applications
const getJobApplications = async (jobId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await api.get(`/jobs/${jobId}/applications`, config);
  return response.data;
};

const jobService = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob, // यहाँ export करें
  applyForJob,
  getEmployerJobs,
  getJobApplications,
};

export default jobService;