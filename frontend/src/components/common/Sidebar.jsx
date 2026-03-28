import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'student':
        return [
          { name: 'Dashboard', path: '/dashboard', icon: 'bi-house-door' },
          { name: 'My Profile', path: '/dashboard/profile', icon: 'bi-person' },
          { name: 'Browse Jobs', path: '/dashboard/jobs', icon: 'bi-briefcase' },
          { name: 'My Applications', path: '/dashboard/applications', icon: 'bi-file-text' },
          { name: 'Messages', path: '/dashboard/chat', icon: 'bi-chat-dots' }
          // Removed freelancers link from student sidebar
        ];
      case 'alumni':
        return [
          { name: 'Dashboard', path: '/dashboard', icon: 'bi-house-door' },
          { name: 'My Profile', path: '/dashboard/profile', icon: 'bi-person' },
          { name: 'Post Job', path: '/dashboard/post-job', icon: 'bi-plus-circle' },
          { name: 'My Jobs', path: '/dashboard/my-jobs', icon: 'bi-briefcase' },
          { name: 'Find Freelancers', path: '/dashboard/freelancers', icon: 'bi-people' }, // Alumni-only
          { name: 'Messages', path: '/dashboard/chat', icon: 'bi-chat-dots' }
        ];
      case 'admin':
        return [
          { name: 'Dashboard', path: '/dashboard', icon: 'bi-house-door' },
          { name: 'User Verification', path: '/dashboard/verify-users', icon: 'bi-check-circle' },
          { name: 'Manage Users', path: '/dashboard/manage-users', icon: 'bi-people' },
          { name: 'Platform Stats', path: '/dashboard/stats', icon: 'bi-graph-up' }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white shadow-sm" style={{ width: '250px', minHeight: '100vh' }}>
      <div className="p-4">
        <h5 className="fw-semibold text-secondary text-capitalize mb-0">
          {user?.role} Panel
        </h5>
      </div>
      <nav className="mt-3">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`d-flex align-items-center px-4 py-3 text-decoration-none border-end border-4 ${
              location.pathname === item.path
                ? 'bg-primary bg-opacity-10 text-primary border-primary fw-medium'
                : 'text-secondary border-transparent'
            }`}
            style={{
              transition: 'all 0.2s ease',
              borderColor: location.pathname === item.path ? 'var(--bs-primary)' : 'transparent'
            }}
            onMouseEnter={(e) => {
              if (location.pathname !== item.path) {
                e.target.style.backgroundColor = 'var(--bs-light)';
              }
            }}
            onMouseLeave={(e) => {
              if (location.pathname !== item.path) {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
          >
            <i className={`${item.icon} me-3`}></i>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;