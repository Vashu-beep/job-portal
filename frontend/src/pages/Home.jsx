import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getJobs } from '../redux/features/jobSlice';
import JobCard from '../components/JobCard';

const Home = () => {
  const dispatch = useDispatch();
  const { jobs, isLoading } = useSelector((state) => state.jobs);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getJobs({ limit: 6 }));
  }, [dispatch]);

  const featuredJobs = [
    {
      _id: '1',
      title: 'Senior React Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experienceLevel: 'Senior',
      salary: { min: 120000, max: 180000 },
      description: 'Looking for an experienced React developer...',
      skills: ['React', 'JavaScript', 'TypeScript', 'Redux'],
      createdAt: new Date(),
    },
    {
      _id: '2',
      title: 'Frontend Engineer',
      company: 'DesignHub',
      location: 'Remote',
      type: 'Remote',
      experienceLevel: 'Mid',
      salary: { min: 90000, max: 130000 },
      description: 'Join our design-focused frontend team...',
      skills: ['React', 'CSS', 'UI/UX', 'Figma'],
      createdAt: new Date(Date.now() - 86400000), // 1 day ago
    },
    {
      _id: '3',
      title: 'Full Stack Developer',
      company: 'StartupX',
      location: 'New York, NY',
      type: 'Full-time',
      experienceLevel: 'Mid',
      salary: { min: 110000, max: 150000 },
      description: 'Work on exciting new products...',
      skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
      createdAt: new Date(Date.now() - 172800000), // 2 days ago
    },
  ];

  const categories = [
    { name: 'IT & Software', count: 235, icon: '💻', color: 'bg-blue-100 text-blue-800' },
    { name: 'Marketing', count: 189, icon: '📈', color: 'bg-green-100 text-green-800' },
    { name: 'Finance', count: 167, icon: '💰', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Healthcare', count: 143, icon: '🏥', color: 'bg-red-100 text-red-800' },
    { name: 'Design', count: 98, icon: '🎨', color: 'bg-purple-100 text-purple-800' },
    { name: 'Engineering', count: 210, icon: '⚙️', color: 'bg-indigo-100 text-indigo-800' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Find Your <span className="text-yellow-300">Dream Job</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Connect with top employers and discover opportunities that match your skills and aspirations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user ? (
                <>
                  <Link
                    to="/register"
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/jobs"
                    className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300"
                  >
                    Browse Jobs
                  </Link>
                </>
              ) : user.role === 'jobseeker' ? (
                <Link
                  to="/jobs"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Browse Jobs
                </Link>
              ) : (
                <Link
                  to="/post-job"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Post a Job
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Find Your Perfect Job</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="City, state, or remote"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300">
                Search Jobs
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Popular:</span>
            {['React Developer', 'Remote', 'Full-time', 'Senior', 'Python', 'Marketing'].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
          <div className="text-3xl font-bold text-blue-600 mb-2">1,000+</div>
          <div className="text-gray-600">Active Jobs</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
          <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
          <div className="text-gray-600">Companies</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
          <div className="text-3xl font-bold text-purple-600 mb-2">5,000+</div>
          <div className="text-gray-600">Job Seekers</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
          <div className="text-3xl font-bold text-yellow-600 mb-2">98%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Jobs</h2>
            <p className="text-gray-600">Hand-picked opportunities just for you</p>
          </div>
          <Link
            to="/jobs"
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
          >
            View All Jobs
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading featured jobs...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <div key={job._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                      <p className="text-gray-600">{job.company}</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                      {job.type}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-gray-500 mb-4">
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.slice(0, 3).map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        +{job.skills.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-lg font-bold text-green-600">
                        ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">/year</span>
                    </div>
                    <Link
                      to={`/jobs/${job._id}`}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Job Categories */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-gray-500">{category.count} jobs</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold mb-2">Create Profile</h3>
            <p className="text-gray-600">Sign up and build your professional profile</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold mb-2">Find Jobs</h3>
            <p className="text-gray-600">Browse thousands of job opportunities</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold mb-2">Get Hired</h3>
            <p className="text-gray-600">Apply and land your dream job</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Success Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                AS
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">Amit Sharma</h4>
                <p className="text-gray-500 text-sm">Senior Developer at Google</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "Found my dream job within 2 weeks of signing up. The platform made job searching so much easier!"
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">
                PK
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">Priya Kumar</h4>
                <p className="text-gray-500 text-sm">Product Manager at Amazon</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "As an employer, I found the perfect candidates quickly. The filtering system is excellent!"
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-xl">
                RS
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">Rohan Singh</h4>
                <p className="text-gray-500 text-sm">Data Scientist at Microsoft</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "The job recommendations were spot-on. I got multiple interview calls within days!"
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Transform Your Career?
        </h2>
        <p className="text-xl mb-6 max-w-2xl mx-auto">
          Join thousands of professionals who found their dream jobs through our platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={user ? '/profile' : '/register'}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            {user ? 'Complete Your Profile' : 'Start Free Today'}
          </Link>
          <Link
            to="/jobs"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300"
          >
            Explore Jobs
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;