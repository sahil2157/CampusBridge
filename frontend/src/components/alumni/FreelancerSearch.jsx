import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const FreelancerSearch = () => {
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    skills: '',
    rating: '',
    availability: 'all'
  });

  useEffect(() => {
    fetchFreelancers();
  }, [filters]);

  const fetchFreelancers = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();

      Object.keys(filters).forEach(key => {
        if (filters[key] && filters[key] !== 'all') {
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

  const getApiUrl = () => {
    return window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white">
          <h4 className="mb-1">Find Skilled Freelancers</h4>
          <p className="mb-0 opacity-75">Connect with talented students available for freelance work</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                name="search"
                placeholder="Search by name or field..."
                value={filters.search}
                onChange={handleFilterChange}
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <input
                type="text"
                name="skills"
                placeholder="Skills (React, Python, etc.)"
                value={filters.skills}
                onChange={handleFilterChange}
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <select
                name="rating"
                value={filters.rating}
                onChange={handleFilterChange}
                className="form-select"
              >
                <option value="">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
              </select>
            </div>

            <div className="col-md-3">
              <select
                name="availability"
                value={filters.availability}
                onChange={handleFilterChange}
                className="form-select"
              >
                <option value="all">All Students</option>
                <option value="available">Available Now</option>
                <option value="experienced">Experienced Only</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Freelancers Grid */}
      <div className="row g-4">
        {freelancers.length > 0 ? (
          freelancers.map((freelancer) => (
            <div key={freelancer._id} className="col-md-6 col-lg-4">
              <div className="card border h-100 shadow-sm">
                <div className="card-body">
                  {/* Profile Header */}
                  <div className="d-flex align-items-center mb-3">
                    <div className="me-3">
                      {freelancer.profilePicture ? (
                        <img
                          src={`${getApiUrl()}/${freelancer.profilePicture}`}
                          alt="Profile"
                          className="rounded-circle"
                          style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                        />
                      ) : (
                        <div
                          className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                          style={{ width: '60px', height: '60px' }}
                        >
                          <i className="bi bi-person fs-4 text-muted"></i>
                        </div>
                      )}
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1 fw-bold">{freelancer.name}</h6>
                      <p className="text-muted small mb-1">{freelancer.branch}</p>
                      {freelancer.averageRating > 0 && (
                        <div className="d-flex align-items-center">
                          <span className="text-warning small">
                            {'★'.repeat(Math.floor(freelancer.averageRating))}
                            {'☆'.repeat(5 - Math.floor(freelancer.averageRating))}
                          </span>
                          <span className="small text-muted ms-1">
                            ({freelancer.averageRating})
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bio */}
                  {freelancer.bio && (
                    <p className="small text-muted mb-3" style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {freelancer.bio}
                    </p>
                  )}

                  {/* Skills */}
                  {freelancer.skills && freelancer.skills.length > 0 && (
                    <div className="mb-3">
                      <div className="d-flex flex-wrap gap-1">
                        {freelancer.skills.slice(0, 4).map((skill, index) => (
                          <span key={index} className="badge bg-light text-dark">
                            {skill}
                          </span>
                        ))}
                        {freelancer.skills.length > 4 && (
                          <span className="badge bg-secondary">
                            +{freelancer.skills.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Experience Stats */}
                  <div className="row text-center mb-3">
                    <div className="col-4">
                      <small className="text-muted d-block">Projects</small>
                      <strong className="text-success">
                        {freelancer.completedProjects || 0}
                      </strong>
                    </div>
                    <div className="col-4">
                      <small className="text-muted d-block">Experience</small>
                      <strong className="text-primary">
                        {freelancer.experience?.length || 0}
                      </strong>
                    </div>
                    <div className="col-4">
                      <small className="text-muted d-block">Year</small>
                      <strong className="text-info">
                        {freelancer.graduationYear || 'N/A'}
                      </strong>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm flex-grow-1">
                      View Profile
                    </button>
                    <button className="btn btn-success btn-sm flex-grow-1">
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-body text-center py-5">
                <i className="bi bi-people display-4 text-muted mb-3"></i>
                <h5 className="text-muted">No freelancers found</h5>
                <p className="text-muted">Try adjusting your search filters</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FreelancerSearch;