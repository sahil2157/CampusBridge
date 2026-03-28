import React, { useState } from 'react';
import { api } from '../../utils/api';

const ApplicationForm = ({ job, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    coverLetter: '',
    portfolio: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.post('/applications', {
        jobId: job._id,
        ...formData
      });

      onSuccess();
    } catch (error) {
      console.error('Application error:', error);
      setError(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          {/* Modal Header */}
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">
              <i className="bi bi-briefcase-fill me-2"></i>
              Apply for {job.title}
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            {/* Job Info Card */}
            <div className="card mb-4 border-primary">
              <div className="card-body">
                <h6 className="card-title text-primary">
                  <i className="bi bi-info-circle-fill me-2"></i>
                  Position Details
                </h6>
                <p className="card-text mb-1">
                  <strong>Company:</strong> {job.company || 'N/A'}
                </p>
                <p className="card-text mb-1">
                  <strong>Location:</strong> {job.location || 'N/A'}
                </p>
                <p className="card-text mb-0">
                  <strong>Type:</strong> {job.type || 'N/A'}
                </p>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="alert alert-danger d-flex align-items-center" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                <div>{error}</div>
              </div>
            )}

            {/* Application Form */}
            <form onSubmit={handleSubmit} className={`needs-validation ${validated ? 'was-validated' : ''}`} noValidate>
              {/* Cover Letter */}
              <div className="mb-4">
                <label htmlFor="coverLetter" className="form-label fw-bold">
                  <i className="bi bi-file-text me-2"></i>
                  Cover Letter <span className="text-danger">*</span>
                </label>
                <textarea
                  id="coverLetter"
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows={6}
                  className="form-control"
                  placeholder="Explain why you're interested in this position and how you can contribute to the team..."
                  required
                />
                <div className="invalid-feedback">
                  Please provide a cover letter.
                </div>
                <div className="form-text">
                  <i className="bi bi-lightbulb me-1"></i>
                  Tip: Highlight your relevant experience and enthusiasm for the role.
                </div>
              </div>

              {/* Portfolio URL */}
              <div className="mb-4">
                <label htmlFor="portfolio" className="form-label fw-bold">
                  <i className="bi bi-link-45deg me-2"></i>
                  Portfolio URL <span className="text-muted">(optional)</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-globe"></i>
                  </span>
                  <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://your-portfolio.com"
                  />
                  <div className="invalid-feedback">
                    Please provide a valid URL.
                  </div>
                </div>
                <div className="form-text">
                  <i className="bi bi-info-circle me-1"></i>
                  Share your work samples, GitHub profile, or personal website.
                </div>
              </div>

              {/* Character Counter for Cover Letter */}
              <div className="mb-3">
                <small className="text-muted">
                  Cover Letter: {formData.coverLetter.length} characters
                  {formData.coverLetter.length < 100 && (
                    <span className="text-warning ms-2">
                      <i className="bi bi-exclamation-circle"></i>
                      Consider writing a more detailed cover letter
                    </span>
                  )}
                </small>
              </div>
            </form>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer bg-light">
            <button 
              type="button" 
              className="btn btn-outline-secondary"
              onClick={onClose}
              disabled={loading}
            >
              <i className="bi bi-x-circle me-2"></i>
              Cancel
            </button>
            <button 
              type="submit"
              onClick={handleSubmit}
              disabled={loading || !formData.coverLetter.trim()}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Submitting...
                </>
              ) : (
                <>
                  <i className="bi bi-send me-2"></i>
                  Submit Application
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;