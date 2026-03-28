import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const AlumniDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [jobsResponse] = await Promise.all([
        api.get('/jobs/my')
      ]);

      const jobs = jobsResponse.data;
      setRecentJobs(jobs.slice(0, 6));

      const internshipJobs = jobs.filter(job => job.type === 'Internship');
      const freelanceJobs = jobs.filter(job => job.type === 'Freelance');

      const totalInternshipApplications = internshipJobs.reduce((sum, job) => sum + job.applicationsCount, 0);
      const totalFreelanceApplications = freelanceJobs.reduce((sum, job) => sum + job.applicationsCount, 0);

      setStats({
        totalJobs: jobs.length,
        totalInternships: internshipJobs.length,
        totalFreelanceProjects: freelanceJobs.length,
        activeJobs: jobs.filter(job => job.status === 'Active').length,
        completedJobs: jobs.filter(job => job.status === 'Completed').length,
        totalInternshipApplications,
        totalFreelanceApplications
      });

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid p-0">
      {/* Hero Welcome Section */}
      <div className="position-relative overflow-hidden mb-4" 
           style={{
             background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
             borderRadius: '16px',
             boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)'
           }}>
        <div className="row align-items-center p-5">
          <div className="col-lg-8">
            <div className="text-white">
              <h1 className="display-5 fw-bold mb-3">
                Welcome back, {user?.name}
              </h1>
              <p className="lead mb-4 opacity-90">
                Manage your opportunities and connect with talented students from your network.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/dashboard/post-job" className="btn btn-light btn-lg px-4 shadow-sm">
                  <i className="bi bi-plus-circle me-2"></i>
                  Post New Opportunity
                </Link>
                <Link to="/dashboard/freelancers" className="btn btn-outline-light btn-lg px-4">
                  <i className="bi bi-search me-2"></i>
                  Find Talent
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-4 text-end d-none d-lg-block">
            <div className="position-relative">
              <i className="bi bi-briefcase" style={{ fontSize: '120px', color: 'rgba(255,255,255,0.2)' }}></i>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="row g-4 mb-4">
        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ borderLeft: '4px solid #667eea' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <p className="text-muted small mb-1 text-uppercase fw-semibold">Total Internships</p>
                  <h2 className="h1 fw-bold mb-0" style={{ color: '#667eea' }}>{stats?.totalInternships || 0}</h2>
                </div>
                <div className="p-3 rounded-3" style={{ backgroundColor: '#667eea15' }}>
                  <i className="bi bi-mortarboard fs-3" style={{ color: '#667eea' }}></i>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-success bg-opacity-10 text-success px-2 py-1">
                  <i className="bi bi-arrow-up me-1"></i>
                  {stats?.totalInternshipApplications || 0} applications
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ borderLeft: '4px solid #10b981' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <p className="text-muted small mb-1 text-uppercase fw-semibold">Freelance Projects</p>
                  <h2 className="h1 fw-bold mb-0" style={{ color: '#10b981' }}>{stats?.totalFreelanceProjects || 0}</h2>
                </div>
                <div className="p-3 rounded-3" style={{ backgroundColor: '#10b98115' }}>
                  <i className="bi bi-laptop fs-3" style={{ color: '#10b981' }}></i>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-success bg-opacity-10 text-success px-2 py-1">
                  <i className="bi bi-arrow-up me-1"></i>
                  {stats?.totalFreelanceApplications || 0} applications
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ borderLeft: '4px solid #3b82f6' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <p className="text-muted small mb-1 text-uppercase fw-semibold">Active Postings</p>
                  <h2 className="h1 fw-bold mb-0" style={{ color: '#3b82f6' }}>{stats?.activeJobs || 0}</h2>
                </div>
                <div className="p-3 rounded-3" style={{ backgroundColor: '#3b82f615' }}>
                  <i className="bi bi-lightning-charge fs-3" style={{ color: '#3b82f6' }}></i>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="text-muted small">Currently recruiting</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ borderLeft: '4px solid #f59e0b' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <p className="text-muted small mb-1 text-uppercase fw-semibold">Completed</p>
                  <h2 className="h1 fw-bold mb-0" style={{ color: '#f59e0b' }}>{stats?.completedJobs || 0}</h2>
                </div>
                <div className="p-3 rounded-3" style={{ backgroundColor: '#f59e0b15' }}>
                  <i className="bi bi-check-circle fs-3" style={{ color: '#f59e0b' }}></i>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="text-muted small">Successfully finished</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Job Postings */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-white border-0 py-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="mb-1 fw-bold">Recent Opportunities</h4>
              <p className="text-muted small mb-0">Monitor your latest postings and applications</p>
            </div>
            <Link to="/dashboard/my-jobs" className="btn btn-outline-primary">
              View All
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
        <div className="card-body p-0">
          {recentJobs.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0 py-3 ps-4">Position</th>
                    <th className="border-0 py-3">Type</th>
                    <th className="border-0 py-3">Stipend</th>
                    <th className="border-0 py-3">Duration</th>
                    <th className="border-0 py-3">Applications</th>
                    <th className="border-0 py-3">Status</th>
                    <th className="border-0 py-3 pe-4 text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentJobs.map((job) => (
                    <tr key={job._id}>
                      <td className="ps-4 py-3">
                        <div>
                          <h6 className="mb-1 fw-semibold">{job.title}</h6>
                          <p className="text-muted small mb-0 text-truncate" style={{ maxWidth: '300px' }}>
                            {job.description}
                          </p>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className={`badge ${job.type === 'Internship' ? 'bg-primary' : 'bg-success'} bg-opacity-10 ${job.type === 'Internship' ? 'text-primary' : 'text-success'} px-3 py-2`}>
                          {job.type}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="fw-semibold">₹{job.stipend.toLocaleString()}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-muted">{job.duration}</span>
                      </td>
                      <td className="py-3">
                        <div className="d-flex align-items-center">
                          <i className="bi bi-people me-2 text-primary"></i>
                          <span className="fw-semibold">{job.applicationsCount}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className={`badge ${
                          job.status === 'Active' ? 'bg-success' :
                          job.status === 'Closed' ? 'bg-danger' :
                          'bg-secondary'
                        } text-white px-3 py-2`}>
                          <i className="bi bi-circle-fill me-1" style={{ fontSize: '8px' }}></i>
                          {job.status}
                        </span>
                      </td>
                      <td className="pe-4 py-3 text-end">
                        <Link
                          to={`/dashboard/applicants/${job._id}`}
                          className="btn btn-sm btn-outline-primary"
                        >
                          View Applicants
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-inbox text-muted mb-3" style={{ fontSize: '48px' }}></i>
              <p className="text-muted">No opportunities posted yet</p>
              <Link to="/dashboard/post-job" className="btn btn-primary mt-2">
                Post Your First Opportunity
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Action Cards Row */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="card-body p-4 text-white">
              <div className="d-flex align-items-start justify-content-between mb-3">
                <div>
                  <h5 className="fw-bold mb-2">Find Talented Freelancers</h5>
                  <p className="mb-0 opacity-90">
                    Browse skilled students available for project work. Connect directly with talent from your network.
                  </p>
                </div>
                <i className="bi bi-people fs-1 opacity-25"></i>
              </div>
              <div className="mt-4">
                <Link to="/dashboard/freelancers" className="btn btn-light px-4">
                  <i className="bi bi-search me-2"></i>
                  Browse Freelancers
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
            <div className="card-body p-4 text-white">
              <div className="d-flex align-items-start justify-content-between mb-3">
                <div>
                  <h5 className="fw-bold mb-2">Post New Opportunity</h5>
                  <p className="mb-0 opacity-90">
                    Create internship or freelance positions to connect with the next generation of talent.
                  </p>
                </div>
                <i className="bi bi-plus-circle fs-1 opacity-25"></i>
              </div>
              <div className="mt-4">
                <Link to="/dashboard/post-job" className="btn btn-light px-4">
                  <i className="bi bi-plus-circle me-2"></i>
                  Post Opportunity
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 py-4">
          <h4 className="mb-1 fw-bold">Quick Access</h4>
          <p className="text-muted small mb-0">Manage your recruitment activities</p>
        </div>
        <div className="card-body p-4">
          <div className="row g-3">
            <div className="col-md-4">
              <Link to="/dashboard/post-job" className="text-decoration-none">
                <div className="p-4 rounded-3 border h-100 hover-card">
                  <div className="d-flex align-items-center mb-3">
                    <div className="p-3 rounded-3 me-3" style={{ backgroundColor: '#667eea15' }}>
                      <i className="bi bi-plus-circle fs-4" style={{ color: '#667eea' }}></i>
                    </div>
                    <h6 className="mb-0 fw-semibold text-dark">Post Job</h6>
                  </div>
                  <p className="text-muted small mb-0">Create new opportunities</p>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/dashboard/my-jobs" className="text-decoration-none">
                <div className="p-4 rounded-3 border h-100 hover-card">
                  <div className="d-flex align-items-center mb-3">
                    <div className="p-3 rounded-3 me-3" style={{ backgroundColor: '#10b98115' }}>
                      <i className="bi bi-briefcase fs-4" style={{ color: '#10b981' }}></i>
                    </div>
                    <h6 className="mb-0 fw-semibold text-dark">My Jobs</h6>
                  </div>
                  <p className="text-muted small mb-0">Manage all postings</p>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/dashboard/chat" className="text-decoration-none">
                <div className="p-4 rounded-3 border h-100 hover-card">
                  <div className="d-flex align-items-center mb-3">
                    <div className="p-3 rounded-3 me-3" style={{ backgroundColor: '#3b82f615' }}>
                      <i className="bi bi-chat-dots fs-4" style={{ color: '#3b82f6' }}></i>
                    </div>
                    <h6 className="mb-0 fw-semibold text-dark">Messages</h6>
                  </div>
                  <p className="text-muted small mb-0">Chat with applicants</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-card {
          transition: all 0.3s ease;
        }
        .hover-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          border-color: #667eea !important;
        }
      `}</style>
    </div>
  );
};

export default AlumniDashboard;