import React, { useState } from 'react';
import type { Requirement, Venture, Member } from '../types';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from './AnimateUiComponents';

interface RequirementsViewProps {
  requirements: Requirement[];
  ventures: Venture[];
  members: Member[];
  onCreateRequirement: (req: Omit<Requirement, 'id' | 'commentsCount' | 'clientVisible'>) => void;
}

export const RequirementsView: React.FC<RequirementsViewProps> = ({
  requirements,
  ventures,
  members,
  onCreateRequirement
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newVentureId, setNewVentureId] = useState(ventures[0]?.id || '');
  const [newCategory, setNewCategory] = useState('');
  const [newPriority, setNewPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'>('MEDIUM');
  const [newOwnerId, setNewOwnerId] = useState(members[0]?.id || '');
  const [newDeadline, setNewDeadline] = useState('2026-09-10');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newVentureId) return;

    onCreateRequirement({
      title: newTitle,
      description: newDesc,
      ventureId: newVentureId,
      category: newCategory || 'General',
      priority: newPriority,
      requesterId: 'mem-1', // current user default
      ownerId: newOwnerId,
      status: 'NEW',
      deadline: newDeadline,
      dependencies: []
    });

    // Reset
    setNewTitle('');
    setNewDesc('');
    setNewCategory('');
    setNewPriority('MEDIUM');
    setNewDeadline('2026-09-10');
    setShowAddModal(false);
  };

  return (
    <div>
      <div className="sharp-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, fontWeight: 800, color: 'var(--color-primary-dark)' }}>REQUIREMENTS MANAGEMENT</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Review, triage, and map product features and technical requirements.
          </p>
        </div>
        <button className="sharp-btn sharp-btn-primary" onClick={() => setShowAddModal(true)}>
          New Requirement
        </button>
      </div>

      <div className="sharp-card">
        <table className="sharp-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title & Description</th>
              <th>Venture</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Owner</th>
              <th>Deadline</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {requirements.map(req => {
              const venture = ventures.find(v => v.id === req.ventureId);
              const owner = members.find(m => m.id === req.ownerId);
              
              return (
                <tr key={req.id}>
                  <td className="mono-text" style={{ fontWeight: 700 }}>{req.id}</td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{req.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{req.description}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>
                      {venture?.name || 'Unknown'}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{req.category}</td>
                  <td>
                    <span className={`sharp-badge ${
                      req.priority === 'CRITICAL' ? 'sharp-badge-danger' : 
                      req.priority === 'HIGH' ? 'sharp-badge-warning' : 'sharp-badge-primary'
                    }`}>
                      {req.priority}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{owner?.name || 'Unassigned'}</td>
                  <td className="mono-text" style={{ fontSize: '0.8rem' }}>{req.deadline}</td>
                  <td>
                    <span className={`sharp-badge ${
                      req.status === 'COMPLETED' ? 'sharp-badge-success' :
                      req.status === 'BLOCKED' ? 'sharp-badge-danger' :
                      req.status === 'IN PROGRESS' ? 'sharp-badge-warning' : 'sharp-badge-primary'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Dialog for Creating Requirement */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Requirement</DialogTitle>
            <DialogDescription>Link technical specs and feature parameters to a startup project.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Linked Venture *</label>
              <select 
                className="form-control" 
                value={newVentureId} 
                onChange={e => setNewVentureId(e.target.value)}
              >
                {ventures.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Requirement Title *</label>
              <input 
                type="text" 
                className="form-control" 
                required 
                value={newTitle} 
                onChange={e => setNewTitle(e.target.value)} 
                placeholder="e.g. JWT Auth system"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Detailed Description *</label>
              <textarea 
                className="form-control" 
                rows={3} 
                required 
                value={newDesc} 
                onChange={e => setNewDesc(e.target.value)}
                placeholder="Describe what must be achieved and acceptance criteria..."
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={newCategory} 
                  onChange={e => setNewCategory(e.target.value)} 
                  placeholder="e.g. Backend Security"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select 
                  className="form-control" 
                  value={newPriority} 
                  onChange={e => setNewPriority(e.target.value as any)}
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Owner</label>
                <select 
                  className="form-control" 
                  value={newOwnerId} 
                  onChange={e => setNewOwnerId(e.target.value)}
                >
                  {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Target Deadline</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={newDeadline} 
                  onChange={e => setNewDeadline(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="sharp-btn sharp-btn-primary" style={{ width: '100%', marginTop: '10px' }}>
              Create Requirement
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
