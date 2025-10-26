import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/authCore';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import countryCodeMapping from '../countryCodeMapping';
import './Auth.css';

function Signup(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');
  const auth = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try{
      await auth.signup({ email, password, displayName: name });
      nav('/');
    }catch(err){
      setError(err.message || 'Signup failed');
    }
  };

  const [showPassword, setShowPassword] = React.useState(false);
  const toggleShowPassword = () => setShowPassword(s => !s);
  const location = useLocation();

  return (
    <div className="auth-page-container">
      <div className="auth-form-card auth-card-large">
        <div className="auth-tabs">
          <Link to="/login" className={location.pathname === '/login' ? 'tab' : 'tab'}>Sign in</Link>
          <Link to="/signup" className={location.pathname === '/signup' ? 'tab active' : 'tab'}>Register</Link>
        </div>
        <h2 className="auth-title">CREATE ACCOUNT</h2>
        <p className="auth-sub">Join Furious One — quick demo signup</p>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={submit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input className="auth-input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" required/>
          </div>
          <div className="form-row two-col">
            <div className="form-group">
              <label>First name</label>
              <input className="auth-input" value={name} onChange={e=>setName(e.target.value)} placeholder="First name" />
            </div>
            <div className="form-group">
              <label>Last name</label>
              <input className="auth-input" placeholder="Last name" />
            </div>
          </div>
          <div className="form-row two-col">
            <div className="form-group">
              <label>Date of birth</label>
              <input className="auth-input" placeholder="DD/MM/YYYY" />
            </div>
            <div className="form-group">
              <label>Country of residence</label>
              <select className="auth-input" value={country} onChange={e => setCountry(e.target.value)}>
                <option value="">Select</option>
                {Object.keys(countryCodeMapping).sort().map(cn => (
                  <option key={cn} value={cn}>{cn}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-group password-wrapper">
            <label>Password</label>
            <input className="auth-input" value={password} onChange={e=>setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} placeholder="Choose a password" required minLength={4} />
            <button type="button" aria-label="toggle password" className="password-toggle" onClick={toggleShowPassword}><FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} /></button>
            <div className="password-rules">Password must contain: Uppercase, Lowercase, Number, 8-30 characters</div>
          </div>
          <div className="form-group checkbox-group">
            <label className="checkbox"><input type="checkbox" /> I want to receive emails and other marketing communications from F1®</label>
          </div>
          <button className="auth-cta" type="submit">Create account</button>
        </form>
        <p className="auth-switch-link">Already have an account? <Link to="/login">Sign in</Link></p>
        <p className="auth-disclaimer">Demo auth: accounts and passwords are stored locally in your browser for demo purposes only. Do not use sensitive credentials.</p>
      </div>
    </div>
  );
}

export default Signup;
