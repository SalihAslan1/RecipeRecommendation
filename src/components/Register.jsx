import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaHatWizard,
  FaUser,
  FaEnvelope,
  FaLock,
  FaLockOpen,
  FaExclamationTriangle,
  FaSpinner,
  FaUtensils
} from 'react-icons/fa';

// Particle Effect Component
function ParticleEffect() {
  const particles = Array.from({ length: 30 }, (_, i) => (
    <div
      key={i}
      className="particle"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 4}s`,
        animationDuration: `${4 + Math.random() * 2}s`,
      }}
    />
  ));

  return <div className="particle-container">{particles}</div>;
}

function Register({ onRegister }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!formData.name || !formData.email || !formData.password) {
        throw new Error('Please fill in all fields');
      }

      if (formData.password !== formData.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      if (formData.password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }

      await new Promise(resolve => setTimeout(resolve, 1500));

      onRegister({
        name: formData.name,
        email: formData.email
      });
    } catch (err) {
      setError(err.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-container">
      <ParticleEffect />
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">
            <FaHatWizard />
          </div>
          <h2 className="auth-title">Become a Chef</h2>
          <p className="auth-subtitle">Join our kitchen family</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="auth-error">
              <FaExclamationTriangle className="error-icon" />
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">
              <FaUser className="label-icon" />
              Your Name
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input auth-input"
                placeholder="Your Name"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaEnvelope className="label-icon" />
              Email Address
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input auth-input"
                placeholder="example@email.com"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLock className="label-icon" />
              Password
            </label>
            <div className="input-wrapper">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input auth-input"
                placeholder="At least 6 characters"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLockOpen className="label-icon" />
              Confirm Password
            </label>
            <div className="input-wrapper">
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="form-input auth-input"
                placeholder="Re-enter your password"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <button
            type="submit"
            className="auth-submit-btn register-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-spinner">
                <FaSpinner className="spinner" />
                Creating chef account...
              </span>
            ) : (
              <span>
                <FaHatWizard style={{ marginRight: '0.5rem' }} />
                Start Your Journey
              </span>
            )}
          </button>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="auth-links">
            <p>Already have an account?</p>
            <Link to="/login" className="auth-link">
              <FaUtensils style={{ marginRight: '0.25rem' }} />
              Enter Kitchen
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;