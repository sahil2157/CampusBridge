import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skillsRequired: '',
    stipend: '',
    duration: '',
    location: 'Remote',
    type: 'Internship',
    deadline: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const submitData = {
        ...formData,
        skillsRequired: formData.skillsRequired.split(',').map(skill => skill.trim()),
        stipend: parseFloat(formData.stipend)
      };

      await api.post('/jobs', submitData);
      navigate('/dashboard/my-jobs');
    } catch (error) {
      console.error('Post job error:', error);
      setError(error.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          <div className="card shadow-lg border-0">
            {/* Header Section */}
            <div className="card-header bg-primary text-white py-4">
              <div className="d-flex align-items-center">
                <div className="bg-white bg-opacity-20 rounded-circle p-3 me-3">
                  <i className="bi bi-plus-circle-fill fs-3"></i>
                </div>
                <div>
                  <h2 className="card-title mb-1 fw-bold">Post a New Job</h2>
                  <p className="mb-0 opacity-75">Create an opportunity for students from your college</p>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="card-body p-4 p-lg-5">
              <form onSubmit={handleSubmit}>
                {/* Error Alert */}
                {error && (
                  <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    <div>{error}</div>
                  </div>
                )}

                {/* Basic Information Section */}
                <div className="mb-5">
                  <h4 className="fw-bold text-dark mb-4">
                    <i className="bi bi-info-circle me-2 text-primary"></i>
                    Basic Information
                  </h4>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-briefcase me-1"></i>
                        Job Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="form-control form-control-lg"
                        placeholder="e.g., Frontend Developer Intern"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-tag me-1"></i>
                        Job Type *
                      </label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="form-select form-control-lg"
                        required
                      >
                        <option value="Internship">
                          <i className="bi bi-mortarboard"></i> Internship
                        </option>
                        <option value="Freelance">
                          <i className="bi bi-laptop"></i> Freelance
                        </option>
                        <option value="Part-time">
                          <i className="bi bi-clock"></i> Part-time
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Compensation & Duration Section */}
                <div className="mb-5">
                  <h4 className="fw-bold text-dark mb-4">
                    <i className="bi bi-currency-rupee me-2 text-success"></i>
                    Compensation & Duration
                  </h4>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-cash-coin me-1"></i>
                        Stipend (₹) *
                      </label>
                      <div className="input-group input-group-lg">
                        <span className="input-group-text bg-success text-white">
                          <i className="bi bi-currency-rupee"></i>
                        </span>
                        <input
                          type="number"
                          name="stipend"
                          value={formData.stipend}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="10000"
                          min="0"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-hourglass-split me-1"></i>
                        Duration *
                      </label>
                      <input
                        type="text"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        className="form-control form-control-lg"
                        placeholder="e.g., 3 months, 6 weeks"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Work Details Section */}
                <div className="mb-5">
                  <h4 className="fw-bold text-dark mb-4">
                    <i className="bi bi-geo-alt me-2 text-info"></i>
                    Work Details
                  </h4>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-pin-map me-1"></i>
                        Location *
                      </label>
                      <select
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="form-select form-control-lg"
                        required
                      >
                        <option value="Remote">Remote</option>
                        <option value="On-site">On-site</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-calendar-event me-1"></i>
                        Application Deadline *
                      </label>
                      <input
                        type="date"
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleChange}
                        className="form-control form-control-lg"
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Job Description Section */}
                <div className="mb-5">
                  <h4 className="fw-bold text-dark mb-4">
                    <i className="bi bi-file-text me-2 text-warning"></i>
                    Job Description & Requirements
                  </h4>
                  
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-card-text me-1"></i>
                      Job Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={6}
                      className="form-control"
                      placeholder="Describe the job role, responsibilities, and what the candidate will learn..."
                      required
                    />
                    <div className="form-text">
                      <i className="bi bi-info-circle me-1"></i>
                      Provide a detailed description of the role, responsibilities, and learning opportunities.
                    </div>
                  </div>

                  <div>
                    <label className="form-label fw-semibold">
                      <i className="bi bi-tools me-1"></i>
                      Skills Required (comma separated) *
                    </label>
                    <input
                      type="text"
                      name="skillsRequired"
                      value={formData.skillsRequired}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      placeholder="React, Node.js, JavaScript, HTML, CSS"
                      required
                    />
                    <div className="form-text">
                      <i className="bi bi-lightbulb me-1"></i>
                      List the key skills needed for this position, separated by commas.
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex flex-column flex-md-row justify-content-end gap-3 pt-4 border-top">
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard/my-jobs')}
                    className="btn btn-outline-secondary btn-lg px-4"
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-lg px-4"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Posting...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        Post Job
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Help Section */}
          <div className="card mt-4 border-0 bg-light">
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-dark mb-3">
                <i className="bi bi-question-circle me-2 text-info"></i>
                Tips for Writing a Great Job Post
              </h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    </div>
                    <div className="flex-grow-1 ms-2">
                      <strong>Clear Title:</strong> Use specific job titles that clearly indicate the role and level.
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    </div>
                    <div className="flex-grow-1 ms-2">
                      <strong>Detailed Description:</strong> Include responsibilities, learning outcomes, and company culture.
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    </div>
                    <div className="flex-grow-1 ms-2">
                      <strong>Fair Compensation:</strong> Offer competitive stipends to attract quality candidates.
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    </div>
                    <div className="flex-grow-1 ms-2">
                      <strong>Realistic Skills:</strong> List only essential skills to avoid overwhelming students.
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

export default PostJob;