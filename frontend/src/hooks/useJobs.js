import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getJobs, getEmployerJobs, createJob, updateJob, deleteJob } from '../redux/features/jobSlice';
import { toast } from 'react-toastify';

export const useJobs = () => {
  const dispatch = useDispatch();
  const { jobs, job, isLoading, isError, isSuccess, message } = useSelector((state) => state.jobs);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const fetchJobs = useCallback((customFilters = {}) => {
    const allFilters = { ...filters, ...customFilters, page, limit: 10 };
    dispatch(getJobs(allFilters));
  }, [dispatch, filters, page]);

  const fetchEmployerJobs = useCallback(() => {
    dispatch(getEmployerJobs());
  }, [dispatch]);

  const postJob = async (jobData) => {
    try {
      await dispatch(createJob(jobData)).unwrap();
      toast.success('Job posted successfully!');
      return true;
    } catch (error) {
      toast.error(error || 'Failed to post job');
      return false;
    }
  };

  const editJob = async (jobId, jobData) => {
    try {
      await dispatch(updateJob({ jobId, jobData })).unwrap();
      toast.success('Job updated successfully!');
      return true;
    } catch (error) {
      toast.error(error || 'Failed to update job');
      return false;
    }
  };

  const removeJob = async (jobId) => {
    try {
      await dispatch(deleteJob(jobId)).unwrap();
      toast.success('Job deleted successfully!');
      return true;
    } catch (error) {
      toast.error(error || 'Failed to delete job');
      return false;
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const goToPage = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter jobs by different criteria
  const filterJobsByType = (type) => {
    return jobs.filter(job => job.type === type);
  };

  const filterJobsByLocation = (location) => {
    return jobs.filter(job => 
      job.location.toLowerCase().includes(location.toLowerCase())
    );
  };

  const filterJobsBySalary = (minSalary, maxSalary) => {
    return jobs.filter(job => {
      const salary = job.salary || {};
      return (!minSalary || salary.min >= minSalary) && 
             (!maxSalary || salary.max <= maxSalary);
    });
  };

  const searchJobs = (keyword) => {
    return jobs.filter(job => 
      job.title.toLowerCase().includes(keyword.toLowerCase()) ||
      job.description.toLowerCase().includes(keyword.toLowerCase()) ||
      job.company.toLowerCase().includes(keyword.toLowerCase()) ||
      job.skills?.some(skill => 
        skill.toLowerCase().includes(keyword.toLowerCase())
      )
    );
  };

  return {
    jobs,
    job,
    isLoading,
    isError,
    isSuccess,
    message,
    filters,
    page,
    setPage,
    fetchJobs,
    fetchEmployerJobs,
    postJob,
    editJob,
    removeJob,
    updateFilters,
    goToPage,
    filterJobsByType,
    filterJobsByLocation,
    filterJobsBySalary,
    searchJobs,
  };
};