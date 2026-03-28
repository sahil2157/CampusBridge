import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    secretKey: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordErrors, setPasswordErrors] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);
  const { loading, isAuthenticated } = useAuth();

  // Client-side password validation
  const validatePassword = (password) => {
    const errors = [];
    if (password.length < 8) {
      errors.push('At least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('One uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('One lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('One number');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('One special character');
    }
    return errors;
  };

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'password') {
      const errors = validatePassword(value);
      setPasswordErrors(errors);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation checks
    if (!formData.email.endsWith('@apsit.edu.in')) {
      setError('Only @apsit.edu.in email addresses are allowed');
      return;
    }
    
    const errors = validatePassword(formData.password);
    if (errors.length > 0) {
      setError('Password does not meet requirements');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.secretKey || formData.secretKey.trim() === '') {
      setError('Admin secret key is required');
      return;
    }

    try {
      const response = await api.post('/auth/admin-register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        secretKey: formData.secretKey
      });
      
      setSuccess(response.data.message || 'Admin account created successfully! You can now log in.');
      setFormData({ 
        name: '', 
        email: '', 
        password: '', 
        confirmPassword: '', 
        secretKey: '' 
      });
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Admin registration failed.');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <i className="bi bi-shield-lock-fill text-danger" style={{ fontSize: '3rem' }}></i>
                  </div>
                  <h2 className="h3 fw-bold text-dark">Admin Registration</h2>
                  <p className="text-danger small fw-bold mb-0">RESTRICTED ACCESS</p>
                  <p className="text-muted small">Authorized Personnel Only</p>
                </div>

                <form onSubmit={handleSubmit}>
                  {error && (
                    <div className="alert alert-danger" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}
                  
                  {success && (
                    <div className="alert alert-success" role="alert">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      {success}
                    </div>
                  )}

                  {/* Secret Key Field - First for Security */}
                  <div className="mb-4">
                    <label htmlFor="secretKey" className="form-label fw-bold">
                      <i className="bi bi-key-fill text-danger me-2"></i>
                      Admin Secret Key
                    </label>
                    <div className="input-group">
                      <input
                        id="secretKey"
                        name="secretKey"
                        type={showSecretKey ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Enter admin secret key"
                        value={formData.secretKey}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowSecretKey(!showSecretKey)}
                      >
                        <i className={`bi ${showSecretKey ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                      </button>
                    </div>
                    <small className="text-muted">Contact system administrator for secret key</small>
                  </div>

                  <hr className="my-4" />

                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="Admin Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">APSIT Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="admin@apsit.edu.in"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <small className="text-muted">Must be @apsit.edu.in email</small>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <div className="input-group">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                      </button>
                    </div>
                    {formData.password && (
                      <div className="mt-2">
                        <small className="text-muted d-block mb-1">Password requirements:</small>
                        {passwordErrors.length > 0 ? (
                          <ul className="list-unstyled mb-0">
                            {passwordErrors.map((err, idx) => (
                              <li key={idx} className="text-danger small">
                                <i className="bi bi-x-circle me-1"></i>{err}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <small className="text-success">
                            <i className="bi bi-check-circle me-1"></i>
                            Password meets all requirements
                          </small>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      className="form-control"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || passwordErrors.length > 0}
                    className="btn btn-danger w-100 py-3 fw-bold"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Creating Admin Account...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-shield-check me-2"></i>
                        Create Admin Account
                      </>
                    )}
                  </button>
                </form>

                <div className="text-center mt-4">
                  <Link to="/login" className="text-primary text-decoration-none">
                    <i className="bi bi-arrow-left me-1"></i>
                    Back to Sign in
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="alert alert-warning mt-3 shadow-sm">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              <strong>SECURITY NOTICE:</strong> This page is for initial administrative setup only. 
              Unauthorized access attempts are logged and monitored.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;