import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/common/Sidebar';
import LoadingSpinner from '../components/common/LoadingSpinner';

// Student Components
import StudentDashboard from '../components/student/StudentDashboard';
import StudentProfile from '../components/student/StudentProfile';
import JobList from '../components/student/JobList';
import MyApplications from '../components/student/MyApplications';

// Alumni Components
import AlumniDashboard from '../components/alumni/AlumniDashboard';
import PostJob from '../components/alumni/PostJob';
import MyJobs from '../components/alumni/MyJobs';
import Applicants from '../components/alumni/Applicants';
import BrowseFreelancers from '../components/alumni/BrowseFreelancers';
import AlumniProfile from '../components/alumni/AlumniProfile';

// Admin Components
import AdminDashboard from '../components/admin/AdminDashboard';
import UserVerification from '../components/admin/UserVerification';
import ManageUsers from '../components/admin/ManageUsers';

// Common Components
import ChatSystem from '../components/chat/ChatSystem';

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <div>Error: No user data available</div>;
  }

  const renderRoutes = () => {
    switch (user.role) {
      case 'student':
        return (
          <Routes>
            <Route path="/" element={<StudentDashboard />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/jobs" element={<JobList />} />
            <Route path="/applications" element={<MyApplications />} />
            <Route path="/chat" element={<ChatSystem />} />
            {/* Removed /freelancers route from students */}
          </Routes>
        );
      case 'alumni':
        return (
          <Routes>
            <Route path="/" element={<AlumniDashboard />} />
            <Route path="/profile" element={<AlumniProfile />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/my-jobs" element={<MyJobs />} />
            <Route path="/applicants/:jobId" element={<Applicants />} />
            <Route path="/freelancers" element={<BrowseFreelancers />} />
            <Route path="/chat/:userId?" element={<ChatSystem />} />
          </Routes>
        );
      case 'admin':
        return (
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/verify-users" element={<UserVerification />} />
            <Route path="/manage-users" element={<ManageUsers />} />
            <Route path="/stats" element={<AdminDashboard />} />
          </Routes>
        );
      default:
        return <div>Invalid user role: {user.role}</div>;
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4 bg-light min-vh-100">
        {renderRoutes()}
      </div>
    </div>
  );
};

export default Dashboard;