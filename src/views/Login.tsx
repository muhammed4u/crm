import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Mail, Lock, Eye, EyeOff, LockKeyhole, TrendingUp, AlertTriangle, User, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, registerUser } = useCRM();

  // Mode state: 'login' | 'signup'
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  // Login Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  // Sign Up Form States
  const [fullName, setFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpRole, setSignUpRole] = useState<'Sales Director' | 'Sales Agent'>('Sales Agent');

  // Shared UI States
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all required credentials.');
      return;
    }

    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const successLogin = await login(email, password, rememberMe);
      if (!successLogin) {
        setError('Invalid email address or passcode. Please check credentials and try again.');
      }
    } catch (err) {
      setError('An internal network error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !signUpEmail.trim() || !signUpPassword.trim()) {
      setError('Please fill in all fields to create an account.');
      return;
    }

    setError(null);
    setSuccess(null);
    setLoading(true);

    // Short simulated delay to feel premium
    setTimeout(() => {
      const registered = registerUser(
        fullName.trim(),
        signUpEmail.trim().toLowerCase(),
        signUpRole,
        signUpPassword
      );

      setLoading(false);

      if (registered) {
        setSuccess('Account created successfully! You can now secure sign in.');
        setEmail(signUpEmail.trim().toLowerCase());
        setPassword(signUpPassword);
        setMode('login');
        // Clear fields
        setFullName('');
        setSignUpEmail('');
        setSignUpPassword('');
      } else {
        setError('An account with this email address already exists.');
      }
    }, 800);
  };

  // Quick fill demo accounts helper
  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
    setSuccess(null);
  };

  return (
    <div className="login-page-container">
      {/* Background blobs for premium depth */}
      <div className="login-bg-glow glow-1"></div>
      <div className="login-bg-glow glow-2"></div>

      <div className="login-card-wrapper">
        <div className="login-card">
          {/* Logo brand */}
          <div className="login-brand">
            <div className="brand-logo-icon">
              <TrendingUp size={28} />
            </div>
            <h2 className="brand-logo-text">APEX CRM</h2>
            <p className="brand-logo-sub">Enterprise Sales & Leads Optimizer</p>
          </div>

          {/* Success Box */}
          {success && (
            <div className="login-success-box animate-fade-in" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.875rem 1rem', background: 'var(--success-light)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.825rem', textAlign: 'left' }}>
              <CheckCircle2 size={18} />
              <span>{success}</span>
            </div>
          )}

          {/* Error Message Box */}
          {error && (
            <div className="login-error-box animate-fade-in">
              <AlertTriangle size={18} />
              <span>{error}</span>
            </div>
          )}

          {mode === 'login' ? (
            /* ================= SIGN IN MODE ================= */
            <>
              <form onSubmit={handleLoginSubmit} className="login-form">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <div className="form-input-container">
                    <Mail size={18} className="input-icon" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input login-input"
                      placeholder="name@apexcrm.com"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Passcode</label>
                  <div className="form-input-container">
                    <Lock size={18} className="input-icon" />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form-input login-input"
                      placeholder="••••••••"
                      disabled={loading}
                    />
                    <button 
                      type="button" 
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot Row */}
                <div className="login-row">
                  <label className="checkbox-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.825rem', userSelect: 'none' }}>
                    <input 
                      type="checkbox" 
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      style={{ accentColor: 'var(--primary)' }}
                      disabled={loading}
                    />
                    <span>Remember session</span>
                  </label>
                  <span className="forgot-pass-link" onClick={() => setError('Password resets are managed by system administrators.')}>
                    Forgot password?
                  </span>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className={`btn btn-primary login-submit-btn ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="spinner-loader"></div>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <LockKeyhole size={18} />
                      <span>Secure Sign In</span>
                    </>
                  )}
                </button>
              </form>

              {/* Mode switch */}
              <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                <span>Need to onboard a colleague? </span>
                <span 
                  onClick={() => { setMode('signup'); setError(null); setSuccess(null); }}
                  style={{ color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
                >
                  Create Account
                </span>
              </div>

              {/* Quick Demo Accounts Block */}
              <div className="demo-accounts-box">
                <span className="demo-title">Autofill Demo Workspace</span>
                <div className="demo-actions">
                  <button 
                    type="button" 
                    onClick={() => handleQuickFill('admin@apexcrm.com', 'admin')}
                    className="demo-pill admin-pill"
                    disabled={loading}
                  >
                    <strong>Sales Director</strong>
                    <span>(admin@apexcrm.com)</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleQuickFill('agent@apexcrm.com', 'agent')}
                    className="demo-pill agent-pill"
                    disabled={loading}
                  >
                    <strong>Sales Agent</strong>
                    <span>(agent@apexcrm.com)</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* ================= SIGN UP MODE ================= */
            <>
              <form onSubmit={handleSignUpSubmit} className="login-form">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="form-input-container">
                    <User size={18} className="input-icon" />
                    <input 
                      type="text" 
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="form-input login-input"
                      placeholder="Alex Mercer"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <div className="form-input-container">
                    <Mail size={18} className="input-icon" />
                    <input 
                      type="email" 
                      required
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      className="form-input login-input"
                      placeholder="alex@apexcrm.com"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Workspace Role</label>
                  <div className="form-input-container">
                    <ShieldCheck size={18} className="input-icon" style={{ zIndex: 10, pointerEvents: 'none' }} />
                    <select
                      value={signUpRole}
                      onChange={(e) => setSignUpRole(e.target.value as 'Sales Director' | 'Sales Agent')}
                      className="form-select login-input"
                      style={{ paddingLeft: '2.75rem', height: '42px', appearance: 'none', WebkitAppearance: 'none' }}
                      disabled={loading}
                    >
                      <option value="Sales Agent">Sales Agent</option>
                      <option value="Sales Director">Sales Director</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Secure Passcode</label>
                  <div className="form-input-container">
                    <Lock size={18} className="input-icon" />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      required
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      className="form-input login-input"
                      placeholder="Min 6 characters"
                      disabled={loading}
                    />
                    <button 
                      type="button" 
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className={`btn btn-primary login-submit-btn ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="spinner-loader"></div>
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      <span>Onboard Employee</span>
                    </>
                  )}
                </button>
              </form>

              {/* Mode switch */}
              <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                <span>Already registered? </span>
                <span 
                  onClick={() => { setMode('login'); setError(null); setSuccess(null); }}
                  style={{ color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
                >
                  Sign In
                </span>
              </div>
            </>
          )}
        </div>

        <div className="login-footer">
          <span>Protected by APEX Cloud Security Protocol.</span>
        </div>
      </div>
    </div>
  );
};
