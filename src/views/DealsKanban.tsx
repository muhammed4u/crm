import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import type { DealStage, Deal } from '../types/crm';
import { Plus, X, Calendar, Trash2 } from 'lucide-react';

const getStageColors = (stage: DealStage) => {
  switch (stage) {
    case 'Lead': 
      return { border: 'var(--primary)', bg: 'rgba(99, 102, 241, 0.12)', text: 'var(--primary)', dot: '#6366f1' };
    case 'Contacted': 
      return { border: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.12)', text: 'var(--warning)', dot: '#f59e0b' };
    case 'Proposal': 
      return { border: '#a855f7', bg: 'rgba(168, 85, 247, 0.12)', text: '#a855f7', dot: '#a855f7' };
    case 'Negotiation': 
      return { border: 'var(--info)', bg: 'rgba(6, 182, 212, 0.12)', text: 'var(--info)', dot: '#06b6d4' };
    case 'Won': 
      return { border: 'var(--success)', bg: 'rgba(16, 185, 129, 0.12)', text: 'var(--success)', dot: '#10b981' };
    case 'Lost': 
      return { border: 'var(--danger)', bg: 'rgba(244, 63, 94, 0.12)', text: 'var(--danger)', dot: '#f43f5e' };
    default:
      return { border: 'var(--primary)', bg: 'rgba(99, 102, 241, 0.12)', text: 'var(--primary)', dot: '#6366f1' };
  }
};

const limitYearLength = (dateStr: string): string => {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length > 0 && parts[0].length > 4) {
    parts[0] = parts[0].slice(0, 4);
    return parts.join('-');
  }
  return dateStr;
};

const STAGE_DEFAULT_PROBABILITIES: Record<DealStage, number> = {
  Lead: 10,
  Contacted: 30,
  Proposal: 50,
  Negotiation: 70,
  Won: 100,
  Lost: 0,
};

