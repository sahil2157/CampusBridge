import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({});

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const response = await api.get('/jobs/my');
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (jobId, newStatus) => {
    try {
      await api.put(`/jobs/${jobId}`, { status: newStatus });
      fetchMyJobs();
    } catch (error) {
      console.error('Error updating job status:', error);
    }
  };

  const handleEdit = (job) => {
    setSelectedJob(job);
    setEditFormData({
      title: job.title,
      description: job.description,
      skillsRequired: job.skillsRequired.join(', '),
      stipend: job.stipend,
      duration: job.duration,
      location: job.location,
      type: job.type,
      deadline: new Date(job.deadline).toISOString().split('T')[0]
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...editFormData,
        skillsRequired: editFormData.skillsRequired.split(',').map(skill => skill.trim()),
        stipend: parseFloat(editFormData.stipend)
      };

      await api.put(`/jobs/${selectedJob._id}`, submitData);
      setShowEditModal(false);
      fetchMyJobs();
    } catch (error) {
      console.error('Error updating job:', error);
    }
  };

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await api.delete(`/jobs/${jobId}`);
        fetchMyJobs();
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid py-4">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-lg bg-gradient">
            <div className="card-body p-4 p-lg-5">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                <div className="mb-3 mb-md-0">
                  <h1 className="display-6 fw-bold text-primary mb-2">
                    <i className="bi bi-briefcase-fill me-3"></i>
                    My Job Postings
                  </h1>
                  <p className="lead text-muted mb-0">
                    Manage your job postings and view applications from talented students
                  </p>
                </div>
                <div>
                  <Link
                    to="/dashboard/post-job"
                    className="btn btn-primary btn-lg px-4"
                  >
                    <i className="bi bi-plus-circle me-2"></i>
                    Post New Job
                  </Link>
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
              {jobs.map((job, index) => (
                <div key={job._id} className="col-12">
                  <div className="card border-0 shadow-sm job-card" 
                       style={{animationDelay: `${index * 100}ms`}}>
                    <div className="card-body p-4">
                      {/* Job Header */}
                      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start mb-4">
                        <div className="flex-grow-1 mb-3 mb-lg-0">
                          <div className="d-flex flex-wrap align-items-center mb-3">
                            <h4 className="card-title fw-bold text-dark me-3 mb-2 mb-sm-0">
                              {job.title}
                            </h4>
                            <span className={`badge rounded-pill px-3 py-2 ${
                              job.status === 'Active' ? 'bg-success' :
                              job.status === 'Closed' ? 'bg-danger' :
                              'bg-info'
                            }`}>
                              <i className={`bi ${
                                job.status === 'Active' ? 'bi-play-circle' :
                                job.status === 'Closed' ? 'bi-x-circle' :
                                'bi-check-circle'
                              } me-1`}></i>
                              {job.status}
                            </span>
                          </div>
                          
                          <p className="card-text text-muted mb-4 lh-base">
                            {job.description}
                          </p>
                          
                          {/* Job Info Grid */}
                          <div className="row g-3 mb-4">
                            <div className="col-sm-6 col-lg-3">
                              <div className="d-flex align-items-center">
                                <div className="bg-primary bg-opacity-10 rounded p-2 me-2">
                                  <i className="bi bi-tag text-primary"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Type</small>
                                  <span className="fw-medium">{job.type}</span>
                                </div>
                              </div>
                            </div>
                            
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
                                  <i className="bi bi-people text-info"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Applications</small>
                                  <span className="fw-bold text-info">{job.applicationsCount}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-sm-6 col-lg-3">
                              <div className="d-flex align-items-center">
                                <div className="bg-warning bg-opacity-10 rounded p-2 me-2">
                                  <i className="bi bi-calendar-event text-warning"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Deadline</small>
                                  <span className="fw-medium">
                                    {new Date(job.deadline).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Skills Section */}
                          <div className="mb-3">
                            <h6 className="fw-bold text-dark mb-2">
                              <i className="bi bi-tools me-1"></i>
                              Skills Required:
                            </h6>
                            <div className="d-flex flex-wrap gap-2">
                              {job.skillsRequired.map((skill, skillIndex) => (
                                <span
                                  key={skillIndex}
                                  className="badge bg-light text-dark border px-3 py-2"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="border-top pt-4">
                        <div className="row g-3 align-items-center">
                          <div className="col-md-6">
                            <div className="d-flex flex-wrap gap-2">
                              <button
                                onClick={() => handleEdit(job)}
                                className="btn btn-outline-primary btn-sm"
                              >
                                <i className="bi bi-pencil-square me-1"></i>
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(job._id)}
                                className="btn btn-outline-danger btn-sm"
                              >
                                <i className="bi bi-trash me-1"></i>
                                Delete
                              </button>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                              {job.status === 'Active' && (
                                <button
                                  onClick={() => handleStatusChange(job._id, 'Closed')}
                                  className="btn btn-warning btn-sm"
                                >
                                  <i className="bi bi-x-circle me-1"></i>
                                  Close Job
                                </button>
                              )}
                              {job.status === 'Closed' && (
                                <button
                                  onClick={() => handleStatusChange(job._id, 'Active')}
                                  className="btn btn-success btn-sm"
                                >
                                  <i className="bi bi-play-circle me-1"></i>
                                  Reopen
                                </button>
                              )}
                              <Link
                                to={`/dashboard/applicants/${job._id}`}
                                className="btn btn-primary"
                              >
                                <i className="bi bi-eye me-1"></i>
                                View Applicants ({job.applicationsCount})
                              </Link>
                            </div>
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
                  <h3 className="card-title text-muted mb-3">No Jobs Posted Yet</h3>
                  <p className="card-text text-muted mb-4">
                    Start by posting your first job opportunity to connect with talented students.
                  </p>
                  <Link
                    to="/dashboard/post-job"
                    className="btn btn-primary btn-lg px-4"
                  >
                    <i className="bi bi-plus-circle me-2"></i>
                    Post Your First Job
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content border-0 shadow">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-pencil-square me-2"></i>
                  Edit Job Posting
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>
              
              <form onSubmit={handleEditSubmit}>
                <div className="modal-body p-4">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-briefcase me-1"></i>
                        Job Title
                      </label>
                      <input
                        type="text"
                        value={editFormData.title}
                        onChange={(e) => setEditFormData({...editFormData, title: e.target.value})}
                        className="form-control"
                        required
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-tag me-1"></i>
                        Job Type
                      </label>
                      <select
                        value={editFormData.type}
                        onChange={(e) => setEditFormData({...editFormData, type: e.target.value})}
                        className="form-select"
                      >
                        <option value="Internship">Internship</option>
                        <option value="Freelance">Freelance</option>
                        <option value="Part-time">Part-time</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-file-text me-1"></i>
                        Job Description
                      </label>
                      <textarea
                        value={editFormData.description}
                        onChange={(e) => setEditFormData({...editFormData, description: e.target.value})}
                        rows={4}
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-currency-rupee me-1"></i>
                        Stipend (₹)
                      </label>
                      <input
                        type="number"
                        value={editFormData.stipend}
                        onChange={(e) => setEditFormData({...editFormData, stipend: e.target.value})}
                        className="form-control"
                        required
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-hourglass-split me-1"></i>
                        Duration
                      </label>
                      <input
                        type="text"
                        value={editFormData.duration}
                        onChange={(e) => setEditFormData({...editFormData, duration: e.target.value})}
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-tools me-1"></i>
                        Skills Required (comma separated)
                      </label>
                      <input
                        type="text"
                        value={editFormData.skillsRequired}
                        onChange={(e) => setEditFormData({...editFormData, skillsRequired: e.target.value})}
                        className="form-control"
                        placeholder="React, Node.js, JavaScript, HTML, CSS"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-0 bg-light">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowEditModal(false)}
                  >
                    <i className="bi bi-x-circle me-1"></i>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    <i className="bi bi-check-circle me-1"></i>
                    Update Job
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for animations and effects */}
      <style jsx>{`
        .bg-gradient {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .job-card {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.6s ease forwards;
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }

        .job-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
          border-left-color: #0d6efd;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal {
          backdrop-filter: blur(3px);
        }

        .display-6 {
          font-size: 2.25rem;
        }
      `}</style>
    </div>
  );
};

export default MyJobs;