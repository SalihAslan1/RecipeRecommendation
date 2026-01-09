import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaHatWizard,
  FaEnvelope,
  FaLock,
  FaUtensils,
  FaExclamationTriangle,
  FaSpinner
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

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1200));

      if (formData.email && formData.password) {
        onLogin({
          email: formData.email,
          name: formData.email.split('@')[0]
        });
      } else {
        throw new Error('Please fill in all fields');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during login');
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
          <h2 className="auth-title">Welcome Chef</h2>
          <p className="auth-subtitle">Sign in to discover delicious recipes</p>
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
                placeholder="••••••••"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-spinner">
                <FaSpinner className="spinner" />
                Entering the kitchen...
              </span>
            ) : (
              <span>
                <FaUtensils style={{ marginRight: '0.5rem' }} />
                Enter Kitchen
              </span>
            )}
          </button>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="auth-links">
            <p>Don't have an account yet?</p>
            <Link to="/register" className="auth-link">
              Become a Chef
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;