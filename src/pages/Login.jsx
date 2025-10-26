
import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/authCore';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await auth.login({ email, password });
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  const [showPassword, setShowPassword] = React.useState(false);
  const toggleShowPassword = () => setShowPassword(s => !s);
  const location = useLocation();

  return (
    <div className="auth-page-container">
      <div className="auth-form-card auth-card-large">
        <div className="auth-tabs">
          <Link to="/login" className={location.pathname === '/login' ? 'tab active' : 'tab'}>Sign in</Link>
          <Link to="/signup" className={location.pathname === '/signup' ? 'tab active' : 'tab'}>Register</Link>
        </div>
        <h2 className="auth-title">SIGN IN</h2>
        <p className="auth-sub">Sign in to continue to Furious One</p>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" className="auth-input" placeholder="you@example.com" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group password-wrapper">
            <label htmlFor="password">Password</label>
            <input id="password" className="auth-input" placeholder="Enter your password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="button" aria-label="toggle password" className="password-toggle" onClick={toggleShowPassword}>
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>
          <div className="auth-form-row">
            <button type="submit" className="auth-cta">SIGN IN</button>
            <Link to="#" className="forgot-link">Forgotten password?</Link>
          </div>
        </form>
        <p className="auth-switch-link">Don't have an account yet? <Link to="/signup" className="register-link">Register with F1</Link></p>
        <p className="auth-disclaimer">Demo auth: accounts and passwords are stored locally in your browser for demo purposes only. Do not use sensitive credentials.</p>
      </div>
    </div>
  );
}

export default Login;