import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ internship: {}, freelance: {} });
  const [recentJobs, setRecentJobs] = useState({ internship: [], freelance: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [
        internshipJobsResponse, 
        freelanceJobsResponse, 
        statsResponse
      ] = await Promise.all([
        api.get('/jobs?type=Internship&limit=3'),
        api.get('/jobs?type=Freelance&limit=3'),
        api.get('/applications/stats')
      ]);

      setRecentJobs({
        internship: internshipJobsResponse.data,
        freelance: freelanceJobsResponse.data
      });
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid px-4 py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Welcome Section with Gradient */}
      <div className="card border-0 shadow-lg mb-4" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px'
      }}>
        <div className="card-body p-4">
          <div className="d-flex align-items-center justify-content-between flex-wrap">
            <div>
              <h1 className="h2 fw-bold text-white mb-2" style={{ letterSpacing: '-0.5px' }}>
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-white mb-0" style={{ opacity: 0.9, fontSize: '1.05rem' }}>
                Explore internships for long-term learning or freelance projects for quick earnings.
              </p>
            </div>
            <div className="mt-3 mt-md-0">
              <div className="bg-white bg-opacity-25 backdrop-blur rounded-pill px-4 py-2">
                <span className="text-white fw-semibold">
                  <i className="bi bi-calendar-check me-2"></i>
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Separate Dashboards */}
      <div className="row g-4">
        {/* Internship Dashboard */}
        <div className="col-12">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
            <div className="card-header border-0 text-white" style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '1.5rem'
            }}>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div>
                  <h4 className="mb-2 fw-bold d-flex align-items-center">
                    <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-briefcase fs-5"></i>
                    </div>
                    Internship Dashboard
                  </h4>
                  <p className="mb-0" style={{ opacity: 0.9 }}>Build your career with structured learning</p>
                </div>
                <div className="bg-white text-primary rounded-pill px-4 py-2 fw-bold shadow-sm">
                  {stats?.internship?.total || 0} Total Applied
                </div>
              </div>
            </div>
            <div className="card-body p-4">
              {/* Stats Row with Enhanced Cards */}
              <div className="row g-3 mb-4">
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-clock-history fs-2 text-warning mb-2"></i>
                      <div className="h3 fw-bold text-warning mb-1">{stats?.internship?.pending || 0}</div>
                      <small className="text-muted fw-semibold">Pending</small>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-check-circle fs-2 text-success mb-2"></i>
                      <div className="h3 fw-bold text-success mb-1">{stats?.internship?.accepted || 0}</div>
                      <small className="text-muted fw-semibold">Active</small>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-award fs-2 text-info mb-2"></i>
                      <div className="h3 fw-bold text-info mb-1">{stats?.internship?.completed || 0}</div>
                      <small className="text-muted fw-semibold">Completed</small>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #FFEBEE 0%, #FFCDD2 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-x-circle fs-2 text-danger mb-2"></i>
                      <div className="h3 fw-bold text-danger mb-1">{stats?.internship?.rejected || 0}</div>
                      <small className="text-muted fw-semibold">Rejected</small>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Internships */}
              <h6 className="mb-3 fw-bold text-dark" style={{ fontSize: '1.1rem' }}>
                <i className="bi bi-star-fill text-warning me-2"></i>
                Recent Internship Opportunities
              </h6>
              {recentJobs.internship.length > 0 ? (
                <div className="row g-3">
                  {recentJobs.internship.map((job) => (
                    <div key={job._id} className="col-md-4">
                      <div className="card border-0 h-100 shadow-sm" style={{ 
                        borderRadius: '12px',
                        transition: 'all 0.3s ease'
                      }} onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-8px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                      }} onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                      }}>
                        <div className="card-body p-4">
                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3" style={{ minWidth: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <i className="bi bi-building text-primary"></i>
                            </div>
                            <div style={{ flex: 1 }}>
                              <h6 className="card-title mb-1 fw-bold">{job.title}</h6>
                              <p className="text-muted small mb-0">{job.postedBy?.company}</p>
                            </div>
                          </div>
                          <p className="card-text small text-muted" style={{ 
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>{job.description}</p>
                          <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                            <span className="badge bg-primary rounded-pill px-3 py-2">
                              <i className="bi bi-currency-rupee"></i>{job.stipend?.toLocaleString()}
                            </span>
                            <span className="small text-muted fw-semibold">
                              <i className="bi bi-clock me-1"></i>{job.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5">
                  <i className="bi bi-inbox fs-1 text-muted mb-3 d-block"></i>
                  <p className="text-muted mb-0">No internships available at the moment</p>
                </div>
              )}
              
              <div className="row mt-4 g-3">
                <div className="col-md-6">
                  <Link to="/dashboard/jobs?type=Internship" className="btn btn-primary w-100 py-3 fw-semibold shadow-sm" style={{ borderRadius: '12px' }}>
                    <i className="bi bi-search me-2"></i>Browse All Internships
                  </Link>
                </div>
                <div className="col-md-6">
                  <Link to="/dashboard/applications?type=Internship" className="btn btn-outline-primary w-100 py-3 fw-semibold" style={{ borderRadius: '12px' }}>
                    <i className="bi bi-file-text me-2"></i>My Internship Applications
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Freelance Dashboard */}
        <div className="col-12">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
            <div className="card-header border-0 text-white" style={{ 
              background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
              padding: '1.5rem'
            }}>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div>
                  <h4 className="mb-2 fw-bold d-flex align-items-center">
                    <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-laptop fs-5"></i>
                    </div>
                    Freelance Dashboard
                  </h4>
                  <p className="mb-0" style={{ opacity: 0.9 }}>Earn while you learn with flexible projects</p>
                </div>
                <div className="bg-white text-success rounded-pill px-4 py-2 fw-bold shadow-sm">
                  {stats?.freelance?.total || 0} Total Applied
                </div>
              </div>
            </div>
            <div className="card-body p-4">
              {/* Stats Row */}
              <div className="row g-3 mb-4">
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-hourglass-split fs-2 text-warning mb-2"></i>
                      <div className="h3 fw-bold text-warning mb-1">{stats?.freelance?.pending || 0}</div>
                      <small className="text-muted fw-semibold">Pending</small>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-gear-fill fs-2 text-primary mb-2"></i>
                      <div className="h3 fw-bold text-primary mb-1">{stats?.freelance?.inprogress || 0}</div>
                      <small className="text-muted fw-semibold">In Progress</small>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #F3E5F5 0%, #E1BEE7 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-check2-all fs-2 text-purple mb-2" style={{ color: '#9c27b0' }}></i>
                      <div className="h3 fw-bold mb-1" style={{ color: '#9c27b0' }}>{stats?.freelance?.completed || 0}</div>
                      <small className="text-muted fw-semibold">Completed</small>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="card border-0 h-100 shadow-sm" style={{ 
                    background: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
                    borderRadius: '12px',
                    transition: 'transform 0.2s'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="card-body text-center p-3">
                      <i className="bi bi-wallet2 fs-2 text-success mb-2"></i>
                      <div className="h3 fw-bold text-success mb-1">₹{(stats?.freelance?.totalEarnings || 0).toLocaleString()}</div>
                      <small className="text-muted fw-semibold">Total Earned</small>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Freelance Projects */}
              <h6 className="mb-3 fw-bold text-dark" style={{ fontSize: '1.1rem' }}>
                <i className="bi bi-lightning-charge-fill text-success me-2"></i>
                Recent Freelance Projects
              </h6>
              {recentJobs.freelance.length > 0 ? (
                <div className="row g-3">
                  {recentJobs.freelance.map((job) => (
                    <div key={job._id} className="col-md-4">
                      <div className="card border-0 h-100 shadow-sm" style={{ 
                        borderRadius: '12px',
                        transition: 'all 0.3s ease'
                      }} onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-8px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                      }} onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                      }}>
                        <div className="card-body p-4">
                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3" style={{ minWidth: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <i className="bi bi-code-slash text-success"></i>
                            </div>
                            <div style={{ flex: 1 }}>
                              <h6 className="card-title mb-1 fw-bold">{job.title}</h6>
                              <p className="text-muted small mb-0">{job.postedBy?.company}</p>
                            </div>
                          </div>
                          <p className="card-text small text-muted" style={{ 
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>{job.description}</p>
                          <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                            <span className="badge bg-success rounded-pill px-3 py-2">
                              <i className="bi bi-currency-rupee"></i>{job.stipend?.toLocaleString()}
                            </span>
                            <span className="small text-muted fw-semibold">
                              <i className="bi bi-clock me-1"></i>{job.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5">
                  <i className="bi bi-inbox fs-1 text-muted mb-3 d-block"></i>
                  <p className="text-muted mb-0">No freelance projects available at the moment</p>
                </div>
              )}
              
              <div className="row mt-4 g-3">
                <div className="col-md-6">
                  <Link to="/dashboard/jobs?type=Freelance" className="btn btn-success w-100 py-3 fw-semibold shadow-sm" style={{ borderRadius: '12px' }}>
                    <i className="bi bi-search me-2"></i>Browse All Projects
                  </Link>
                </div>
                <div className="col-md-6">
                  <Link to="/dashboard/applications?type=Freelance" className="btn btn-outline-success w-100 py-3 fw-semibold" style={{ borderRadius: '12px' }}>
                    <i className="bi bi-file-text me-2"></i>My Freelance Applications
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Enhanced with Modern Cards */}
      <div className="card border-0 shadow-sm mt-4" style={{ borderRadius: '16px' }}>
        <div className="card-header border-0 bg-white pt-4 px-4">
          <h5 className="mb-0 fw-bold text-dark">
            <i className="bi bi-lightning-fill text-warning me-2"></i>
            Quick Actions
          </h5>
        </div>
        <div className="card-body p-4">
          <div className="row g-4">
            <div className="col-md-3 col-sm-6">
              <Link to="/dashboard/profile" className="text-decoration-none">
                <div className="card border-0 h-100 shadow-sm" style={{ 
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)'
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
                      <i className="bi bi-person-circle fs-2 text-primary"></i>
                    </div>
                    <h6 className="card-title fw-bold mb-2">Update Profile</h6>
                    <p className="card-text small text-muted mb-0">Add certificates & achievements</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6">
              <Link to="/dashboard/jobs" className="text-decoration-none">
                <div className="card border-0 h-100 shadow-sm" style={{ 
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  background: 'linear-gradient(135deg, #11998e15 0%, #38ef7d15 100%)'
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
                      <i className="bi bi-briefcase fs-2 text-success"></i>
                    </div>
                    <h6 className="card-title fw-bold mb-2">Browse Opportunities</h6>
                    <p className="card-text small text-muted mb-0">Find internships & projects</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6">
              <Link to="/dashboard/chat" className="text-decoration-none">
                <div className="card border-0 h-100 shadow-sm" style={{ 
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  background: 'linear-gradient(135deg, #36d1dc15 0%, #5b86e515 100%)'
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
                      <i className="bi bi-chat-dots fs-2 text-info"></i>
                    </div>
                    <h6 className="card-title fw-bold mb-2">Messages</h6>
                    <p className="card-text small text-muted mb-0">Chat with employers</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6">
              <Link to="/dashboard/applications" className="text-decoration-none">
                <div className="card border-0 h-100 shadow-sm" style={{ 
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  background: 'linear-gradient(135deg, #f093fb15 0%, #f5576c15 100%)'
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
                      <i className="bi bi-graph-up fs-2 text-warning"></i>
                    </div>
                    <h6 className="card-title fw-bold mb-2">My Applications</h6>
                    <p className="card-text small text-muted mb-0">Track your progress</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;