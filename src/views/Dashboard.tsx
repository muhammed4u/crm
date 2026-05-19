import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { 
  DollarSign, 
  TrendingUp, 
  CheckSquare, 
  Users, 
  Calendar,
  ArrowUpRight,
  Plus,
  Check,
  Briefcase,
  AlertCircle
} from 'lucide-react';
import type { TaskPriority } from '../types/crm';

export const Dashboard: React.FC = () => {
  const { 
    contacts, 
    deals, 
    tasks, 
    activities, 
    toggleTaskComplete, 
    addTask, 
    globalSearch, 
    currency,
    formatCurrency 
  } = useCRM();
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('Medium');

  // Math calculations
  const totalRevenue = deals
    .filter(d => d.stage === 'Won')
    .reduce((sum, d) => sum + d.value, 0);

  const activePipelineValue = deals
    .filter(d => d.stage !== 'Won' && d.stage !== 'Lost')
    .reduce((sum, d) => sum + d.value, 0);

  const openTasksCount = tasks.filter(t => !t.completed).length;
  const activeContactsCount = contacts.filter(c => c.status !== 'Inactive').length;

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({
      title: newTaskTitle,
      priority: newTaskPriority,
      dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0] // default 2 days out
    });
    setNewTaskTitle('');
  };

  // Filter tasks and activities by search
  const filteredTasks = tasks.filter(t => 
    !globalSearch || t.title.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const filteredActivities = activities.filter(a => 
    !globalSearch || a.content.toLowerCase().includes(globalSearch.toLowerCase())
  );

  // Dynamic currency rates & symbols for chart conversion
  const rates = { USD: 1.0, SAR: 3.75, AED: 3.67, EGP: 47.0 };
  const symbols = { USD: '$', SAR: 'SR', AED: 'DH', EGP: 'LE' };
  const currentRate = rates[currency] || 1.0;
  const currentSymbol = symbols[currency] || '$';

  // Custom SVG line chart coordinates mapping
  // Mock monthly revenue data for visual line chart: [Jan, Feb, Mar, Apr, May]
  const chartData = [35000, 52000, 48000, 75000, 98000, totalRevenue > 0 ? totalRevenue / 2 : 110000];
  const chartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const maxVal = Math.max(...chartData, 100000) * 1.1;

  // Scale coordinates: width=600, height=200
  // x: 40 to 560, y: 170 to 20
  const points = chartData.map((val, idx) => {
    const x = 50 + idx * 100;
    const y = 170 - (val / maxVal) * 140;
    return { x, y, val };
  });

  const lineD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  const areaD = points.length > 0
    ? `${lineD} L ${points[points.length-1].x} 170 L ${points[0].x} 170 Z`
    : '';

  return (
    <div className="view-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="page-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Sales & Pipeline Overview</h2>
          <p className="page-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Welcome back! Here is a summary of your performance and contacts for today.</p>
        </div>
        <div className="page-date" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Total Won Revenue</span>
            <span className="stat-value">{formatCurrency(totalRevenue)}</span>
            <span className="stat-change up">
              <ArrowUpRight size={14} />
              <span>+12.5% vs last month</span>
            </span>
          </div>
          <div className="stat-icon-box success">
            <DollarSign size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Active Pipeline</span>
            <span className="stat-value">{formatCurrency(activePipelineValue)}</span>
            <span className="stat-change up">
              <ArrowUpRight size={14} />
              <span>+8.3% this week</span>
            </span>
          </div>
          <div className="stat-icon-box primary">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Pending Tasks</span>
            <span className="stat-value">{openTasksCount}</span>
            <span className="stat-change down" style={{ color: openTasksCount > 2 ? 'var(--danger)' : 'var(--success)' }}>
              <AlertCircle size={14} />
              <span>{openTasksCount > 2 ? 'Needs attention' : 'Great progress'}</span>
            </span>
          </div>
          <div className="stat-icon-box warning">
            <CheckSquare size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Active Contacts</span>
            <span className="stat-value">{activeContactsCount}</span>
            <span className="stat-change up">
              <ArrowUpRight size={14} />
              <span>+4 new leads</span>
            </span>
          </div>
          <div className="stat-icon-box info">
            <Users size={24} />
          </div>
        </div>
      </div>

      {/* Main Grid: Chart + Task/Activity */}
      <div className="dashboard-main-grid">
        {/* Sales Chart */}
        <div className="card chart-card">
          <div className="card-title">
            <span>Sales Growth Index (Last 6 Months)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--text-secondary)' }}>Live Update</span>
          </div>
          
          <div className="chart-wrapper">
            <svg viewBox="0 0 600 200" className="svg-chart-container">
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="50" y1="30" x2="550" y2="30" className="chart-grid-line" />
              <line x1="50" y1="100" x2="550" y2="100" className="chart-grid-line" />
              <line x1="50" y1="170" x2="550" y2="170" className="chart-grid-line" />

              {/* Shaded Area */}
              {areaD && <path d={areaD} className="chart-area" />}

              {/* Line */}
              {lineD && <path d={lineD} className="chart-line" />}

              {/* Data Dots & Tooltips */}
              {points.map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.x} cy={pt.y} r="5" className="chart-dot" />
                  <text x={pt.x} y={pt.y - 12} textAnchor="middle" className="chart-text" style={{ fontSize: '10px', fontWeight: 'bold' }}>
                    {currentSymbol}{(pt.val * currentRate / 1000).toFixed(0)}k
                  </text>
                </g>
              ))}

              {/* Axis Labels */}
              {chartLabels.map((lbl, idx) => (
                <text key={idx} x={50 + idx * 100} y="192" textAnchor="middle" className="chart-text">
                  {lbl}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Action Panel: Tasks & Quick Add */}
        <div className="card">
          <div className="card-title">Daily Action List</div>
          
          {/* Inline Add Task Form */}
          <form onSubmit={handleAddTaskSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <input 
              type="text" 
              placeholder="Add a new task..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="form-input"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.825rem' }}
            />
            <select 
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
              className="form-select"
              style={{ width: '100px', padding: '0.5rem', fontSize: '0.825rem' }}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem' }}>
              <Plus size={18} />
            </button>
          </form>

          {/* Task List */}
          <div className="task-list">
            {filteredTasks.slice(0, 4).map((task) => (
              <div key={task.id} className="task-item">
                <div className="task-item-left">
                  <button 
                    onClick={() => toggleTaskComplete(task.id)}
                    className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  >
                    {task.completed && <Check size={10} style={{ stroke: '#fff', strokeWidth: 4 }} />}
                  </button>
                  <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                    {task.title}
                  </span>
                </div>
                <span className={`badge badge-priority-${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>
            ))}
            {filteredTasks.length === 0 && (
              <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                No pending tasks found.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lower Section: Recent Activities & Deal Insights */}
      <div className="dashboard-main-grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
        {/* Deal Stage Distribution summary */}
        <div className="card">
          <div className="card-title">Deal Pipeline Stage</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginTop: '0.5rem' }}>
            {['Lead', 'Contacted', 'Proposal', 'Negotiation', 'Won'].map((stage) => {
              const stageDealsCount = deals.filter(d => d.stage === stage).length;
              const percentage = deals.length > 0 ? (stageDealsCount / deals.length) * 100 : 0;
              return (
                <div key={stage} style={{ fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 500 }}>{stage}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{stageDealsCount} {stageDealsCount === 1 ? 'deal' : 'deals'}</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{ width: `${percentage}%`, height: '100%', background: 'var(--primary)', borderRadius: 'var(--radius-full)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="card-title">Recent Activity Logs</div>
          <div className="activity-list">
            {filteredActivities.slice(0, 4).map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon-container ${activity.type}`}>
                  <Briefcase size={16} />
                </div>
                <div className="activity-content-box">
                  <div className="activity-text">
                    {activity.content}
                  </div>
                  <span className="activity-time">
                    {new Date(activity.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} - {new Date(activity.timestamp).toLocaleDateString('en-US')}
                  </span>
                </div>
              </div>
            ))}
            {filteredActivities.length === 0 && (
              <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                No recent activity logs found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
