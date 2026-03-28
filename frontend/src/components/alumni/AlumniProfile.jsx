import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

const getApiUrl = () => {
  return window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
};

const AlumniProfile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [companyData, setCompanyData] = useState({
    companyName: '',
    designation: '',
    industry: '',
    companySize: '',
    companyWebsite: '',
    companyDescription: '',
    location: '',
    phone: '',
    linkedin: '',
    bio: ''
  });

  const [files, setFiles] = useState({
    profilePicture: null,
    companyLogo: null
  });

  useEffect(() => {
    if (user) {
      setCompanyData({
        companyName: user.companyName || '',
        designation: user.designation || '',
        industry: user.industry || '',
        companySize: user.companySize || '',
        companyWebsite: user.companyWebsite || '',
        companyDescription: user.companyDescription || '',
        location: user.location || '',
        phone: user.phone || '',
        linkedin: user.linkedin || '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  // ADDED: Enhanced handleSubmit with detailed logging
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const submitData = new FormData();
      
      // Log what data we have BEFORE adding to FormData
      console.log('=== Data to Send ===');
      console.log('companyData:', companyData);
      console.log('files:', files);
      console.log('===================');
      
      // Add all text fields
      Object.keys(companyData).forEach(key => {
        if (companyData[key]) {
          console.log(`Adding text field: ${key} = ${companyData[key]}`);
          submitData.append(key, companyData[key]);
        }
      });

      // Add files if selected
      if (files.profilePicture) {
        console.log('Adding profilePicture FILE:', {
          name: files.profilePicture.name,
          type: files.profilePicture.type,
          size: files.profilePicture.size
        });
        submitData.append('profilePicture', files.profilePicture);
      }
      
      if (files.companyLogo) {
        console.log('Adding companyLogo FILE:', {
          name: files.companyLogo.name,
          type: files.companyLogo.type,
          size: files.companyLogo.size
        });
        submitData.append('companyLogo', files.companyLogo);
      }

      // Debug: Log FINAL FormData contents
      console.log('=== FINAL FormData Contents ===');
      let fileCount = 0;
      let textCount = 0;
      for (let pair of submitData.entries()) {
        if (pair[1] instanceof File) {
          fileCount++;
          console.log(`FILE: ${pair[0]} ->`, pair[1].name, pair[1].type, pair[1].size, 'bytes');
        } else {
          textCount++;
          console.log(`TEXT: ${pair[0]} ->`, pair[1]);
        }
      }
      console.log(`Total: ${fileCount} files, ${textCount} text fields`);
      console.log('================================');

      // API call
      const response = await api.put('/users/profile', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      console.log('Success response:', response.data);
      setSuccess('Profile updated successfully!');
      if (response.data.user) updateUser(response.data.user);
      
      // Clear file inputs after successful upload
      setFiles({ profilePicture: null, companyLogo: null });
    } catch (error) {
      console.error('=== ERROR DETAILS ===');
      console.error('Full error:', error);
      console.error('Response data:', error.response?.data);
      console.error('Response status:', error.response?.status);
      console.error('Response headers:', error.response?.headers);
      console.error('====================');
      setError(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };
  // END of enhanced handleSubmit

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    return `${getApiUrl()}/${imagePath}`;
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          {/* Header Card */}
          <div className="card shadow-lg border-0 mb-4 overflow-hidden">
            <div className="position-relative">
              <div className="bg-gradient-header p-5">
                <div className="row align-items-center">
                  <div className="col-auto">
                    <div className="position-relative">
                      <img
                        className="rounded-circle border border-4 border-white shadow-lg"
                        src={user.profilePicture ? getImageUrl(user.profilePicture) : 'https://via.placeholder.com/100'}
                        alt="Profile"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                      <div className="position-absolute bottom-0 end-0">
                        <span className="badge bg-success rounded-circle p-2">
                          <i className="bi bi-check-lg"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col text-white">
                    <h2 className="mb-1 fw-bold">{user.name}</h2>
                    <p className="mb-1 opacity-90">
                      <i className="bi bi-envelope me-2"></i>{user.email}
                    </p>
                    {user.companyName && (
                      <p className="mb-0 opacity-90">
                        <i className="bi bi-building me-2"></i>
                        {user.designation} at {user.companyName}
                      </p>
                    )}
                  </div>
                  <div className="col-auto">
                    <div className="text-white text-center">
                      <div className="mb-2">
                        <i className="bi bi-star-fill me-1"></i>
                        <span className="fs-4 fw-bold">
                          {user.averageRating ? user.averageRating.toFixed(1) : 'N/A'}
                        </span>
                      </div>
                      <small className="opacity-75">Rating</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <div className="alert alert-danger alert-dismissible fade show shadow-sm">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
              <button type="button" className="btn-close" onClick={() => setError('')}></button>
            </div>
          )}

          {success && (
            <div className="alert alert-success alert-dismissible fade show shadow-sm">
              <i className="bi bi-check-circle-fill me-2"></i>
              {success}
              <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
            </div>
          )}

          {/* Main Profile Form */}
          <div className="card shadow-lg border-0">
            <div className="card-header bg-white border-bottom py-3">
              <div className="d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                  <i className="bi bi-building text-primary fs-4"></i>
                </div>
                <div>
                  <h4 className="mb-1 fw-bold">Company & Professional Information</h4>
                  <p className="mb-0 text-muted small">Complete your profile to attract quality talent</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="card-body p-4 p-lg-5">
              <div className="row g-4">
                {/* Profile & Company Logo Upload Section */}
                <div className="col-12">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="text-center p-4 border rounded-3 bg-light">
                        <label className="form-label fw-semibold mb-3">
                          
                        </label>
                        <div className="d-inline-block position-relative mb-3">
                          <img
                            className="rounded-circle border border-3 shadow"
                            src={user.profilePicture ? getImageUrl(user.profilePicture) : 'https://via.placeholder.com/150'}
                            alt="Profile"
                            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                          />
                        </div>
                        <div>
                          <label className="btn btn-primary btn-sm">
                            <i className="bi bi-camera me-2"></i>Change Picture
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => setFiles({...files, profilePicture: e.target.files[0]})}
                              className="d-none"
                            />
                          </label>
                          {files.profilePicture && (
                            <div className="mt-2">
                              <small className="text-success">
                                <i className="bi bi-check-circle me-1"></i>
                                New image selected
                              </small>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="text-center p-4 border rounded-3 bg-light">
                        <label className="form-label fw-semibold mb-3">
                          
                        </label>
                        <div className="d-inline-block position-relative mb-3">
                          <img
                            className="rounded border border-3 shadow"
                            src={user.companyLogo ? getImageUrl(user.companyLogo) : 'https://via.placeholder.com/150'}
                            alt="Company Logo"
                            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                          />
                        </div>
                        <div>
                          <label className="btn btn-success btn-sm">
                            <i className="bi bi-upload me-2"></i>Upload Logo
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => setFiles({...files, companyLogo: e.target.files[0]})}
                              className="d-none"
                            />
                          </label>
                          {files.companyLogo && (
                            <div className="mt-2">
                              <small className="text-success">
                                <i className="bi bi-check-circle me-1"></i>
                                New logo selected
                              </small>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="col-12">
                  <hr className="my-2" />
                </div>

                {/* Basic Information */}
                <div className="col-12">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-person-badge me-2 text-primary"></i>
                    Basic Information
                  </h5>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={user.name}
                    disabled
                  />
                  <small className="text-muted">Contact support to change your name</small>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Email Address <span className="text-danger">*</span>
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    value={user.email}
                    disabled
                  />
                  <small className="text-muted">Your registered email</small>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Phone Number
                  </label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text">
                      <i className="bi bi-telephone"></i>
                    </span>
                    <input
                      type="tel"
                      className="form-control"
                      value={companyData.phone}
                      onChange={(e) => setCompanyData({...companyData, phone: e.target.value})}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    LinkedIn Profile
                  </label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text">
                      <i className="bi bi-linkedin"></i>
                    </span>
                    <input
                      type="url"
                      className="form-control"
                      value={companyData.linkedin}
                      onChange={(e) => setCompanyData({...companyData, linkedin: e.target.value})}
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Personal Bio</label>
                  <textarea
                    className="form-control form-control-lg"
                    rows={3}
                    value={companyData.bio}
                    onChange={(e) => setCompanyData({...companyData, bio: e.target.value})}
                    placeholder="Tell students about yourself and your experience..."
                    maxLength="300"
                  />
                  <div className="d-flex justify-content-between mt-1">
                    <small className="text-muted">Help students understand who they'll be working with</small>
                    <small className="text-muted">{companyData.bio.length}/300</small>
                  </div>
                </div>

                {/* Divider */}
                <div className="col-12">
                  <hr className="my-2" />
                </div>

                {/* Company Information */}
                <div className="col-12">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-building me-2 text-success"></i>
                    Company Information
                  </h5>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Company Name <span className="text-danger">*</span>
                  </label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text">
                      <i className="bi bi-building"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      value={companyData.companyName}
                      onChange={(e) => setCompanyData({...companyData, companyName: e.target.value})}
                      placeholder="Acme Corporation"
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Your Designation <span className="text-danger">*</span>
                  </label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text">
                      <i className="bi bi-person-badge"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      value={companyData.designation}
                      onChange={(e) => setCompanyData({...companyData, designation: e.target.value})}
                      placeholder="HR Manager, Founder, CTO, etc."
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Industry <span className="text-danger">*</span>
                  </label>
                  <select
                    className="form-select form-select-lg"
                    value={companyData.industry}
                    onChange={(e) => setCompanyData({...companyData, industry: e.target.value})}
                    required
                  >
                    <option value="">Select Industry</option>
                    <option value="Technology">Technology</option>
                    <option value="Finance">Finance</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Marketing & Advertising">Marketing & Advertising</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Retail">Retail</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Company Size</label>
                  <select
                    className="form-select form-select-lg"
                    value={companyData.companySize}
                    onChange={(e) => setCompanyData({...companyData, companySize: e.target.value})}
                  >
                    <option value="">Select Size</option>
                    <option value="1-10">1-10 employees (Startup)</option>
                    <option value="11-50">11-50 employees (Small)</option>
                    <option value="51-200">51-200 employees (Medium)</option>
                    <option value="201-500">201-500 employees (Large)</option>
                    <option value="500+">500+ employees (Enterprise)</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Location</label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text">
                      <i className="bi bi-geo-alt"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      value={companyData.location}
                      onChange={(e) => setCompanyData({...companyData, location: e.target.value})}
                      placeholder="City, State, Country"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Company Website</label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text">
                      <i className="bi bi-globe"></i>
                    </span>
                    <input
                      type="url"
                      className="form-control"
                      value={companyData.companyWebsite}
                      onChange={(e) => setCompanyData({...companyData, companyWebsite: e.target.value})}
                      placeholder="https://www.example.com"
                    />
                  </div>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Company Description</label>
                  <textarea
                    className="form-control form-control-lg"
                    rows={5}
                    value={companyData.companyDescription}
                    onChange={(e) => setCompanyData({...companyData, companyDescription: e.target.value})}
                    placeholder="Describe your company, its mission, culture, and what makes it a great place to work..."
                    maxLength="1000"
                  />
                  <div className="d-flex justify-content-between mt-1">
                    <small className="text-muted">
                      Help students understand your company culture and opportunities
                    </small>
                    <small className="text-muted">{companyData.companyDescription.length}/1000</small>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="col-12">
                  <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                    <div className="text-muted small">
                      <i className="bi bi-info-circle me-1"></i>
                      All changes will be saved to your profile
                    </div>
                    <button 
                      type="submit" 
                      disabled={loading} 
                      className="btn btn-primary btn-lg px-5"
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving Changes...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-2"></i>
                          Save Profile
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        .bg-gradient-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .form-control:focus,
        .form-select:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.25rem rgba(102, 126, 234, 0.25);
        }

        .input-group-text {
          background-color: #f8f9fa;
          border-right: none;
        }

        .input-group .form-control,
        .input-group .form-select {
          border-left: none;
        }

        .input-group:focus-within .input-group-text {
          border-color: #667eea;
        }

        .card {
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default AlumniProfile;