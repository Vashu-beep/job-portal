import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from '../utils/formatDate';

const JobCard = ({ job }) => {
  const getJobTypeColor = (type) => {
    const colors = {
      'Full-time': 'bg-blue-100 text-blue-800',
      'Part-time': 'bg-green-100 text-green-800',
      'Contract': 'bg-yellow-100 text-yellow-800',
      'Internship': 'bg-purple-100 text-purple-800',
      'Remote': 'bg-gray-100 text-gray-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getExperienceColor = (level) => {
    const colors = {
      'Entry': 'bg-green-100 text-green-800',
      'Mid': 'bg-blue-100 text-blue-800',
      'Senior': 'bg-purple-100 text-purple-800',
      'Executive': 'bg-red-100 text-red-800',
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <Link to={`/jobs/${job._id}`}>
              <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600">
                {job.title}
              </h3>
            </Link>
            {job.salary?.min > 0 && job.salary?.max > 0 && (
              <span className="text-lg font-semibold text-green-600">
                ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
              </span>
            )}
          </div>
          
          <p className="text-gray-600 mb-3">{job.company}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getJobTypeColor(job.type)}`}>
              {job.type}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getExperienceColor(job.experienceLevel)}`}>
              {job.experienceLevel}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
              {job.location}
            </span>
          </div>
          
          <p className="text-gray-700 line-clamp-2 mb-4">
            {job.description.substring(0, 200)}...
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {formatDistanceToNow(new Date(job.createdAt))}
              </span>
              {job.applicationDeadline && (
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Apply by: {new Date(job.applicationDeadline).toLocaleDateString()}
                </span>
              )}
            </div>
            
            <Link
              to={`/jobs/${job._id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-300"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;