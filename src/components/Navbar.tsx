import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Sun, Moon, Bell, Search, Plus, User, Settings, Shield, LogOut } from 'lucide-react';

interface NavbarProps {
  onAddContact: () => void;
  onAddDeal: () => void;
  onAddTask: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onAddContact, onAddDeal, onAddTask }) => {
  const { 
    currentView, 
    theme, 
    setTheme, 
    globalSearch, 
    setGlobalSearch, 
    notifications, 
    clearUnreadNotifications,
    setCurrentView,
    user,
    logout
  } = useCRM();

  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);

  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard';
      case 'deals':
        return 'Deals Kanban Board';
      case 'contacts':
        return 'Contacts Directory';
      case 'analytics':
        return 'Analytics & Performance';
      case 'settings':
        return 'System Settings';
      default:
        return 'Apex CRM';
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    clearUnreadNotifications();
    setBellRinging(true);
    setTimeout(() => setBellRinging(false), 600);
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSignOut = () => {
    logout();
    setShowProfileMenu(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-view-title">{getViewTitle()}</h1>
      </div>

      <div className="navbar-right">
        {/* Global Search */}
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search contacts, deals, tasks..." 
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="search-input"
          />
          <Search size={18} className="search-icon" />
        </div>

        {/* Quick Action Button */}
        <div className="quick-action-container">
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)' }}
            onClick={() => setShowQuickMenu(!showQuickMenu)}
          >
            <Plus size={16} />
            <span>Quick Action</span>
          </button>

          {showQuickMenu && (
            <>
              <div className="menu-backdrop" onClick={() => setShowQuickMenu(false)} />
              <div className="quick-action-menu">
                <button onClick={() => { onAddContact(); setShowQuickMenu(false); }} className="menu-item">
                  Add Contact
                </button>
                <button onClick={() => { onAddDeal(); setShowQuickMenu(false); }} className="menu-item">
                  Create Deal
                </button>
                <button onClick={() => { onAddTask(); setShowQuickMenu(false); }} className="menu-item">
                  Add Task
                </button>
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme} 
          className="btn-icon theme-toggle-btn"
          title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notification Center */}
        <div className="notification-container">
          <button 
            className={`btn-icon relative ${bellRinging ? 'animate-bell' : ''}`} 
            onClick={handleNotificationClick}
            title="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="menu-backdrop" onClick={() => setShowNotifications(false)} />
              <div className="notification-dropdown">
                <div className="dropdown-header">Recent Notifications</div>
                <div className="dropdown-body">
                  {notifications.slice(0, 6).map((notif) => (
                    <div key={notif.id} className={`dropdown-item ${notif.unread ? 'unread' : ''}`}>
                      <span 
                        className="dot" 
                        style={{ 
                          backgroundColor: notif.type === 'deal' 
                            ? 'var(--success)' 
                            : notif.type === 'task' 
                            ? 'var(--warning)' 
                            : notif.type === 'contact'
                            ? 'var(--info)'
                            : 'var(--primary)' 
                        }} 
                      />
                      <div className="content">
                        <p>{notif.content}</p>
                        <span className="time">
                          {new Date(notif.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '0.825rem' }}>
                      No notifications yet.
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile */}
        <div className="quick-action-container">
          <div 
            className="user-profile-avatar" 
            style={{ cursor: 'pointer', userSelect: 'none' }}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="avatar-placeholder" style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)' }}>
              {user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2) : <User size={18} />}
            </div>
            <div className="user-info text-left" style={{ textAlign: 'left' }}>
              <span className="user-name">{user?.name || 'Muhammed Ahmed'}</span>
              <span className="user-role">{user?.role || 'Sales Director'}</span>
            </div>
          </div>

          {showProfileMenu && (
            <>
              <div className="menu-backdrop" onClick={() => setShowProfileMenu(false)} />
              <div className="quick-action-menu" style={{ width: '220px', top: 'calc(100% + 12px)' }}>
                <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  Signed in as <strong>{user?.name ? user.name.split(' ')[0] : 'Muhammed'}</strong>
                </div>
                <button 
                  onClick={() => { setCurrentView('settings'); setShowProfileMenu(false); }} 
                  className="menu-item"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Settings size={14} />
                  <span>System Settings</span>
                </button>
                <button 
                  onClick={() => { setCurrentView('settings'); setShowProfileMenu(false); }} 
                  className="menu-item"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Shield size={14} />
                  <span>Diagnostics Console</span>
                </button>
                <button 
                  onClick={handleSignOut} 
                  className="menu-item"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}
                >
                  <LogOut size={14} />
                  <span>Simulate Sign Out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
