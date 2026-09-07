import React, { useState } from 'react';

const USER_KEY = 'rythmix_username';
const PASS_KEY = 'rythmix_password';

interface LoginPageProps {
  onLoginSuccess: (username: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (mode === 'signup') {
        // Save new account
        localStorage.setItem(USER_KEY, username.trim());
        localStorage.setItem(PASS_KEY, password);
        onLoginSuccess(username.trim());
      } else {
        // Check stored credentials
        const storedUser = localStorage.getItem(USER_KEY);
        const storedPass = localStorage.getItem(PASS_KEY);
        if (storedUser && storedUser.toLowerCase() === username.trim().toLowerCase() && storedPass === password) {
          onLoginSuccess(storedUser);
        } else if (!storedUser) {
          setError('No account found. Please sign up first.');
        } else {
          setError('Incorrect username or password.');
        }
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="login-page">
      {/* Animated background orbs */}
      <div className="login-orb login-orb--1"></div>
      <div className="login-orb login-orb--2"></div>
      <div className="login-orb login-orb--3"></div>

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <svg className="login-logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13"></path>
            <circle cx="6" cy="18" r="3"></circle>
            <circle cx="18" cy="16" r="3"></circle>
          </svg>
          <span className="login-logo-text">Rythmix</span>
        </div>

        <h1 className="login-title">
          {mode === 'login' ? 'Welcome back 👋' : 'Create account 🎵'}
        </h1>
        <p className="login-subtitle">
          {mode === 'login'
            ? 'Sign in to your Tamil music world'
            : 'Join Rythmix and enjoy Tamil music'}
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label className="login-label" htmlFor="login-username">Username</label>
            <div className="login-input-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <input
                id="login-username"
                className="login-input"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>
          </div>

          <div className="login-field">
            <label className="login-label" htmlFor="login-password">Password</label>
            <div className="login-input-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <input
                id="login-password"
                className="login-input"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              />
            </div>
          </div>

          {error && (
            <div className="login-error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {error}
            </div>
          )}

          <button
            type="submit"
            className={`login-btn ${loading ? 'login-btn--loading' : ''}`}
            disabled={loading}
            id="login-submit-btn"
          >
            {loading ? (
              <span className="login-spinner"></span>
            ) : (
              mode === 'login' ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>

        <div className="login-switch">
          {mode === 'login' ? (
            <>Don't have an account?{' '}
              <button className="login-switch-btn" onClick={() => { setMode('signup'); setError(''); }} id="switch-to-signup">
                Sign Up
              </button>
            </>
          ) : (
            <>Already have an account?{' '}
              <button className="login-switch-btn" onClick={() => { setMode('login'); setError(''); }} id="switch-to-login">
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
