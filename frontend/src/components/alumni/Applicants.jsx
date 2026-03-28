import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const Applicants = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    fetchApplications();
    fetchJobDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]); // Dependency array should include jobId

  const fetchApplications = async () => {
    try {
      const response = await api.get(`/applications/job/${jobId}`);
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobDetails = async () => {
    try {
      const response = await api.get(`/jobs/${jobId}`);
      setJob(response.data);
    } catch (error) {
      console.error('Error fetching job details:', error);
    }
  };

  const handleStatusUpdate = async (applicationId, status, feedbackText = '') => {
    try {
      await api.put(`/applications/${applicationId}/status`, {
        status,
        feedback: feedbackText
      });
      fetchApplications();
    } catch (error) {
      console.error('Error updating application status:', error);
      alert('Failed to update status. Please try again.');
    }
  };

  const handleRating = async () => {
    if (!selectedApplication) return;
    try {
      await api.post(`/applications/${selectedApplication._id}/rate`, {
        rating,
        feedback
      });
      setShowFeedbackModal(false);
      setFeedback('');
      setRating(5);
      fetchApplications();
    } catch (error) {
      console.error('Error rating application:', error);
      alert('Failed to submit rating. Please try again.');
    }
  };

  const handleStartChat = async (applicantId) => {
    try {
      // Create or get existing chat with this user
      await api.post('/chat', {
        participantId: applicantId
      });
      // Navigate to chat page
      navigate('/dashboard/chat');
    } catch (error) {
      console.error('Error starting chat:', error);
      alert('Failed to start chat. Please try again.');
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-warning text-dark';
      case 'Accepted':
        return 'bg-success';
      case 'Rejected':
        return 'bg-danger';
      case 'In Progress':
        return 'bg-primary';
      default:
        return 'bg-info';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return 'bi-clock-history';
      case 'Accepted':
        return 'bi-check-circle';
      case 'Rejected':
        return 'bi-x-circle';
      case 'In Progress':
        return 'bi-arrow-repeat';
      default:
        return 'bi-info-circle';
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
                    <i className="bi bi-people-fill me-3"></i>
                    {job?.title} - Applicants
                  </h1>
                  <p className="lead text-muted mb-0">
                    <i className="bi bi-file-earmark-person me-2"></i>
                    {applications.length} applications •
                    <i className="bi bi-calendar3 ms-2 me-1"></i>
                    Posted {job && new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <Link
                    to="/dashboard/my-jobs"
                    className="btn btn-outline-primary btn-lg"
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to My Jobs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applications List */}
      <div className="row">
        <div className="col-12">
          {applications.length > 0 ? (
            <div className="row g-4">
              {applications.map((application, index) => (
                <div key={application._id} className="col-12">
                  <div className="card border-0 shadow-sm applicant-card" 
                       style={{animationDelay: `${index * 100}ms`}}>
                    <div className="card-body p-4">
                      {/* Applicant Header */}
                      <div className="row align-items-start mb-4">
                        <div className="col-auto">
                          <div className="position-relative">
                            {application.applicant.profilePicture ? (
                              <img
                                src={`/${application.applicant.profilePicture}`}
                                alt="Profile"
                                className="rounded-circle border border-3 border-light shadow"
                                width="64"
                                height="64"
                                style={{objectFit: 'cover'}}
                              />
                            ) : (
                              <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center shadow"
                                   style={{width: '64px', height: '64px'}}>
                                <i className="bi bi-person-fill text-white fs-4"></i>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="col">
                          <div className="d-flex flex-wrap align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center mb-2 mb-md-0">
                              <h4 className="fw-bold text-dark me-3 mb-0">
                                {application.applicant.name}
                              </h4>
                              <span className={`badge rounded-pill px-3 py-2 ${getStatusBadgeClass(application.status)}`}>
                                <i className={`bi ${getStatusIcon(application.status)} me-1`}></i>
                                {application.status}
                              </span>
                            </div>
                          </div>
                          
                          <div className="mb-3">
                            <p className="text-muted mb-2">
                              <i className="bi bi-envelope me-2"></i>
                              {application.applicant.email}
                            </p>
                            
                            {application.applicant.averageRating > 0 && (
                              <div className="d-flex align-items-center mb-2">
                                <i className="bi bi-star-fill text-warning me-1"></i>
                                <span className="fw-medium text-dark">
                                  {application.applicant.averageRating.toFixed(1)} average rating
                                </span>
                              </div>
                            )}

                            <p className="small text-muted">
                              <i className="bi bi-calendar3 me-1"></i>
                              Applied on {new Date(application.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Applicant Details */}
                      <div className="row g-4">
                        {/* Skills Section */}
                        {application.applicant.skills && application.applicant.skills.length > 0 && (
                          <div className="col-12">
                            <h6 className="fw-bold text-dark mb-3">
                              <i className="bi bi-tools me-2"></i>
                              Skills
                            </h6>
                            <div className="d-flex flex-wrap gap-2">
                              {application.applicant.skills.map((skill, skillIndex) => (
                                <span
                                  key={skillIndex}
                                  className="badge bg-primary bg-opacity-10 text-primary border px-3 py-2"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Bio Section */}
                        {application.applicant.bio && (
                          <div className="col-12">
                            <h6 className="fw-bold text-dark mb-3">
                              <i className="bi bi-person-lines-fill me-2"></i>
                              Bio
                            </h6>
                            <div className="bg-light p-3 rounded border-start border-4 border-info">
                              <p className="mb-0 text-muted">{application.applicant.bio}</p>
                            </div>
                          </div>
                        )}

                        {/* Cover Letter Section */}
                        <div className="col-12">
                          <h6 className="fw-bold text-dark mb-3">
                            <i className="bi bi-file-text me-2"></i>
                            Cover Letter
                          </h6>
                          <div className="bg-light p-4 rounded border-start border-4 border-primary">
                            <p className="mb-0 lh-base">{application.coverLetter}</p>
                          </div>
                        </div>

                        {/* Links Section */}
                        <div className="col-12">
                          <div className="row g-3">
                            {application.portfolio && (
                              <div className="col-md-6">
                                <div className="d-flex align-items-center">
                                  <i className="bi bi-link-45deg text-primary me-2 fs-5"></i>
                                  <div>
                                    <h6 className="mb-1 fw-semibold">Portfolio</h6>
                                    <a // CORRECTED: Added opening anchor tag
                                      href={application.portfolio}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn btn-outline-primary btn-sm"
                                    >
                                      <i className="bi bi-external-link me-1"></i>
                                      View Portfolio
                                    </a>
                                  </div>
                                </div>
                              </div>
                            )}

                            {application.applicant.resume && (
                              <div className="col-md-6">
                                <div className="d-flex align-items-center">
                                  <i className="bi bi-file-earmark-pdf text-danger me-2 fs-5"></i>
                                  <div>
                                    <h6 className="mb-1 fw-semibold">Resume</h6>
                                    <a // CORRECTED: Added opening anchor tag
                                      href={`/${application.applicant.resume}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn btn-outline-danger btn-sm"
                                    >
                                      <i className="bi bi-download me-1"></i>
                                      View Resume
                                    </a>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Feedback Section */}
                        {application.feedback && (
                          <div className="col-12">
                            <h6 className="fw-bold text-dark mb-3">
                              <i className="bi bi-chat-left-quote me-2"></i>
                              Feedback
                            </h6>
                            <div className="alert alert-warning border-0">
                              <i className="bi bi-info-circle me-2"></i>
                              {application.feedback}
                            </div>
                          </div>
                        )}

                        {/* Rating Section */}
                        {application.rating && (
                          <div className="col-12">
                            <h6 className="fw-bold text-dark mb-3">
                              <i className="bi bi-star me-2"></i>
                              Project Rating
                            </h6>
                            <div className="d-flex align-items-center">
                              <div className="me-3">
                                {[...Array(5)].map((_, i) => (
                                  <i 
                                    key={i} 
                                    className={`bi ${i < application.rating ? 'bi-star-fill' : 'bi-star'} text-warning fs-5 me-1`}
                                  ></i>
                                ))}
                              </div>
                              <span className="badge bg-warning text-dark fs-6">
                                {application.rating}/5
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="border-top pt-4 mt-4">
                        <div className="d-flex flex-wrap gap-3 justify-content-end">
                          {application.status === 'Pending' && (
                            <>
                              <button
                                onClick={() => handleStatusUpdate(application._id, 'Rejected')}
                                className="btn btn-outline-danger"
                              >
                                <i className="bi bi-x-circle me-2"></i>
                                Reject
                              </button>
                              <button
                                onClick={() => handleStatusUpdate(application._id, 'Accepted')}
                                className="btn btn-success"
                              >
                                <i className="bi bi-check-circle me-2"></i>
                                Accept
                              </button>
                            </>
                          )}

                          {application.status === 'Accepted' && (
                            <button
                              onClick={() => handleStatusUpdate(application._id, 'In Progress')}
                              className="btn btn-primary"
                            >
                              <i className="bi bi-play-circle me-2"></i>
                              Start Project
                            </button>
                          )}

                          {application.status === 'In Progress' && (
                            <button
                              onClick={() => {
                                setSelectedApplication(application);
                                setShowFeedbackModal(true);
                              }}
                              className="btn btn-info"
                            >
                              <i className="bi bi-check-circle me-2"></i>
                              Complete & Rate
                            </button>
                          )}

                          <button 
                            onClick={() => handleStartChat(application.applicant._id)}
                            className="btn btn-outline-primary"
                          >
                            <i className="bi bi-chat-dots me-2"></i>
                            Start Chat
                          </button>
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
                    <i className="bi bi-file-earmark-person display-1 text-muted"></i>
                  </div>
                  <h3 className="card-title text-muted mb-3">No Applications Yet</h3>
                  <p className="card-text text-muted">
                    When students apply for this job, they'll appear here with all their details.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rating Modal */}
      {showFeedbackModal && selectedApplication && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-star me-2"></i>
                  Complete Project & Rate Student
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => {
                      setShowFeedbackModal(false);
                      setFeedback('');
                      setRating(5);
                    }}
                ></button>
              </div>
              
              <div className="modal-body p-4">
                <div className="text-center mb-4">
                  <div className="bg-light rounded p-4">
                    <h4 className="fw-bold text-dark mb-2">{selectedApplication.applicant.name}</h4>
                    <p className="text-muted mb-0">{job?.title}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <i className="bi bi-star me-1"></i>
                    Rating (1-5 stars)
                  </label>
                  <div className="d-flex justify-content-center gap-2 py-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`btn btn-link p-0 border-0 ${star <= rating ? 'text-warning' : 'text-muted'}`}
                        style={{fontSize: '2rem', transition: 'color 0.2s'}}
                      >
                        <i className={`bi ${star <= rating ? 'bi-star-fill' : 'bi-star'}`}></i>
                      </button>
                    ))}
                  </div>
                  <div className="text-center">
                    <span className="badge bg-warning text-dark fs-6">
                      {rating} star{rating !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="feedback-textarea" className="form-label fw-semibold">
                    <i className="bi bi-chat-left-text me-1"></i>
                    Feedback
                  </label>
                  <textarea
                    id="feedback-textarea"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={4}
                    className="form-control"
                    placeholder="Share your experience working with this student (optional)..."
                  />
                </div>
              </div>

              <div className="modal-footer border-0 bg-light">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                      setShowFeedbackModal(false);
                      setFeedback('');
                      setRating(5);
                    }}
                >
                  <i className="bi bi-x-circle me-1"></i>
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleRating}
                  className="btn btn-primary"
                >
                  <i className="bi bi-check-circle me-1"></i>
                  Complete Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for animations and effects */}
      <style>{`
        .bg-gradient {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .applicant-card {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.6s ease forwards;
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }

        .applicant-card:hover {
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

export default Applicants;