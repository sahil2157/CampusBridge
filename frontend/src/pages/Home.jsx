import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import heroImage from "../assets/bg.jpeg";

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <section
        className="position-relative d-flex align-items-center text-white"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        ></div>
        <div className="container position-relative text-center py-5">
          <h1 className="display-3 fw-bold mb-4">
            Welcome to <span className="text-primary">AlumniLink</span>
          </h1>
          <p className="lead mx-auto mb-4" style={{ maxWidth: "600px" }}>
            Connecting college students with alumni Internship. Build your career,
            find talented freelancers, and grow within your trusted college
            network.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="btn btn-primary btn-lg px-4 py-3"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="btn btn-primary btn-lg px-4 py-3"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="btn btn-outline-primary btn-lg px-4 py-3"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* About Section as Cards */}
      <section className="container py-5">
        <h2 className="display-5 fw-bold text-center mb-5">
          About AlumniLink
        </h2>
        <p
          className="text-muted text-center mx-auto mb-5"
          style={{ maxWidth: "800px" }}
        >
          Connecting student freelancers, AlumniLink is your bridge between
          talent and opportunity with alumni startups, professors, NGOs, and
          peers for real-world projects.
          <br />
          <br />
          Whether you need a developer, designer, or content creator, you'll
          find them right here in your college network.
        </p>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0 text-center p-4 hover-scale">
              <div className="display-4 mb-3">🚀</div>
              <h5 className="fw-bold mb-3">Launch Your Career</h5>
              <p className="text-muted">
                Work on real projects and build your portfolio while still in
                college.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0 text-center p-4 hover-scale">
              <div className="display-4 mb-3">🤝</div>
              <h5 className="fw-bold mb-3">Strong Connections</h5>
              <p className="text-muted">
                Collaborate with peers, professors, and alumni for mutual
                growth.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0 text-center p-4 hover-scale">
              <div className="display-4 mb-3">📚</div>
              <h5 className="fw-bold mb-3">Skill Growth</h5>
              <p className="text-muted">
                Gain practical experience beyond textbooks and classroom
                lectures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Optional CSS for hover effect */}
      <style jsx>{`
        .hover-scale {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-scale:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }
      `}</style>

      {/* How It Works */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        }}
      >
        <div className="container">
          <h2 className="display-5 fw-bold text-center mb-5 text-white">
            How AlumniLink Works
          </h2>
          <div className="row g-4 text-center">
            {/* Step 1 */}
            <div className="col-md-4">
              <div className="work-card card h-100 border shadow p-4 d-flex align-items-center">
                <div className="step-circle mb-3">1</div>
                <h5 className="fw-bold mt-2 text-white">Register</h5>
                <p className="text-white">
                  Create your student or alumni account to get started.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="col-md-4">
              <div className="work-card card h-100 border shadow p-4 d-flex align-items-center">
                <div className="step-circle mb-3" style={{ color: "#4a00e0" }}>
                  2
                </div>
                <h5 className="fw-bold mt-2 text-white">Connect</h5>
                <p className="text-white">
                  Students showcase skills, alumni post opportunities.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="col-md-4">
              <div className="work-card card h-100 border shadow p-4 d-flex align-items-center">
                <div className="step-circle mb-3" style={{ color: "#1a1aff" }}>
                  3
                </div>
                <h5 className="fw-bold mt-2 text-white">Collaborate</h5>
                <p className="text-white">
                  Work together on real projects and grow together.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Inline CSS for Hover Effect */}
        <style>
          {`
      .work-card {
        background-color: rgba(255, 255, 255, 0.15);
        border-color: rgba(255, 255, 255, 0.5);
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
        cursor: pointer;
      }

      .work-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        background-color: rgba(255, 255, 255, 0.25);
      }

      .step-circle {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background-color: #fff;
        color: #6a11cb;
        font-size: 1.5rem;
        display: flex;
        justify-content: center;
        align-items: center;
        font-weight: bold;
        transition: all 0.3s ease;
      }

      .work-card:hover .step-circle {
        transform: scale(1.2);
      }
    `}
        </style>
      </section>

      {/* Platform Stats */}
      <section className="py-5" style={{ backgroundColor: "#f0f4f8" }}>
        <div className="container text-center">
          <h2 className="display-5 fw-bold mb-5">Our Impact</h2>
          <div className="row g-4 justify-content-center">
            {/* Students Registered */}
            <div className="col-md-3">
              <div
                className="card h-100 border-0 shadow-lg p-4 stat-card"
                style={{
                  background: "#fff",
                  color: "#0059ff",
                  borderRadius: "15px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <h3 className="fw-bold display-4">500+</h3>
                <p>Students Registered</p>
              </div>
            </div>

            {/* Alumni Startups */}
            <div className="col-md-3">
              <div
                className="card h-100 border-0 shadow-lg p-4 stat-card"
                style={{
                  background: "#fff",
                  color: "#0059ff",
                  borderRadius: "15px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <h3 className="fw-bold display-4">200+</h3>
                <p>Alumni Internship</p>
              </div>
            </div>

            {/* Projects Completed */}
            <div className="col-md-3">
              <div
                className="card h-100 border-0 shadow-lg p-4 stat-card"
                style={{
                  background: "#fff",
                  color: "#0059ff",
                  borderRadius: "15px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <h3 className="fw-bold display-4">1,000+</h3>
                <p>Projects Completed</p>
              </div>
            </div>

            {/* Success Rate */}
            <div className="col-md-3">
              <div
                className="card h-100 border-0 shadow-lg p-4 stat-card"
                style={{
                  background: "#fff",
                  color: "#0059ff",
                  borderRadius: "15px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <h3 className="fw-bold display-4">98%</h3>
                <p>Success Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inline CSS for Hover Effect */}
        <style>
          {`
      .stat-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 15px 30px rgba(0, 89, 255, 0.3);
      }
    `}
        </style>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1">
            &copy; {new Date().getFullYear()} AlumniLink. All rights
            reserved.
          </p>
          <div>
            <Link to="/about" className="text-white mx-2">
              About
            </Link>
            <Link to="/contact" className="text-white mx-2">
              Contact
            </Link>
            <Link to="/privacy" className="text-white mx-2">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
