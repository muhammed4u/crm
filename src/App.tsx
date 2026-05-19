import { useState } from 'react';
import { CRMProvider, useCRM } from './context/CRMContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './views/Dashboard';
import { DealsKanban } from './views/DealsKanban';
import { Contacts } from './views/Contacts';
import { Analytics } from './views/Analytics';
import { Settings } from './views/Settings';
import { Login } from './views/Login';
import { X } from 'lucide-react';
import type { ContactStatus, DealStage, TaskPriority } from './types/crm';

function CRMApp() {
  const { currentView, addContact, addDeal, addTask, contacts, isAuthenticated } = useCRM();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Quick Action Modals
  const [showContactModal, setShowContactModal] = useState(false);
  const [showDealModal, setShowDealModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);

  // Forms states
  const [cName, setCName] = useState('');
  const [cCompany, setCCompany] = useState('');
  const [cRole, setCRole] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cStatus, setCStatus] = useState<ContactStatus>('Lead');
  const [cTags, setCTags] = useState('');

  const [dName, setDName] = useState('');
  const [dValue, setDValue] = useState(0);
  const [dStage, setDStage] = useState<DealStage>('Lead');
  const [dContactId, setDContactId] = useState('');
  const [dCloseDate, setDCloseDate] = useState('');
  const [dProb, setDProb] = useState(50);

  const [tTitle, setTTitle] = useState('');
  const [tPriority, setTPriority] = useState<TaskPriority>('Medium');
  const [tDesc, setTDesc] = useState('');
  const [tDueDate, setTDueDate] = useState('');

  // Submit handlers
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cCompany.trim()) return;
    addContact({
      name: cName,
      company: cCompany,
      role: cRole,
      email: cEmail,
      phone: cPhone,
      status: cStatus,
      tags: cTags ? cTags.split(',').map(t => t.trim()) : [],
    });
    setCName('');
    setCCompany('');
    setCRole('');
    setCEmail('');
    setCPhone('');
    setCTags('');
    setShowContactModal(false);
  };

  const handleDealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dName.trim() || !dContactId) return;
    const contact = contacts.find(c => c.id === dContactId);
    addDeal({
      name: dName,
      value: Number(dValue),
      stage: dStage,
      contactId: dContactId,
      company: contact ? contact.company : '',
      closeDate: dCloseDate || new Date().toISOString().split('T')[0],
      probability: Number(dProb)
    });
    setDName('');
    setDValue(0);
    setDContactId('');
    setDCloseDate('');
    setShowDealModal(false);
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tTitle.trim()) return;
    addTask({
      title: tTitle,
      priority: tPriority,
      dueDate: tDueDate || new Date(Date.now() + 86400000).toISOString().split('T')[0],
      description: tDesc
    });
    setTTitle('');
    setTDesc('');
    setTDueDate('');
    setShowTaskModal(false);
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'deals':
        return <DealsKanban />;
      case 'contacts':
        return <Contacts />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className={`app-container ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      <div className="main-content">
        <Navbar 
          onAddContact={() => setShowContactModal(true)} 
          onAddDeal={() => setShowDealModal(true)} 
          onAddTask={() => setShowTaskModal(true)} 
        />
        {renderActiveView()}
      </div>

      {/* Quick Add Contact Modal */}
      {showContactModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Quick Add Contact</h3>
              <button className="btn-icon" onClick={() => setShowContactModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleContactSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input type="text" required value={cName} onChange={e => setCName(e.target.value)} className="form-input" />
                </div>
                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Company *</label>
                    <input type="text" required value={cCompany} onChange={e => setCCompany(e.target.value)} className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Job Title</label>
                    <input type="text" value={cRole} onChange={e => setCRole(e.target.value)} className="form-input" />
                  </div>
                </div>
                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" value={cEmail} onChange={e => setCEmail(e.target.value)} className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input type="text" value={cPhone} onChange={e => setCPhone(e.target.value)} className="form-input" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select value={cStatus} onChange={e => setCStatus(e.target.value as ContactStatus)} className="form-select">
                    <option value="Lead">Lead</option>
                    <option value="Customer">Customer</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowContactModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Contact</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Add Deal Modal */}
      {showDealModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Quick Create Deal</h3>
              <button className="btn-icon" onClick={() => setShowDealModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleDealSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Deal Name *</label>
                  <input type="text" required value={dName} onChange={e => setDName(e.target.value)} className="form-input" />
                </div>
                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Value ($) *</label>
                    <input type="number" required value={dValue} onChange={e => setDValue(Number(e.target.value))} className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stage</label>
                    <select value={dStage} onChange={e => setDStage(e.target.value as DealStage)} className="form-select">
                      <option value="Lead">Lead</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Proposal">Proposal</option>
                      <option value="Negotiation">Negotiation</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Associated Contact *</label>
                  <select required value={dContactId} onChange={e => setDContactId(e.target.value)} className="form-select">
                    <option value="">-- Select Contact --</option>
                    {contacts.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
                    ))}
                  </select>
                </div>
                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Expected Close Date</label>
                    <input type="date" value={dCloseDate} onChange={e => setDCloseDate(e.target.value)} className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Probability (%)</label>
                    <input type="number" min="0" max="100" value={dProb} onChange={e => setDProb(Number(e.target.value))} className="form-input" />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowDealModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Deal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Add Task Modal */}
      {showTaskModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Quick Create Task</h3>
              <button className="btn-icon" onClick={() => setShowTaskModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleTaskSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Task Title *</label>
                  <input type="text" required value={tTitle} onChange={e => setTTitle(e.target.value)} className="form-input" />
                </div>
                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Priority</label>
                    <select value={tPriority} onChange={e => setTPriority(e.target.value as TaskPriority)} className="form-select">
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Due Date</label>
                    <input type="date" value={tDueDate} onChange={e => setTDueDate(e.target.value)} className="form-input" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Task Description</label>
                  <textarea value={tDesc} onChange={e => setTDesc(e.target.value)} className="form-textarea" />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowTaskModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CRMProvider>
      <CRMApp />
    </CRMProvider>
  );
}
