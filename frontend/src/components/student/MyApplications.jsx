import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/my');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-warning text-dark';
      case 'Accepted':
        return 'bg-success';
      case 'Rejected':
        return 'bg-danger';
      case 'In Progress':
        return 'bg-primary';
      case 'Completed':
        return 'bg-info';
      default:
        return 'bg-secondary';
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
      case 'Completed':
        return 'bi-trophy';
      default:
        return 'bi-circle';
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid py-4">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-lg border-0 bg-gradient">
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h1 className="card-title mb-2 fw-bold text-primary d-flex align-items-center">
                    <i className="bi bi-file-earmark-text me-3 fs-2"></i>
                    My Applications
                  </h1>
                  <p className="card-text text-muted mb-0 fs-5">
                    Track the status of your Internship or freelancing applications and stay updated on your progress
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <div className="d-flex flex-column align-items-md-end">
                    <div className="badge bg-primary fs-6 px-3 py-2 mb-2">
                      {applications.length} Total Applications
                    </div>
                    <div className="text-muted small">
                      Last updated: {new Date().toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applications List */}
      {applications.length > 0 ? (
        <div className="row g-4">
          {applications.map((application, index) => (
            <div key={application._id} className="col-12">
              <div className="card shadow-sm border-0 h-100 application-card" 
                   style={{animationDelay: `${index * 100}ms`}}>
                <div className="card-body p-4">
                  {/* Application Header */}
                  <div className="row align-items-start mb-4">
                    <div className="col-lg-8">
                      <div className="d-flex align-items-center mb-3">
                        <h4 className="card-title mb-0 fw-bold text-dark me-3">
                          {application.job?.title}
                        </h4>
                        <span className={`badge rounded-pill px-3 py-2 ${getStatusColor(application.status)}`}>
                          <i className={`bi ${getStatusIcon(application.status)} me-1`}></i>
                          {application.status}
                        </span>
                      </div>
                      
                      <div className="text-muted mb-2">
                        <i className="bi bi-building me-2"></i>
                        <span className="fw-medium">{application.job?.postedBy?.name}</span>
                        {application.job?.postedBy?.company && (
                          <>
                            <span className="mx-2">•</span>
                            <span className="text-primary fw-medium">{application.job?.postedBy?.company}</span>
                          </>
                        )}
                      </div>
                      
                      <div className="text-muted small">
                        <i className="bi bi-calendar3 me-1"></i>
                        Applied on {new Date(application.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                      <div className="d-flex flex-lg-column align-items-lg-end gap-2">
                        <button
                          onClick={() => setSelectedApp(application)}
                          className="btn btn-outline-primary btn-sm"
                        >
                          <i className="bi bi-eye me-1"></i>
                          View Details
                        </button>
                        {application.status === 'Accepted' && (
                          <button className="btn btn-success btn-sm">
                            <i className="bi bi-chat-dots me-1"></i>
                            Start Chat
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Job Details Grid */}
                  <div className="row g-3 mb-4">
                    <div className="col-sm-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary bg-opacity-10 rounded p-2 me-2">
                          <i className="bi bi-tag text-primary"></i>
                        </div>
                        <div>
                          <small className="text-muted d-block">Type</small>
                          <span className="fw-medium">{application.job?.type}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-sm-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-success bg-opacity-10 rounded p-2 me-2">
                          <i className="bi bi-currency-rupee text-success"></i>
                        </div>
                        <div>
                          <small className="text-muted d-block">Stipend</small>
                          <span className="fw-bold text-success">₹{application.job?.stipend?.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-sm-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-info bg-opacity-10 rounded p-2 me-2">
                          <i className="bi bi-hourglass-split text-info"></i>
                        </div>
                        <div>
                          <small className="text-muted d-block">Duration</small>
                          <span className="fw-medium">{application.job?.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cover Letter Preview */}
                  <div className="mb-3">
                    <h6 className="fw-bold mb-2">
                      <i className="bi bi-file-text me-1"></i>
                      Cover Letter Preview:
                    </h6>
                    <div className="bg-light p-3 rounded border-start border-4 border-primary">
                      <p className="mb-0 text-muted small lh-base">
                        {application.coverLetter.length > 150 
                          ? `${application.coverLetter.substring(0, 150)}...`
                          : application.coverLetter
                        }
                      </p>
                    </div>
                  </div>

                  {/* Portfolio Link */}
                  {application.portfolio && (
                    <div className="mb-3">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-link-45deg text-primary me-2"></i>
                        <span className="fw-medium me-2">Portfolio:</span>
                        <a 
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
                  )}

                  {/* Feedback Section */}
                  {application.feedback && (
                    <div className="mb-3">
                      <h6 className="fw-bold mb-2">
                        <i className="bi bi-chat-left-quote me-1"></i>
                        Employer Feedback:
                      </h6>
                      <div className="alert alert-warning border-0 bg-warning bg-opacity-10">
                        <p className="mb-0 small">{application.feedback}</p>
                      </div>
                    </div>
                  )}

                  {/* Rating Section */}
                  {application.rating && (
                    <div className="mb-3">
                      <h6 className="fw-bold mb-2">
                        <i className="bi bi-star me-1"></i>
                        Project Rating:
                      </h6>
                      <div className="d-flex align-items-center">
                        <div className="me-2">
                          {[...Array(5)].map((_, i) => (
                            <i 
                              key={i} 
                              className={`bi ${i < application.rating ? 'bi-star-fill' : 'bi-star'} text-warning me-1`}
                            ></i>
                          ))}
                        </div>
                        <span className="badge bg-warning text-dark">
                          {application.rating}/5
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="mb-4">
                  <i className="bi bi-file-earmark-text display-1 text-muted"></i>
                </div>
                <h3 className="card-title text-muted mb-3">No Applications Yet</h3>
                <p className="card-text text-muted mb-4">
                  Start your journey by applying for jobs that match your skills and interests.
                </p>
                <button className="btn btn-primary btn-lg px-4">
                  <i className="bi bi-search me-2"></i>
                  Browse Opportunities
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-0 bg-primary text-white">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Application Details
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedApp(null)}
                ></button>
              </div>
              
              <div className="modal-body p-4">
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h4 className="fw-bold text-dark mb-2">{selectedApp.job?.title}</h4>
                      <p className="text-muted mb-0">{selectedApp.job?.description}</p>
                    </div>
                    <span className={`badge rounded-pill px-3 py-2 ${getStatusColor(selectedApp.status)}`}>
                      <i className={`bi ${getStatusIcon(selectedApp.status)} me-1`}></i>
                      {selectedApp.status}
                    </span>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="card bg-light border-0">
                      <div className="card-body p-3">
                        <h6 className="card-title mb-2">
                          <i className="bi bi-info-circle me-1"></i>
                          Application Status
                        </h6>
                        <span className={`badge ${getStatusColor(selectedApp.status)} fs-6`}>
                          <i className={`bi ${getStatusIcon(selectedApp.status)} me-1`}></i>
                          {selectedApp.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="card bg-light border-0">
                      <div className="card-body p-3">
                        <h6 className="card-title mb-2">
                          <i className="bi bi-calendar3 me-1"></i>
                          Applied Date
                        </h6>
                        <span className="text-muted">
                          {new Date(selectedApp.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold mb-3">
                    <i className="bi bi-file-text me-2"></i>
                    Your Cover Letter
                  </h6>
                  <div className="bg-light p-3 rounded border-start border-4 border-primary">
                    <p className="mb-0 lh-base">{selectedApp.coverLetter}</p>
                  </div>
                </div>

                {selectedApp.portfolio && (
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">
                      <i className="bi bi-link-45deg me-2"></i>
                      Portfolio
                    </h6>
                    <a 
                      href={selectedApp.portfolio} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary"
                    >
                      <i className="bi bi-external-link me-2"></i>
                      View Portfolio
                    </a>
                  </div>
                )}

                {selectedApp.feedback && (
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">
                      <i className="bi bi-chat-left-quote me-2"></i>
                      Employer Feedback
                    </h6>
                    <div className="alert alert-warning border-0">
                      <i className="bi bi-info-circle me-2"></i>
                      {selectedApp.feedback}
                    </div>
                  </div>
                )}

                {selectedApp.rating && (
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">
                      <i className="bi bi-star me-2"></i>
                      Project Rating
                    </h6>
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`bi ${i < selectedApp.rating ? 'bi-star-fill' : 'bi-star'} text-warning fs-5 me-1`}
                          ></i>
                        ))}
                      </div>
                      <span className="badge bg-warning text-dark fs-6">
                        {selectedApp.rating} out of 5 stars
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer border-0 bg-light">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedApp(null)}
                >
                  Close
                </button>
                {selectedApp.status === 'Accepted' && (
                  <button className="btn btn-success">
                    <i className="bi bi-chat-dots me-2"></i>
                    Start Chat
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for animations */}
      <style jsx>{`
        .application-card {
          transition: all 0.3s ease;
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.6s ease forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .application-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1) !important;
        }

        .bg-gradient {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .modal {
          backdrop-filter: blur(3px);
        }
      `}</style>
    </div>
  );
};

export default MyApplications;