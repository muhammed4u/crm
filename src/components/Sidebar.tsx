import React from 'react';
import { useCRM } from '../context/CRMContext';
import type { CRMView } from '../context/CRMContext';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  FolderKanban
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { currentView, setCurrentView } = useCRM();

  const menuItems = [
    { id: 'dashboard' as CRMView, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'deals' as CRMView, label: 'Deals Kanban', icon: FolderKanban },
    { id: 'contacts' as CRMView, label: 'Contacts Directory', icon: Users },
    { id: 'analytics' as CRMView, label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'settings' as CRMView, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand Logo */}
      <div className="sidebar-brand">
        <TrendingUp className="brand-icon" size={24} />
        {!collapsed && <span className="brand-name">APEX CRM</span>}
      </div>

      {/* Nav Menu */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={20} className="sidebar-item-icon" />
                  {!collapsed && <span className="sidebar-item-label">{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Toggle Button */}
      <button 
        className="sidebar-toggle" 
        onClick={() => setCollapsed(!collapsed)}
        aria-label="Toggle Sidebar"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </aside>
  );
};
