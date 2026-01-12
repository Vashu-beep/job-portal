import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom'; // Link remove किया क्योंकि use नहीं हो रहा
import { useSelector } from 'react-redux';
import jobService from '../services/jobService';
// formatDistanceToNow remove किया क्योंकि use नहीं हो रहा
import { toast } from 'react-toastify';

const Applications = () => {
  const { jobId } = useParams();
  const { user } = useSelector((state) => state.auth);
  
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const fetchApplications = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = user?.token;
      const [applicationsData, jobData] = await Promise.all([
        jobService.getJobApplications(jobId, token),
        jobService.getJobById(jobId, token)
      ]);
      setApplications(applicationsData);
      setJob(jobData);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setIsLoading(false);
    }
  }, [jobId, user?.token]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  // ये functions use करें या remove करें
  const updateApplicationStatus = async (applicationId, status) => {
    try {
      toast.info('Status update feature would be implemented here');
      setApplications(prev => prev.map(app => 
        app._id === applicationId ? { ...app, status } : app
      ));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      reviewed: 'bg-blue-100 text-blue-800',
      rejected: 'bg-red-100 text-red-800',
      accepted: 'bg-green-100 text-green-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: 'Pending',
      reviewed: 'Reviewed',
      rejected: 'Rejected',
      accepted: 'Accepted',
    };
    return texts[status] || 'Unknown';
  };

  // अगर आपको formatDistanceToNow की जरूरत नहीं है, तो उसे remove करें
  // या फिर उसे use करें

  return (
    <div className="max-w-7xl mx-auto">
      <p>Applications Page - Under Construction</p>
      {/* Add your actual JSX here when you need these variables */}
    </div>
  );
};

export default Applications;