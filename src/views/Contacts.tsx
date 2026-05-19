import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import type { ContactStatus } from '../types/crm';
import { Plus, X, Search, Phone, Mail, PlusCircle, Trash2, MessageSquare, Clipboard } from 'lucide-react';

export const Contacts: React.FC = () => {
  const { 
    contacts, 
    deals, 
    activities, 
    addContact, 
    deleteContact, 
    addNoteToContact,
    activeContactId,
    setActiveContactId,
    globalSearch,
    setGlobalSearch,
    formatCurrency
  } = useCRM();

  const [statusFilter, setStatusFilter] = useState<'All' | ContactStatus>('All');
  
  // Modals / Drawer toggles
  const [showAddModal, setShowAddModal] = useState(false);

  // New Contact fields
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStatus, setNewStatus] = useState<ContactStatus>('Lead');
  const [newTagsString, setNewTagsString] = useState('');

  // Note fields
  const [noteContent, setNoteContent] = useState('');

  // Active contact details
  const activeContact = contacts.find(c => c.id === activeContactId);
  const activeContactDeals = deals.filter(d => d.contactId === activeContactId);
  const activeContactActivities = activities.filter(a => a.contactId === activeContactId);

  // Filtering contacts
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      contact.company.toLowerCase().includes(globalSearch.toLowerCase()) ||
      contact.email.toLowerCase().includes(globalSearch.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' ? true : contact.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCompany.trim()) return;

    addContact({
      name: newName,
      email: newEmail,
      phone: newPhone,
      company: newCompany,
      role: newRole,
      status: newStatus,
      tags: newTagsString ? newTagsString.split(',').map(t => t.trim()) : [],
    });

    // Reset Form
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewCompany('');
    setNewRole('');
    setNewStatus('Lead');
    setNewTagsString('');
    setShowAddModal(false);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeContactId || !noteContent.trim()) return;
    addNoteToContact(activeContactId, noteContent);
    setNoteContent('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this contact and all associated deals and activities?')) {
      deleteContact(id);
      if (activeContactId === id) setActiveContactId(null);
    }
  };

  return (
    <div className="view-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="page-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Contacts Directory</h2>
          <p className="page-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Manage lead communications, client details, logs, and corporate affiliations.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>Add Contact</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="filters-bar">
        <div className="filters-left">
          <button 
            onClick={() => setStatusFilter('All')} 
            className={`filter-pill ${statusFilter === 'All' ? 'active' : ''}`}
          >
            All ({contacts.length})
          </button>
          <button 
            onClick={() => setStatusFilter('Lead')} 
            className={`filter-pill ${statusFilter === 'Lead' ? 'active' : ''}`}
          >
            Leads ({contacts.filter(c => c.status === 'Lead').length})
          </button>
          <button 
            onClick={() => setStatusFilter('Customer')} 
            className={`filter-pill ${statusFilter === 'Customer' ? 'active' : ''}`}
          >
            Customers ({contacts.filter(c => c.status === 'Customer').length})
          </button>
          <button 
            onClick={() => setStatusFilter('Inactive')} 
            className={`filter-pill ${statusFilter === 'Inactive' ? 'active' : ''}`}
          >
            Inactive ({contacts.filter(c => c.status === 'Inactive').length})
          </button>
        </div>

        <div className="navbar-search" style={{ display: 'flex', width: '320px' }}>
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by name, company, email..." 
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Contacts Table View */}
      <div className="table-container">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Name & Company</th>
              <th>Job Title</th>
              <th>Status</th>
              <th>Deals Total</th>
              <th>Last Contacted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredContacts.map((contact) => (
              <tr 
                key={contact.id} 
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveContactId(contact.id)}
              >
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="avatar-placeholder" style={{ width: '36px', height: '36px', fontSize: '0.875rem', fontWeight: 'bold' }}>
                      {contact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{contact.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{contact.company}</div>
                    </div>
                  </div>
                </td>
                <td>{contact.role}</td>
                <td>
                  <span className={`badge badge-${contact.status.toLowerCase()}`}>
                    {contact.status}
                  </span>
                </td>
                <td style={{ fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                  {formatCurrency(contact.value)}
                </td>
                <td style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{contact.lastContacted}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.375rem' }} onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="btn-icon" 
                      onClick={() => setActiveContactId(contact.id)}
                      title="View Details"
                    >
                      <Clipboard size={16} />
                    </button>
                    <button 
                      className="btn-icon" 
                      onClick={() => handleDelete(contact.id)}
                      title="Delete"
                      style={{ color: 'var(--danger)' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredContacts.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                  No contacts match the selected criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Contact Details sliding side drawer */}
      {activeContact && (
        <>
          <div className="menu-backdrop" onClick={() => setActiveContactId(null)} />
          <div className="detail-drawer">
            <div className="detail-drawer-header">
              <div className="drawer-profile-header">
                <div className="drawer-avatar">
                  {activeContact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <h3 className="drawer-name">{activeContact.name}</h3>
                <span className="drawer-company">{activeContact.role} at <strong>{activeContact.company}</strong></span>
                
                {/* Tags block */}
                <div className="tags-list" style={{ marginTop: '0.25rem' }}>
                  {activeContact.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <button className="btn-icon" onClick={() => setActiveContactId(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="detail-drawer-body">
              {/* Profile Contact Info */}
              <div className="drawer-details-grid" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <Mail size={16} style={{ color: 'var(--text-secondary)' }} />
                  <a href={`mailto:${activeContact.email}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>{activeContact.email}</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <Phone size={16} style={{ color: 'var(--text-secondary)' }} />
                  <a href={`tel:${activeContact.phone}`} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>{activeContact.phone}</a>
                </div>
              </div>

              {/* Associated Deals Section */}
              <div className="drawer-section">
                <h4 className="drawer-section-title">Associated Deals ({activeContactDeals.length})</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {activeContactDeals.map(deal => (
                    <div key={deal.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.625rem 0.875rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                      <div>
                        <div style={{ fontSize: '0.825rem', fontWeight: 600 }}>{deal.name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{deal.stage}</div>
                      </div>
                      <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                        {formatCurrency(deal.value)}
                      </span>
                    </div>
                  ))}
                  {activeContactDeals.length === 0 && (
                    <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>No current deals for this contact.</div>
                  )}
                </div>
              </div>

              {/* Notes Logging system */}
              <div className="drawer-section">
                <h4 className="drawer-section-title">Timeline & Call Logs</h4>
                <form onSubmit={handleAddNote} className="notes-input-area">
                  <textarea 
                    placeholder="Write a new internal note or call summary..." 
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    className="form-textarea"
                    style={{ fontSize: '0.825rem' }}
                    required
                  />
                  <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                    <PlusCircle size={14} />
                    <span>Add Note</span>
                  </button>
                </form>

                <div className="notes-list">
                  {activeContact.notes.map(note => (
                    <div key={note.id} className="note-bubble">
                      <div className="note-bubble-header">
                        <span>{new Date(note.timestamp).toLocaleDateString('en-US')}</span>
                        <span>{new Date(note.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div className="note-bubble-content">{note.content}</div>
                    </div>
                  ))}
                  {activeContact.notes.length === 0 && (
                    <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>No internal notes saved yet.</div>
                  )}
                </div>
              </div>

              {/* Interactions Timeline */}
              <div className="drawer-section">
                <h4 className="drawer-section-title">Interactions Timeline</h4>
                <div className="activity-list" style={{ marginTop: '0.75rem' }}>
                  {activeContactActivities.map(activity => (
                    <div key={activity.id} className="activity-item">
                      <div className={`activity-icon-container ${activity.type}`} style={{ width: '28px', height: '28px' }}>
                        <MessageSquare size={12} />
                      </div>
                      <div className="activity-content-box">
                        <div className="activity-text" style={{ fontSize: '0.8rem' }}>
                          {activity.content}
                        </div>
                        <span className="activity-time" style={{ fontSize: '0.65rem' }}>
                          {new Date(activity.timestamp).toLocaleDateString('en-US')}
                        </span>
                      </div>
                    </div>
                  ))}
                  {activeContactActivities.length === 0 && (
                    <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>No recorded activities for this contact.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Create New Contact</h3>
              <button className="btn-icon" onClick={() => setShowAddModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={newName} 
                    onChange={(e) => setNewName(e.target.value)} 
                    className="form-input" 
                    placeholder="e.g. Sarah Jenkins"
                  />
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Company Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={newCompany} 
                      onChange={(e) => setNewCompany(e.target.value)} 
                      className="form-input" 
                      placeholder="e.g. Apex Tech Corp"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Job Title</label>
                    <input 
                      type="text" 
                      value={newRole} 
                      onChange={(e) => setNewRole(e.target.value)} 
                      className="form-input" 
                      placeholder="e.g. Purchasing Manager"
                    />
                  </div>
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      value={newEmail} 
                      onChange={(e) => setNewEmail(e.target.value)} 
                      className="form-input" 
                      placeholder="name@company.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input 
                      type="text" 
                      value={newPhone} 
                      onChange={(e) => setNewPhone(e.target.value)} 
                      className="form-input" 
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Initial Status</label>
                  <select 
                    value={newStatus} 
                    onChange={(e) => setNewStatus(e.target.value as ContactStatus)} 
                    className="form-select"
                  >
                    <option value="Lead">Lead</option>
                    <option value="Customer">Customer</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Tags (comma separated)</label>
                  <input 
                    type="text" 
                    value={newTagsString} 
                    onChange={(e) => setNewTagsString(e.target.value)} 
                    className="form-input" 
                    placeholder="e.g. VIP, Enterprise, SaaS"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Contact</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
