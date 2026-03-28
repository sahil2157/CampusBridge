import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';
import ApplicationForm from './ApplicationForm';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    location: '',
    skills: ''
  });

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          queryParams.append(key, filters[key]);
        }
      });

      const response = await api.get(`/jobs?${queryParams}`);
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleApplicationSuccess = () => {
    setShowApplicationForm(false);
    setSelectedJob(null);
    fetchJobs(); // Refresh jobs to update application counts
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid py-4">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-lg border-0">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h1 className="card-title mb-1 fw-bold text-primary">
                    <i className="bi bi-briefcase me-2"></i>
                    Available Opportunities
                  </h1>
                  <p className="text-muted mb-0">Find your perfect match from our alumni network</p>
                </div>
                <div className="badge bg-primary fs-6 px-3 py-2">
                  {jobs.length} Available
                </div>
              </div>
              
              {/* Filters Row */}
              <div className="row g-3">
                <div className="col-md-3">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-search"></i>
                    </span>
                    <input
                      type="text"
                      name="search"
                      placeholder="Search jobs..."
                      value={filters.search}
                      onChange={handleFilterChange}
                      className="form-control border-start-0 ps-0"
                    />
                  </div>
                </div>
                
                <div className="col-md-3">
                  <select
                    name="type"
                    value={filters.type}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Job Types</option>
                    <option value="Internship">Internship</option>
                    <option value="Freelance">Freelance</option>
                    {/* <option value="Part-time">Part-time</option> */}
                  </select>
                </div>
                
                <div className="col-md-3">
                  <select
                    name="location"
                    value={filters.location}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Locations</option>
                    <option value="Remote">Remote</option>
                    <option value="On-site">On-site</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                
                <div className="col-md-3">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-tags"></i>
                    </span>
                    <input
                      type="text"
                      name="skills"
                      placeholder="Skills (comma separated)"
                      value={filters.skills}
                      onChange={handleFilterChange}
                      className="form-control border-start-0 ps-0"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs List */}
      <div className="row">
        <div className="col-12">
          {jobs.length > 0 ? (
            <div className="row g-4">
              {jobs.map((job) => (
                <div key={job._id} className="col-12">
                  <div className="card shadow-sm border-0 h-100 job-card">
                    <div className="card-body p-4">
                      <div className="row align-items-start">
                        <div className="col-lg-9 col-md-8">
                          {/* Job Header */}
                          <div className="d-flex align-items-center mb-3">
                            <h4 className="card-title mb-0 me-3 fw-bold text-dark">
                              {job.title}
                            </h4>
                            <span className={`badge rounded-pill px-3 py-2 ${
                              job.type === 'Internship' ? 'bg-primary' :
                              job.type === 'Freelance' ? 'bg-success' :
                              'bg-info'
                            }`}>
                              <i className={`bi ${
                                job.type === 'Internship' ? 'bi-mortarboard' :
                                job.type === 'Freelance' ? 'bi-laptop' :
                                'bi-clock'
                              } me-1`}></i>
                              {job.type}
                            </span>
                          </div>
                          
                          {/* Company Info */}
                          <div className="d-flex align-items-center text-muted mb-3">
                            <i className="bi bi-building me-2"></i>
                            <span className="fw-medium">{job.postedBy?.name}</span>
                            {job.postedBy?.company && (
                              <>
                                <span className="mx-2">•</span>
                                <span className="text-primary fw-medium">{job.postedBy.company}</span>
                              </>
                            )}
                            <span className="mx-2">•</span>
                            <i className="bi bi-calendar3 me-1"></i>
                            <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                          </div>
                          
                          {/* Job Description */}
                          <p className="card-text text-muted mb-4 lh-base">
                            {job.description}
                          </p>
                          
                          {/* Job Details Grid */}
                          <div className="row g-3 mb-4">
                            <div className="col-sm-6 col-lg-3">
                              <div className="d-flex align-items-center">
                                <div className="bg-success bg-opacity-10 rounded p-2 me-2">
                                  <i className="bi bi-currency-rupee text-success"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Stipend</small>
                                  <span className="fw-bold text-success">₹{job.stipend.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-sm-6 col-lg-3">
                              <div className="d-flex align-items-center">
                                <div className="bg-info bg-opacity-10 rounded p-2 me-2">
                                  <i className="bi bi-hourglass-split text-info"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Duration</small>
                                  <span className="fw-medium">{job.duration}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-sm-6 col-lg-3">
                              <div className="d-flex align-items-center">
                                <div className="bg-warning bg-opacity-10 rounded p-2 me-2">
                                  <i className="bi bi-geo-alt text-warning"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Location</small>
                                  <span className="fw-medium">{job.location}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-sm-6 col-lg-3">
                              <div className="d-flex align-items-center">
                                <div className="bg-secondary bg-opacity-10 rounded p-2 me-2">
                                  <i className="bi bi-people text-secondary"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Applications</small>
                                  <span className="fw-medium">{job.applicationsCount}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Skills Required */}
                          <div className="mb-3">
                            <h6 className="fw-bold mb-2">
                              <i className="bi bi-tools me-1"></i>
                              Skills Required:
                            </h6>
                            <div className="d-flex flex-wrap gap-2">
                              {job.skillsRequired.map((skill, index) => (
                                <span
                                  key={index}
                                  className="badge bg-light text-dark border px-3 py-2"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Deadline */}
                          <div className="alert alert-light border-start border-5 border-warning d-flex align-items-center mb-0">
                            <i className="bi bi-clock-history me-2 text-warning"></i>
                            <div>
                              <small className="text-muted">Application Deadline:</small>
                              <div className="fw-bold text-dark">
                                {new Date(job.deadline).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Apply Button Column */}
                        <div className="col-lg-3 col-md-4">
                          <div className="d-flex flex-column align-items-end h-100">
                            <button
                              onClick={() => handleApply(job)}
                              className={`btn ${
                                new Date(job.deadline) < new Date() 
                                  ? 'btn-outline-secondary' 
                                  : 'btn-primary'
                              } btn-lg px-4 py-2 fw-bold`}
                              disabled={new Date(job.deadline) < new Date()}
                            >
                              {new Date(job.deadline) < new Date() ? (
                                <>
                                  <i className="bi bi-x-circle me-2"></i>
                                  Expired
                                </>
                              ) : (
                                <>
                                  <i className="bi bi-send me-2"></i>
                                  Apply Now
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body text-center py-5">
                  <div className="mb-4">
                    <i className="bi bi-briefcase display-1 text-muted"></i>
                  </div>
                  <h3 className="card-title text-muted mb-3">No Opportunities Found</h3>
                  <p className="card-text text-muted">
                    Try adjusting your search filters or check back later for new opportunities.
                  </p>
                  <button 
                    onClick={() => setFilters({search: '', type: '', location: '', skills: ''})}
                    className="btn btn-outline-primary"
                  >
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationForm && selectedJob && (
        <ApplicationForm
          job={selectedJob}
          onClose={() => setShowApplicationForm(false)}
          onSuccess={handleApplicationSuccess}
        />
      )}
      
      {/* Custom CSS for additional styling */}
      <style jsx>{`
        .job-card {
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }
        
        .job-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1) !important;
          border-left-color: #0d6efd;
        }
        
        .input-group-text {
          background-color: #f8f9fa;
          border-color: #dee2e6;
        }
        
        .form-control:focus, .form-select:focus {
          border-color: #86b7fe;
          outline: 0;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
        }
        
        .badge {
          font-weight: 500;
        }
        
        .alert {
          margin-bottom: 0;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default JobList;