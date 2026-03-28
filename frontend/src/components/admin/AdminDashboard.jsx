import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data.stats);
      setRecentUsers(response.data.recentUsers);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      {/* Welcome Section */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-1">Admin Dashboard</h4>
          <p className="mb-0 opacity-75">Manage the AlumniLink platform - Internships & Freelance focus</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger mb-4" role="alert">
          {error}
        </div>
      )}

      {/* Platform Stats - Focused on Internships & Freelance */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card border-primary">
            <div className="card-body text-center">
              <i className="bi bi-people fs-1 text-primary mb-2"></i>
              <h3 className="h4 fw-bold text-primary">{stats?.totalUsers || 0}</h3>
              <p className="text-muted mb-1">Total Users</p>
              <small className="text-muted">Students & Alumni</small>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-warning">
            <div className="card-body text-center">
              <i className="bi bi-person-check fs-1 text-warning mb-2"></i>
              <h3 className="h4 fw-bold text-warning">{stats?.pendingUsers || 0}</h3>
              <p className="text-muted mb-1">Pending Approval</p>
              <small className="text-muted">Awaiting verification</small>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-info">
            <div className="card-body text-center">
              <i className="bi bi-briefcase fs-1 text-info mb-2"></i>
              <h3 className="h4 fw-bold text-info">{stats?.totalInternships || 0}</h3>
              <p className="text-muted mb-1">Total Internships</p>
              <small className="text-muted">Posted on platform</small>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-success">
            <div className="card-body text-center">
              <i className="bi bi-laptop fs-1 text-success mb-2"></i>
              <h3 className="h4 fw-bold text-success">{stats?.totalFreelanceJobs || 0}</h3>
              <p className="text-muted mb-1">Freelance Projects</p>
              <small className="text-muted">Posted on platform</small>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Activity Overview */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <i className="bi bi-graph-up fs-2 text-primary mb-2"></i>
              <h5 className="fw-bold text-primary">{stats?.activeConnections || 0}</h5>
              <p className="text-muted small mb-0">Active Student-Alumni Connections</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <i className="bi bi-check-circle fs-2 text-success mb-2"></i>
              <h5 className="fw-bold text-success">{stats?.completedProjects || 0}</h5>
              <p className="text-muted small mb-0">Successfully Completed Projects</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <i className="bi bi-star fs-2 text-warning mb-2"></i>
              <h5 className="fw-bold text-warning">{stats?.averagePlatformRating || 0}</h5>
              <p className="text-muted small mb-0">Average Platform Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent User Registrations */}
      <div className="card shadow mb-4">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Recent User Registrations</h5>
            <Link to="/dashboard/verify-users" className="text-primary text-decoration-none fw-medium">
              View All Pending
            </Link>
          </div>
        </div>
        <div className="card-body">
          {recentUsers.length > 0 ? (
            <div className="row g-3">
              {recentUsers.map((user) => (
                <div key={user._id} className="col-12">
                  <div className="d-flex align-items-center justify-content-between p-3 border rounded">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <i className="bi bi-person-circle fs-3 text-muted"></i>
                      </div>
                      <div>
                        <h6 className="mb-1">{user.name}</h6>
                        <p className="text-muted small mb-1">{user.email}</p>
                        <div className="d-flex align-items-center gap-3">
                          <span className={`badge ${
                            user.role === 'student' ? 'bg-primary' :
                            user.role === 'alumni' ? 'bg-success' : 'bg-warning'
                          }`}>
                            {user.role}
                          </span>
                          <span className="text-muted small">
                            {user.branch} • {user.graduationYear}
                          </span>
                          <span className="text-muted small">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Link to="/dashboard/verify-users" className="btn btn-primary btn-sm">
                      Review
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-muted">No pending user registrations</p>
            </div>
          )}
        </div>
      </div>

      {/* Platform Management Actions */}
      <div className="card shadow">
        <div className="card-header">
          <h5 className="mb-0">Platform Management</h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <Link to="/dashboard/verify-users" className="card text-decoration-none border h-100">
                <div className="card-body text-center">
                  <i className="bi bi-person-check fs-2 text-warning mb-2 d-block"></i>
                  <h6 className="card-title">User Verification</h6>
                  <p className="card-text small text-muted">Approve or reject new registrations</p>
                  {stats?.pendingUsers > 0 && (
                    <span className="badge bg-warning">{stats.pendingUsers} pending</span>
                  )}
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/dashboard/manage-users" className="card text-decoration-none border h-100">
                <div className="card-body text-center">
                  <i className="bi bi-people fs-2 text-primary mb-2 d-block"></i>
                  <h6 className="card-title">Manage Users</h6>
                  <p className="card-text small text-muted">View and manage all platform users</p>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/dashboard/platform-analytics" className="card text-decoration-none border h-100">
                <div className="card-body text-center">
                  <i className="bi bi-graph-up fs-2 text-success mb-2 d-block"></i>
                  <h6 className="card-title">Analytics</h6>
                  <p className="card-text small text-muted">Platform performance and insights</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Additional Admin Actions */}
          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <div className="card border-info">
                <div className="card-body">
                  <h6 className="card-title">
                    <i className="bi bi-shield-check me-2 text-info"></i>
                    Platform Health
                  </h6>
                  <p className="card-text small">Monitor internship completion rates and user satisfaction</p>
                  <div className="row text-center">
                    <div className="col-4">
                      <strong className="text-success d-block">{stats?.completionRate || 0}%</strong>
                      <small className="text-muted">Completion Rate</small>
                    </div>
                    <div className="col-4">
                      <strong className="text-warning d-block">{stats?.userSatisfaction || 0}%</strong>
                      <small className="text-muted">Satisfaction</small>
                    </div>
                    <div className="col-4">
                      <strong className="text-info d-block">{stats?.activeRate || 0}%</strong>
                      <small className="text-muted">Active Users</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-success">
                <div className="card-body">
                  <h6 className="card-title">
                    <i className="bi bi-trophy me-2 text-success"></i>
                    Success Metrics
                  </h6>
                  <p className="card-text small">Track platform impact on student careers</p>
                  <div className="row text-center">
                    <div className="col-4">
                      <strong className="text-primary d-block">{stats?.studentsHired || 0}</strong>
                      <small className="text-muted">Students Hired</small>
                    </div>
                    <div className="col-4">
                      <strong className="text-success d-block">₹{stats?.totalEarnings || 0}</strong>
                      <small className="text-muted">Total Earnings</small>
                    </div>
                    <div className="col-4">
                      <strong className="text-warning d-block">{stats?.skillsLearned || 0}</strong>
                      <small className="text-muted">Skills Gained</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;