export const DealsKanban: React.FC = () => {
  const { 
    deals, 
    contacts, 
    addDeal, 
    updateDealStage, 
    deleteDeal, 
    updateDeal, 
    globalSearch, 
    formatCurrency 
  } = useCRM();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  // New Deal State
  const [newName, setNewName] = useState('');
  const [newValue, setNewValue] = useState(0);
  const [newStage, setNewStage] = useState<DealStage>('Lead');
  const [newContactId, setNewContactId] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newCloseDate, setNewCloseDate] = useState('');
  const [newProbability, setNewProbability] = useState(50);

  // Edit Deal State
  const [editName, setEditName] = useState('');
  const [editValue, setEditValue] = useState(0);
  const [editStage, setEditStage] = useState<DealStage>('Lead');
  const [editContactId, setEditContactId] = useState('');
  const [editCompany, setEditCompany] = useState('');
  const [editCloseDate, setEditCloseDate] = useState('');
  const [editProbability, setEditProbability] = useState(50);

  const stages: { key: DealStage; label: string }[] = [
    { key: 'Lead', label: 'Lead' },
    { key: 'Contacted', label: 'Contacted' },
    { key: 'Proposal', label: 'Proposal' },
    { key: 'Negotiation', label: 'Negotiation' },
    { key: 'Won', label: 'Won' },
    { key: 'Lost', label: 'Lost' }
  ];

  // Drag and Drop Logic
  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('text/plain', dealId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: DealStage) => {
    const dealId = e.dataTransfer.getData('text/plain');
    if (dealId) {
      updateDealStage(dealId, targetStage);
    }
  };

  const handleDateChange = (val: string, setter: (v: string) => void) => {
    setter(limitYearLength(val));
  };

  const handleNewStageChange = (stage: DealStage) => {
    setNewStage(stage);
    setNewProbability(STAGE_DEFAULT_PROBABILITIES[stage]);
  };

  const handleEditStageChange = (stage: DealStage) => {
    setEditStage(stage);
    setEditProbability(STAGE_DEFAULT_PROBABILITIES[stage]);
  };

  // Add Deal Submit
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newContactId) return;

    const contact = contacts.find(c => c.id === newContactId);
    const dateToSave = limitYearLength(newCloseDate) || new Date().toISOString().split('T')[0];
    
    addDeal({
      name: newName,
      value: Number(newValue),
      stage: newStage,
      contactId: newContactId,
      company: contact ? contact.company : newCompany,
      closeDate: dateToSave,
      probability: Number(newProbability)
    });

    // Reset Form
    setNewName('');
    setNewValue(0);
    setNewStage('Lead');
    setNewContactId('');
    setNewCompany('');
    setNewCloseDate('');
    setNewProbability(50);
    setShowAddModal(false);
  };

  // Edit Deal Trigger
  const triggerEdit = (deal: Deal) => {
    setSelectedDeal(deal);
    setEditName(deal.name);
    setEditValue(deal.value);
    setEditStage(deal.stage);
    setEditContactId(deal.contactId);
    setEditCompany(deal.company);
    setEditCloseDate(deal.closeDate);
    setEditProbability(deal.probability);
    setShowEditModal(true);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeal || !editName.trim() || !editContactId) return;

    const contact = contacts.find(c => c.id === editContactId);
    const dateToSave = limitYearLength(editCloseDate) || new Date().toISOString().split('T')[0];

    updateDeal({
      id: selectedDeal.id,
      name: editName,
      value: Number(editValue),
      stage: editStage,
      contactId: editContactId,
      company: contact ? contact.company : editCompany,
      closeDate: dateToSave,
      probability: Number(editProbability)
    });

    setShowEditModal(false);
    setSelectedDeal(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      deleteDeal(id);
      setShowEditModal(false);
    }
  };

  return (
    <div className="view-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="page-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Sales Pipeline Board</h2>
          <p className="page-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Drag and drop deals to update their status and track revenue projections.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>Add Deal</span>
        </button>
      </div>

      {/* Kanban Board Container */}
      <div className="kanban-board">
        {stages.map((stage) => {
          const stageDeals = deals.filter((d) => {
            const matchesStage = d.stage === stage.key;
            const matchesSearch = globalSearch ? (
              d.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
              d.company.toLowerCase().includes(globalSearch.toLowerCase())
            ) : true;
            return matchesStage && matchesSearch;
          });
          const totalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
          const stageColors = getStageColors(stage.key);

          return (
            <div 
              key={stage.key} 
              className="kanban-column"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.key)}
            >
              <div className="kanban-column-header">
                <div className="kanban-column-title">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="kanban-column-dot" style={{ color: stageColors.dot, backgroundColor: stageColors.dot }} />
                    {stage.label}
                  </span>
                  <span className="kanban-count-badge" style={{ backgroundColor: stageColors.bg, color: stageColors.text }}>
                    {stageDeals.length}
                  </span>
                </div>
                <span className="kanban-column-value">{formatCurrency(totalValue)}</span>
              </div>

              <div className="kanban-cards-container">
                {stageDeals.map((deal) => {
                  const cardColors = getStageColors(deal.stage);
                  return (
                    <div
                      key={deal.id}
                      className="deal-card"
                      draggable
                      onDragStart={(e) => handleDragStart(e, deal.id)}
                      onClick={() => triggerEdit(deal)}
                      style={{ borderLeft: `3px solid ${cardColors.dot}` }}
                    >
                      <div className="deal-card-header">
                        <span className="deal-card-company-badge">{deal.company}</span>
                        <span className="deal-prob-badge" style={{ backgroundColor: cardColors.bg, color: cardColors.text }}>
                          {deal.probability}% Win
                        </span>
                      </div>
                      
                      <h4 className="deal-card-title">{deal.name}</h4>

                      <div className="deal-card-progress">
                        <div className="deal-progress-track">
                          <div 
                            className="deal-progress-bar" 
                            style={{ 
                              width: `${deal.probability}%`, 
                              backgroundColor: cardColors.dot 
                            }} 
                          />
                        </div>
                      </div>
                      
                      <div className="deal-card-footer">
                        <span className="deal-card-value">{formatCurrency(deal.value)}</span>
                        <span className="deal-card-date" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Calendar size={12} />
                          {deal.closeDate}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Deal Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Create New Deal</h3>
              <button className="btn-icon" onClick={() => setShowAddModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Deal Title *</label>
                  <input 
                    type="text" 
                    required 
                    value={newName} 
                    onChange={(e) => setNewName(e.target.value)} 
                    className="form-input" 
                    placeholder="e.g. Enterprise Cloud License Suite"
                  />
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Deal Value (USD) *</label>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <span style={{ position: 'absolute', left: '0.875rem', fontWeight: 650, color: 'var(--text-muted)' }}>$</span>
                      <input 
                        type="number" 
                        required 
                        min="0"
                        value={newValue || ''} 
                        onChange={(e) => setNewValue(Number(e.target.value))} 
                        className="form-input"
                        style={{ paddingLeft: '1.75rem' }}
                        placeholder="0"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pipeline Stage *</label>
                    <div className="stage-selector-grid">
                      {stages.map(st => (
                        <button
                          type="button"
                          key={st.key}
                          className={`stage-selector-btn ${newStage === st.key ? 'active' : ''}`}
                          onClick={() => handleNewStageChange(st.key)}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Associated Contact *</label>
                  <select 
                    required 
                    value={newContactId} 
                    onChange={(e) => setNewContactId(e.target.value)} 
                    className="form-select"
                  >
                    <option value="">-- Select a contact --</option>
                    {contacts.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
                    ))}
                  </select>
                  {newContactId && (
                    <div style={{ marginTop: '0.25rem', fontSize: '0.725rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span>Associated Company:</span>
                      <strong style={{ color: 'var(--text-secondary)' }}>
                        {contacts.find(c => c.id === newContactId)?.company || 'N/A'}
                      </strong>
                    </div>
                  )}
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Expected Close Date</label>
                    <input 
                      type="date" 
                      value={newCloseDate} 
                      min="2020-01-01"
                      max="2040-12-31"
                      onChange={(e) => handleDateChange(e.target.value, setNewCloseDate)} 
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Win Probability</span>
                      <span style={{ fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{newProbability}%</span>
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', height: '38px' }}>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={newProbability} 
                        onChange={(e) => setNewProbability(Number(e.target.value))} 
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Deal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Deal Modal */}
      {showEditModal && selectedDeal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Deal: {selectedDeal.name}</h3>
              <button className="btn-icon" onClick={() => { setShowEditModal(false); setSelectedDeal(null); }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Deal Title *</label>
                  <input 
                    type="text" 
                    required 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)} 
                    className="form-input" 
                  />
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Deal Value (USD) *</label>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <span style={{ position: 'absolute', left: '0.875rem', fontWeight: 650, color: 'var(--text-muted)' }}>$</span>
                      <input 
                        type="number" 
                        required 
                        min="0"
                        value={editValue || ''} 
                        onChange={(e) => setEditValue(Number(e.target.value))} 
                        className="form-input"
                        style={{ paddingLeft: '1.75rem' }}
                        placeholder="0"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pipeline Stage *</label>
                    <div className="stage-selector-grid">
                      {stages.map(st => (
                        <button
                          type="button"
                          key={st.key}
                          className={`stage-selector-btn ${editStage === st.key ? 'active' : ''}`}
                          onClick={() => handleEditStageChange(st.key)}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Associated Contact</label>
                  <select 
                    value={editContactId} 
                    onChange={(e) => setEditContactId(e.target.value)} 
                    className="form-select"
                  >
                    {contacts.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
                    ))}
                  </select>
                  {editContactId && (
                    <div style={{ marginTop: '0.25rem', fontSize: '0.725rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span>Associated Company:</span>
                      <strong style={{ color: 'var(--text-secondary)' }}>
                        {contacts.find(c => c.id === editContactId)?.company || 'N/A'}
                      </strong>
                    </div>
                  )}
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Expected Close Date</label>
                    <input 
                      type="date" 
                      value={editCloseDate} 
                      min="2020-01-01"
                      max="2040-12-31"
                      onChange={(e) => handleDateChange(e.target.value, setEditCloseDate)} 
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Win Probability</span>
                      <span style={{ fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{editProbability}%</span>
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', height: '38px' }}>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={editProbability} 
                        onChange={(e) => setEditProbability(Number(e.target.value))} 
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button 
                  type="button" 
                  className="btn btn-danger" 
                  onClick={() => handleDelete(selectedDeal.id)}
                >
                  <Trash2 size={16} />
                  <span>Delete Deal</span>
                </button>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => { setShowEditModal(false); setSelectedDeal(null); }}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
