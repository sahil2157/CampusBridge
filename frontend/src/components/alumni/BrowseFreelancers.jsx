import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const BrowseFreelancers = () => {
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    skills: '',
    rating: '',
    graduationYear: '',
    branch: '',
    availability: 'all',
    sortBy: 'rating'
  });

  useEffect(() => {
    fetchFreelancers();
  }, [filters]);

  const fetchFreelancers = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();

      Object.keys(filters).forEach(key => {
        if (filters[key] && filters[key] !== 'all' && filters[key] !== '') {
          queryParams.append(key, filters[key]);
        }
      });

      const response = await api.get(`/users/freelancers?${queryParams}`);
      setFreelancers(response.data);
    } catch (error) {
      console.error('Error fetching freelancers:', error);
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

  const handleContactStudent = (student) => {
    setSelectedStudent(student);
    setContactMessage(`Hi ${student.name},\n\nI'm interested in discussing a freelance opportunity with you. I found your profile on AlumniLink and would like to connect.\n\nBest regards`);
    setShowContactModal(true);
  };

  const sendContactMessage = async () => {
    try {
      await api.post('/chat', {
        participantId: selectedStudent._id,
        initialMessage: contactMessage
      });
      setShowContactModal(false);
      setContactMessage('');
      alert('Message sent successfully!');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    }
  };

  const getApiUrl = () => {
    return window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="mb-1">Browse Available Freelancers</h4>
              <p className="mb-0 opacity-75">Connect with skilled students for your freelance projects</p>
            </div>
            <div className="d-flex align-items-center text-white">
              <i className="bi bi-people me-2"></i>
              <span className="fw-bold">{freelancers.length} Students Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h6 className="mb-0">
            <i className="bi bi-funnel me-2"></i>
            Find the Perfect Freelancer
          </h6>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label small">Search Students</label>
              <input
                type="text"
                name="search"
                placeholder="Name, bio, or field..."
                value={filters.search}
                onChange={handleFilterChange}
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label small">Skills Required</label>
              <input
                type="text"
                name="skills"
                placeholder="React, Python, Design..."
                value={filters.skills}
                onChange={handleFilterChange}
                className="form-control"
              />
            </div>

            <div className="col-md-2">
              <label className="form-label small">Min Rating</label>
              <select
                name="rating"
                value={filters.rating}
                onChange={handleFilterChange}
                className="form-select"
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
              </select>
            </div>

            <div className="col-md-2">
              <label className="form-label small">Branch</label>
              <select
                name="branch"
                value={filters.branch}
                onChange={handleFilterChange}
                className="form-select"
              >
                <option value="">All Branches</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">IT</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
                <option value="Chemical">Chemical</option>
              </select>
            </div>

            <div className="col-md-2">
              <label className="form-label small">Sort By</label>
              <select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
                className="form-select"
              >
                <option value="rating">Highest Rated</option>
                <option value="experience">Most Experienced</option>
                <option value="recent">Recently Active</option>
                <option value="projects">Most Projects</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Freelancers Grid */}
      {freelancers.length > 0 ? (
        <div className="row g-4">
          {freelancers.map((student) => (
            <div key={student._id} className="col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm border-0" style={{ transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                }}>

                {/* Profile Header */}
                <div className="card-header bg-gradient-primary text-white text-center position-relative"
                      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  <div className="position-relative">
                    {student.profilePicture ? (
                      <img
                        src={`${getApiUrl()}/${student.profilePicture}`}
                        alt={student.name}
                        className="rounded-circle border border-3 border-white shadow"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                    ) : (
                      <div
                        className="rounded-circle border border-3 border-white shadow d-flex align-items-center justify-content-center bg-white"
                        style={{ width: '80px', height: '80px', margin: '0 auto' }}
                      >
                        <i className="bi bi-person fs-2 text-muted"></i>
                      </div>
                    )}

                    {/* Online Status Indicator */}
                    <div className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-2 border-white"
                          style={{ width: '20px', height: '20px' }}
                          title="Available for freelance work">
                    </div>
                  </div>

                  <h6 className="mt-2 mb-1 fw-bold">{student.name}</h6>
                  <small className="opacity-75">{student.branch} • Class of {student.graduationYear}</small>
                </div>

                <div className="card-body p-4">
                  {/* Rating & Stats Row */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      {student.averageRating > 0 ? (
                        <>
                          <span className="text-warning me-1">
                            {'★'.repeat(Math.floor(student.averageRating))}
                            {'☆'.repeat(5 - Math.floor(student.averageRating))}
                          </span>
                          <span className="fw-bold text-dark">{student.averageRating}</span>
                          <small className="text-muted ms-1">({student.ratings?.length || 0})</small>
                        </>
                      ) : (
                        <span className="text-muted small">New Freelancer</span>
                      )}
                    </div>
                    <span className="badge bg-success">Available</span>
                  </div>

                  {/* Bio */}
                  <p className="text-muted small mb-3" style={{
                    height: '60px',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {student.bio || 'Passionate student ready to take on exciting freelance projects and learn new technologies.'}
                  </p>

                  {/* Skills */}
                  <div className="mb-3">
                    <h6 className="small fw-bold text-dark mb-2">Skills</h6>
                    <div className="d-flex flex-wrap gap-1">
                      {student.skills && student.skills.length > 0 ? (
                        <>
                          {student.skills.slice(0, 4).map((skill, index) => (
                            <span key={index} className="badge bg-light text-dark border">
                              {skill}
                            </span>
                          ))}
                          {student.skills.length > 4 && (
                            <span className="badge bg-primary">
                              +{student.skills.length - 4} more
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-muted small">Skills not specified</span>
                      )}
                    </div>
                  </div>

                  {/* Experience Stats */}
                  <div className="row text-center mb-3">
                    <div className="col-4">
                      <div className="border-end">
                        <div className="fw-bold text-primary">{student.completedProjects || 0}</div>
                        <small className="text-muted">Projects</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="border-end">
                        <div className="fw-bold text-success">{student.experience?.length || 0}</div>
                        <small className="text-muted">Experience</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="fw-bold text-info">{student.certificates?.length || 0}</div>
                      <small className="text-muted">Certificates</small>
                    </div>
                  </div>

                  {/* Recent Achievement */}
                  {student.achievements && student.achievements.length > 0 && (
                    <div className="mb-3 p-2 bg-light rounded">
                      <small className="text-muted d-block">Recent Achievement:</small>
                      <small className="fw-bold text-dark">
                        {student.achievements[0].title}
                      </small>
                    </div>
                  )}

                  {/* Contact Info */}
                  <div className="d-flex align-items-center mb-3">
                    <i className="bi bi-envelope me-2 text-muted"></i>
                    <small className="text-muted">{student.email}</small>
                  </div>

                  {/* Social Links */}
                  <div className="d-flex gap-2 mb-3">
                    {student.linkedin && (
                      <a href={student.linkedin} target="_blank" rel="noopener noreferrer"
                          className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-linkedin"></i>
                      </a>
                    )}
                    {student.github && (
                      <a href={student.github} target="_blank" rel="noopener noreferrer"
                          className="btn btn-outline-dark btn-sm">
                        <i className="bi bi-github"></i>
                      </a>
                    )}
                    {student.portfolio && (
                      <a href={student.portfolio} target="_blank" rel="noopener noreferrer"
                          className="btn btn-outline-info btn-sm">
                        <i className="bi bi-globe"></i>
                      </a>
                    )}
                    {student.resume && (
                      <a href={`${getApiUrl()}/${student.resume}`} target="_blank" rel="noopener noreferrer"
                          className="btn btn-outline-secondary btn-sm">
                        <i className="bi bi-file-pdf"></i>
                      </a>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="card-footer bg-white border-0 p-4 pt-0">
                  <div className="d-grid gap-2">
                    <button
                      className="btn btn-success"
                      onClick={() => handleContactStudent(student)}
                    >
                      <i className="bi bi-chat-dots me-2"></i>
                      Contact for Project
                    </button>
                    {/* <button className="btn btn-outline-primary">
                      <i className="bi bi-eye me-2"></i>
                      View Full Profile
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card shadow-sm">
          <div className="card-body text-center py-5">
            <i className="bi bi-people display-1 text-muted mb-3"></i>
            <h5 className="text-muted mb-3">No Freelancers Found</h5>
            <p className="text-muted">Try adjusting your search filters to find suitable candidates</p>
            <button
              className="btn btn-primary"
              onClick={() => setFilters({
                search: '', skills: '', rating: '', graduationYear: '',
                branch: '', availability: 'all', sortBy: 'rating'
              })}
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && selectedStudent && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Contact {selectedStudent.name} for Freelance Work
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowContactModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="d-flex align-items-center mb-3 p-3 bg-light rounded">
                  {selectedStudent.profilePicture ? (
                    <img
                      src={`${getApiUrl()}/${selectedStudent.profilePicture}`}
                      alt={selectedStudent.name}
                      className="rounded-circle me-3"
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      className="rounded-circle bg-secondary d-flex align-items-center justify-content-center me-3"
                      style={{ width: '50px', height: '50px' }}
                    >
                      <i className="bi bi-person text-white"></i>
                    </div>
                  )}
                  <div>
                    <h6 className="mb-1">{selectedStudent.name}</h6>
                    <small className="text-muted">{selectedStudent.branch} • {selectedStudent.email}</small>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Message:</label>
                  <textarea
                    className="form-control"
                    rows="6"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Describe your project and requirements..."
                  />
                  <div className="form-text">
                    Be specific about your project requirements, timeline, and budget to get better responses.
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowContactModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={sendContactMessage}
                  disabled={!contactMessage.trim()}
                >
                  <i className="bi bi-send me-2"></i>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats Footer */}
      <div className="card mt-4 bg-primary text-white">
        <div className="card-body">
          <div className="row text-center">
            <div className="col-md-3">
              <h4 className="fw-bold">{freelancers.filter(f => f.averageRating >= 4).length}</h4>
              <small>Highly Rated (4+ stars)</small>
            </div>
            <div className="col-md-3">
              <h4 className="fw-bold">{freelancers.filter(f => f.experience?.length > 0).length}</h4>
              <small>With Experience</small>
            </div>
            <div className="col-md-3">
              <h4 className="fw-bold">{freelancers.filter(f => f.certificates?.length > 0).length}</h4>
              <small>Certified Students</small>
            </div>
            <div className="col-md-3">
              <h4 className="fw-bold">{freelancers.length}</h4>
              <small>Available Now</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseFreelancers;