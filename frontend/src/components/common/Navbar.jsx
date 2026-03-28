import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          <h1 className="h4 fw-bold text-primary mb-0">AlumniLink</h1>
        </Link>

        <div className="d-flex align-items-center">
          {isAuthenticated ? (
            <div className="d-flex align-items-center gap-3">
              <Link
                to="/dashboard"
                className="btn btn-outline-primary btn-sm"
              >
                Dashboard
              </Link>
              <span className="text-muted small">
                Welcome, {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="btn btn-danger btn-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link
                to="/login"
                className="btn btn-outline-primary btn-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-primary btn-sm"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
