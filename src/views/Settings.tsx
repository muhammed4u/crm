import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { RefreshCw, Shield } from 'lucide-react';

export const Settings: React.FC = () => {
  const { theme, setTheme, contacts, deals, tasks, currency, setCurrency } = useCRM();

  const [smtpEnabled, setSmtpEnabled] = useState(() => {
    return localStorage.getItem('crm_smtp_enabled') === 'true';
  });

  const handleResetData = () => {
    if (window.confirm('WARNING: Are you sure you want to delete all saved data changes and restore the default database template?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleSmtpChange = () => {
    const next = !smtpEnabled;
    setSmtpEnabled(next);
    localStorage.setItem('crm_smtp_enabled', String(next));
  };

  return (
    <div className="view-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="page-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>System Settings & Preferences</h2>
          <p className="page-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Configure interface preferences, default currencies, database integrity, and messaging syncs.</p>
        </div>
      </div>

      <div className="card settings-section">
        {/* Theme Settings */}
        <div className="settings-row">
          <div className="settings-text">
            <span className="settings-label">Enable Dark Mode</span>
            <span className="settings-desc">Switch interface colors to a dark slate palette designed to reduce eye strain in low light.</span>
          </div>
          <label className="switch-control">
            <input 
              type="checkbox" 
              checked={theme === 'dark'}
              onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            />
            <span className="slider-round"></span>
          </label>
        </div>

        {/* Currency Settings */}
        <div className="settings-row">
          <div className="settings-text">
            <span className="settings-label">Default System Currency</span>
            <span className="settings-desc">Set the standard currency unit used across deals, pipelines, and revenue reports.</span>
          </div>
          <select 
            className="form-select" 
            style={{ width: '160px' }} 
            value={currency}
            onChange={(e) => setCurrency(e.target.value as 'USD' | 'SAR' | 'AED' | 'EGP')}
          >
            <option value="USD">US Dollar ($)</option>
            <option value="SAR">Saudi Riyal (SAR)</option>
            <option value="AED">UAE Dirham (AED)</option>
            <option value="EGP">Egyptian Pound (EGP)</option>
          </select>
        </div>

        {/* System Integrity (Database Reset) */}
        <div className="settings-row">
          <div className="settings-text">
            <span className="settings-label" style={{ color: 'var(--danger)' }}>Restore Factory Data</span>
            <span className="settings-desc">Clear local modifications and reseed database tables with primary project mock templates.</span>
          </div>
          <button className="btn btn-secondary" onClick={handleResetData} style={{ color: 'var(--danger)', borderColor: 'var(--danger-light)' }}>
            <RefreshCw size={16} />
            <span>Reset Database</span>
          </button>
        </div>

        {/* Email Integration Toggle (Simulated) */}
        <div className="settings-row">
          <div className="settings-text">
            <span className="settings-label">Email Integration Sync (SMTP)</span>
            <span className="settings-desc">Enable background email dispatches to customers when deal pipeline stages change.</span>
          </div>
          <label className="switch-control">
            <input 
              type="checkbox" 
              checked={smtpEnabled} 
              onChange={handleSmtpChange} 
            />
            <span className="slider-round"></span>
          </label>
        </div>

        {/* System Diagnostics Stats */}
        <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={16} style={{ color: 'var(--primary)' }} />
            <span>Local Database Storage Diagnostics (LocalStorage)</span>
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
            <div>Registered Contacts: <strong>{contacts.length}</strong></div>
            <div>Pipeline Deals: <strong>{deals.length}</strong></div>
            <div>Action Tasks: <strong>{tasks.length}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};
