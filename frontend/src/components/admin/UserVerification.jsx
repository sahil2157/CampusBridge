import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const UserVerification = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const fetchPendingUsers = async () => {
    try {
      const response = await api.get('/admin/pending-users');
      setPendingUsers(response.data);
    } catch (error) {
      console.error('Error fetching pending users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserApproval = async (userId, isApproved) => {
    try {
      await api.put(`/admin/users/${userId}/approval`, { isApproved });
      fetchPendingUsers();
    } catch (error) {
      console.error('Error updating user approval:', error);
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
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <h1 className="display-6 fw-bold text-primary mb-3">
                    <i className="bi bi-person-check me-3"></i>
                    User Verification
                  </h1>
                  <p className="lead text-muted mb-0">
                    Review and approve pending user registrations to maintain platform quality
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                  <div className="bg-warning text-white rounded-pill px-4 py-2 d-inline-block">
                    <i className="bi bi-clock-history me-2"></i>
                    {pendingUsers.length} Pending Reviews
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Users List */}
      <div className="row">
        <div className="col-12">
          {pendingUsers.length > 0 ? (
            <div className="row g-4">
              {pendingUsers.map((user, index) => (
                <div key={user._id} className="col-12">
                  <div className="card border-0 shadow-sm verification-card" 
                       style={{animationDelay: `${index * 100}ms`}}>
                    <div className="card-body p-4">
                      <div className="row align-items-start">
                        <div className="col-auto">
                          <div className="position-relative">
                            <div className="bg-secondary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center shadow"
                                 style={{width: '72px', height: '72px'}}>
                              <i className="bi bi-person-fill text-secondary fs-2"></i>
                            </div>
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
                              <i className="bi bi-clock-fill"></i>
                            </span>
                          </div>
                        </div>
                        
                        <div className="col">
                          {/* User Header */}
                          <div className="d-flex flex-wrap align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center mb-2 mb-md-0">
                              <h4 className="fw-bold text-dark me-3 mb-0">{user.name}</h4>
                              <span className={`badge rounded-pill px-3 py-2 ${
                                user.role === 'student' ? 'bg-primary' : 'bg-success'
                              }`}>
                                <i className={`bi ${
                                  user.role === 'student' ? 'bi-mortarboard' : 'bi-building'
                                } me-1`}></i>
                                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                              </span>
                            </div>
                          </div>

                          {/* User Details Grid */}
                          <div className="row g-4 mb-4">
                            <div className="col-lg-4 col-md-6">
                              <div className="d-flex align-items-center">
                                <div className="bg-primary bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-envelope text-primary"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Email Address</small>
                                  <span className="fw-medium">{user.email}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-lg-4 col-md-6">
                              <div className="d-flex align-items-center">
                                <div className="bg-info bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-calendar-event text-info"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Graduation Year</small>
                                  <span className="fw-medium">{user.graduationYear}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-lg-4 col-md-6">
                              <div className="d-flex align-items-center">
                                <div className="bg-success bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-diagram-3 text-success"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Branch/Department</small>
                                  <span className="fw-medium">{user.branch}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-lg-4 col-md-6">
                              <div className="d-flex align-items-center">
                                <div className="bg-warning bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-calendar3 text-warning"></i>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Registration Date</small>
                                  <span className="fw-medium">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Additional Info */}
                            {user.college && (
                              <div className="col-lg-4 col-md-6">
                                <div className="d-flex align-items-center">
                                  <div className="bg-secondary bg-opacity-10 rounded p-2 me-3">
                                    <i className="bi bi-building text-secondary"></i>
                                  </div>
                                  <div>
                                    <small className="text-muted d-block">College</small>
                                    <span className="fw-medium">{user.college}</span>
                                  </div>
                                </div>
                              </div>
                            )}

                            {user.phone && (
                              <div className="col-lg-4 col-md-6">
                                <div className="d-flex align-items-center">
                                  <div className="bg-info bg-opacity-10 rounded p-2 me-3">
                                    <i className="bi bi-telephone text-info"></i>
                                  </div>
                                  <div>
                                    <small className="text-muted d-block">Phone</small>
                                    <span className="fw-medium">{user.phone}</span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Bio/Description */}
                          {user.bio && (
                            <div className="mb-4">
                              <h6 className="fw-bold text-dark mb-2">
                                <i className="bi bi-person-lines-fill me-1"></i>
                                About
                              </h6>
                              <div className="bg-light p-3 rounded border-start border-4 border-info">
                                <p className="mb-0 text-muted">{user.bio}</p>
                              </div>
                            </div>
                          )}

                          {/* Skills */}
                          {user.skills && user.skills.length > 0 && (
                            <div className="mb-4">
                              <h6 className="fw-bold text-dark mb-2">
                                <i className="bi bi-tools me-1"></i>
                                Skills
                              </h6>
                              <div className="d-flex flex-wrap gap-2">
                                {user.skills.map((skill, skillIndex) => (
                                  <span
                                    key={skillIndex}
                                    className="badge bg-light text-dark border px-3 py-2"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="border-top pt-4">
                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                              <div className="mb-3 mb-md-0">
                                <small className="text-muted">
                                  <i className="bi bi-info-circle me-1"></i>
                                  Pending verification since {new Date(user.createdAt).toLocaleDateString()}
                                </small>
                              </div>
                              
                              <div className="d-flex gap-3">
                                <button
                                  onClick={() => handleUserApproval(user._id, false)}
                                  className="btn btn-outline-danger"
                                >
                                  <i className="bi bi-x-circle me-2"></i>
                                  Reject Application
                                </button>
                                <button
                                  onClick={() => handleUserApproval(user._id, true)}
                                  className="btn btn-success"
                                >
                                  <i className="bi bi-check-circle me-2"></i>
                                  Approve User
                                </button>
                              </div>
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
                    <i className="bi bi-check-circle display-1 text-success"></i>
                  </div>
                  <h3 className="card-title text-success mb-3">All Caught Up!</h3>
                  <p className="card-text text-muted mb-4">
                    No pending user registrations to review at the moment. Great work keeping up with approvals!
                  </p>
                  <div className="row justify-content-center">
                    <div className="col-md-6">
                      <div className="bg-light p-4 rounded">
                        <h6 className="fw-bold mb-3">What happens next?</h6>
                        <ul className="list-unstyled text-start">
                          <li className="mb-2">
                            <i className="bi bi-check text-success me-2"></i>
                            New registrations will appear here automatically
                          </li>
                          <li className="mb-2">
                            <i className="bi bi-check text-success me-2"></i>
                            You'll be notified of pending approvals
                          </li>
                          <li className="mb-0">
                            <i className="bi bi-check text-success me-2"></i>
                            Platform quality is maintained through verification
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for animations and effects */}
      <style jsx>{`
        .bg-gradient {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .verification-card {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.6s ease forwards;
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }

        .verification-card:hover {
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

        .display-6 {
          font-size: 2.25rem;
        }
      `}</style>
    </div>
  );
};

export default UserVerification;