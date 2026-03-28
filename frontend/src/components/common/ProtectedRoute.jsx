import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children, roles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // Admin users are auto-approved, so skip the approval check for them
  if (user?.role !== 'admin' && !user?.isApproved) {
    return (
      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h2 className="display-6 fw-bold text-dark mb-4">Account Pending Approval</h2>
          <p className="text-muted">Your account is waiting for admin approval. Please check back later.</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;