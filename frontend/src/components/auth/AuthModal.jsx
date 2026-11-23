import { useState, useEffect } from 'react';
import '../../Styles/AuthModal.css';

export default function AuthModal({ isOpen, initialMode = 'login', onClose, onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState('buyer');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode, isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === 'register') {
      if (!formData.fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    const userPayload = {
      name: mode === 'register' ? formData.fullName : formData.email.split('@')[0],
      email: formData.email,
      role: mode === 'register' ? role : 'buyer',
    };

    if (onAuthSuccess) onAuthSuccess(userPayload);
    onClose();
  };

  return (
    <div className="auth-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="auth-modal-header">
          <div className="auth-modal-brand">
            <h3>Wordook</h3>
            <p>{mode === 'login' ? 'Welcome back, reader' : 'Join the Wordook community'}</p>
          </div>
          <button type="button" className="auth-close-btn" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <div className="auth-modal-body">
          <div className="auth-mode-tabs">
            <button
              type="button"
              className={`auth-mode-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => setMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-mode-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => setMode('register')}
            >
              Create Account
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <>
                <div className="auth-role-group">
                  <button
                    type="button"
                    className={`auth-role-btn ${role === 'buyer' ? 'selected' : ''}`}
                    onClick={() => setRole('buyer')}
                  >
                    I want to Buy Books
                  </button>
                  <button
                    type="button"
                    className={`auth-role-btn ${role === 'seller' ? 'selected' : ''}`}
                    onClick={() => setRole('seller')}
                  >
                    I want to Sell Books
                  </button>
                </div>

                <div className="auth-field">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="auth-input"
                    placeholder="Muhammad Mudasir"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <div className="auth-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className="auth-input"
                placeholder="reader@wordook.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {mode === 'register' && (
              <div className="auth-field">
                <label htmlFor="phone">Phone Number (for delivery updates)</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="auth-input"
                  placeholder="0300-1234567"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="auth-input"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="auth-toggle-pw"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div className="auth-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="auth-input"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {mode === 'login' && (
              <div className="auth-row-between">
                <label className="auth-remember">
                  <input type="checkbox" /> Remember me
                </label>
                <button type="button" className="auth-forgot-btn">
                  Forgot password?
                </button>
              </div>
            )}

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="auth-submit-btn">
              {mode === 'login'
                ? 'Sign In'
                : role === 'buyer'
                  ? 'Create Buyer Account'
                  : 'Create Seller Account'}
            </button>
          </form>

          <div className="auth-switch-footer">
            {mode === 'login' ? (
              <>
                New to Wordook?
                <button type="button" onClick={() => setMode('register')}>
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?
                <button type="button" onClick={() => setMode('login')}>
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}