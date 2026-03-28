import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    role: '',
    approved: ''
  });

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          queryParams.append(key, filters[key]);
        }
      });

      const response = await api.get(`/admin/users?${queryParams}`);
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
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

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        await api.delete(`/admin/users/${userId}`);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleToggleApproval = async (userId, currentStatus) => {
    try {
      await api.put(`/admin/users/${userId}/approval`, { isApproved: !currentStatus });
      fetchUsers();
    } catch (error) {
      console.error('Error updating user approval:', error);
    }
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-danger';
      case 'alumni':
        return 'bg-primary';
      case 'student':
        return 'bg-success';
      default:
        return 'bg-secondary';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return 'bi-shield-check';
      case 'alumni':
        return 'bi-building';
      case 'student':
        return 'bi-mortarboard';
      default:
        return 'bi-person';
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
                    <i className="bi bi-people-fill me-3"></i>
                    Manage Users
                  </h1>
                  <p className="lead text-muted mb-0">
                    View, search, and manage all platform users with comprehensive controls
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                  <div className="bg-primary text-white rounded-pill px-4 py-2 d-inline-block">
                    <i className="bi bi-people me-2"></i>
                    {users.length} Total Users
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom py-3">
              <h4 className="card-title mb-0 fw-bold">
                <i className="bi bi-funnel me-2 text-primary"></i>
                Search & Filter Users
              </h4>
            </div>
            <div className="card-body p-4">
              <div className="row g-3">
                <div className="col-lg-4 col-md-6">
                  <label className="form-label fw-semibold">
                    <i className="bi bi-search me-1"></i>
                    Search Users
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-search"></i>
                    </span>
                    <input
                      type="text"
                      name="search"
                      placeholder="Search by name or email..."
                      value={filters.search}
                      onChange={handleFilterChange}
                      className="form-control border-start-0 ps-0"
                    />
                  </div>
                </div>
                
                <div className="col-lg-4 col-md-6">
                  <label className="form-label fw-semibold">
                    <i className="bi bi-person-badge me-1"></i>
                    Filter by Role
                  </label>
                  <select
                    name="role"
                    value={filters.role}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Roles</option>
                    <option value="student">Students</option>
                    <option value="alumni">Alumni</option>
                    <option value="admin">Admins</option>
                  </select>
                </div>
                
                <div className="col-lg-4 col-md-6">
                  <label className="form-label fw-semibold">
                    <i className="bi bi-check-circle me-1"></i>
                    Filter by Status
                  </label>
                  <select
                    name="approved"
                    value={filters.approved}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Status</option>
                    <option value="true">Approved</option>
                    <option value="false">Pending</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-lg">
            <div className="card-header bg-white border-bottom py-4">
              <div className="d-flex justify-content-between align-items-center">
                <h4 className="card-title mb-0 fw-bold">
                  <i className="bi bi-table me-2 text-primary"></i>
                  Users Directory ({users.length})
                </h4>
                <div className="d-flex gap-2">
                  <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                    <i className="bi bi-check-circle me-1"></i>
                    {users.filter(u => u.isApproved).length} Approved
                  </span>
                  <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2">
                    <i className="bi bi-clock me-1"></i>
                    {users.filter(u => !u.isApproved).length} Pending
                  </span>
                </div>
              </div>
            </div>
            
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="border-0 fw-bold text-dark py-3">
                        <i className="bi bi-person me-1"></i>
                        User Information
                      </th>
                      <th className="border-0 fw-bold text-dark py-3">
                        <i className="bi bi-person-badge me-1"></i>
                        Role
                      </th>
                      <th className="border-0 fw-bold text-dark py-3">
                        <i className="bi bi-check-circle me-1"></i>
                        Status
                      </th>
                      <th className="border-0 fw-bold text-dark py-3">
                        <i className="bi bi-calendar3 me-1"></i>
                        Joined Date
                      </th>
                      <th className="border-0 fw-bold text-dark py-3 text-center">
                        <i className="bi bi-gear me-1"></i>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr key={user._id} className="user-row" style={{animationDelay: `${index * 50}ms`}}>
                        <td className="py-3">
                          <div className="d-flex align-items-center">
                            <div className="position-relative me-3">
                              {user.profilePicture ? (
                                <img
                                  className="rounded-circle border border-2 border-light shadow-sm"
                                  src={`/${user.profilePicture}`}
                                  alt="Profile"
                                  width="48"
                                  height="48"
                                  style={{objectFit: 'cover'}}
                                />
                              ) : (
                                <div className="bg-secondary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                                     style={{width: '48px', height: '48px'}}>
                                  <i className="bi bi-person-fill text-secondary fs-5"></i>
                                </div>
                              )}
                            </div>
                            <div>
                              <h6 className="fw-bold text-dark mb-1">{user.name}</h6>
                              <p className="text-muted mb-0 small">
                                <i className="bi bi-envelope me-1"></i>
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <span className={`badge rounded-pill px-3 py-2 ${getRoleBadgeClass(user.role)}`}>
                            <i className={`bi ${getRoleIcon(user.role)} me-1`}></i>
                            {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Unknown'}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className={`badge rounded-pill px-3 py-2 ${
                            user.isApproved 
                              ? 'bg-success bg-opacity-10 text-success' 
                              : 'bg-warning bg-opacity-10 text-warning'
                          }`}>
                            <i className={`bi ${
                              user.isApproved ? 'bi-check-circle' : 'bi-clock-history'
                            } me-1`}></i>
                            {user.isApproved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className="text-muted">
                            <i className="bi bi-calendar3 me-1"></i>
                            {new Date(user.createdAt).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="py-3 text-center">
                          <div className="d-flex justify-content-center gap-2">
                            <button
                              onClick={() => handleToggleApproval(user._id, user.isApproved)}
                              className={`btn btn-sm ${
                                user.isApproved 
                                  ? 'btn-outline-warning' 
                                  : 'btn-outline-success'
                              }`}
                              title={user.isApproved ? 'Revoke Approval' : 'Approve User'}
                            >
                              <i className={`bi ${
                                user.isApproved ? 'bi-x-circle' : 'bi-check-circle'
                              } me-1`}></i>
                              {user.isApproved ? 'Revoke' : 'Approve'}
                            </button>
                            {user.role !== 'admin' && (
                              <button
                                onClick={() => handleDeleteUser(user._id)}
                                className="btn btn-sm btn-outline-danger"
                                title="Delete User"
                              >
                                <i className="bi bi-trash me-1"></i>
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {users.length === 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="mb-4">
                  <i className="bi bi-people display-1 text-muted"></i>
                </div>
                <h3 className="card-title text-muted mb-3">No Users Found</h3>
                <p className="card-text text-muted">
                  No users match your current search criteria. Try adjusting your filters.
                </p>
                <button 
                  onClick={() => setFilters({search: '', role: '', approved: ''})}
                  className="btn btn-outline-primary"
                >
                  <i className="bi bi-arrow-clockwise me-2"></i>
                  Clear All Filters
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

        .user-row {
          opacity: 0;
          transform: translateY(10px);
          animation: fadeInUp 0.4s ease forwards;
        }

        .user-row:hover {
          background-color: #f8f9fa !important;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .table > :not(caption) > * > * {
          border-bottom-width: 1px;
          border-color: #e9ecef;
        }

        .display-6 {
          font-size: 2.25rem;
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
      `}</style>
    </div>
  );
};

export default ManageUsers;