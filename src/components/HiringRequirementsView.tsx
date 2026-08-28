import React, { useState } from 'react';
import { Briefcase, ArrowUpRight } from 'lucide-react';

interface HiringRequirement {
  id: string;
  role: string;
  skills: string[];
  level: string;
  urgency: 'URGENT' | 'MEDIUM' | 'FUTURE';
  candidatesCount: number;
}

export const HiringRequirementsView: React.FC = () => {
  const [requirements, setRequirements] = useState<HiringRequirement[]>([
    {
      id: 'hir-1',
      role: 'Senior UI/UX Designer',
      skills: ['Figma', 'Spine', 'Gaming Interfaces'],
      level: 'Senior',
      urgency: 'URGENT',
      candidatesCount: 3
    },
    {
      id: 'hir-2',
      role: 'Rust Lead System Engineer',
      skills: ['Rust', 'WebAssembly', 'Edge Caching'],
      level: 'Lead / Principal',
      urgency: 'MEDIUM',
      candidatesCount: 1
    }
  ]);

  const [newRole, setNewRole] = useState('');
  const [newSkills, setNewSkills] = useState('');
  const [newLevel, setNewLevel] = useState('Senior');
  const [newUrgency, setNewUrgency] = useState<'URGENT' | 'MEDIUM' | 'FUTURE'>('MEDIUM');

  const handleAddRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRole.trim()) return;

    const req: HiringRequirement = {
      id: `hir-${Date.now()}`,
      role: newRole.trim(),
      skills: newSkills.split(',').map(s => s.trim()).filter(Boolean),
      level: newLevel,
      urgency: newUrgency,
      candidatesCount: 0
    };

    setRequirements(prev => [req, ...prev]);
    setNewRole('');
    setNewSkills('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          Hiring & Talent Requirements
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Define resource requirements to automatically kickstart AI-driven candidate discovery and matching pipelines.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.8fr', gap: '20px' }}>
        
        {/* Create Requirement Form */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              DEFINE HIRING POSITION
            </h3>
          </div>

          <form onSubmit={handleAddRequirement} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                ROLE TITLE
              </label>
              <input 
                type="text" 
                className="form-control"
                placeholder="e.g., Senior 3D Animator"
                value={newRole}
                onChange={e => setNewRole(e.target.value)}
                required
                style={{ fontSize: '12px', padding: '8px' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                REQUIRED SKILLS (COMMA SEPARATED)
              </label>
              <input 
                type="text" 
                className="form-control"
                placeholder="e.g., Spine, Unity, WebGL"
                value={newSkills}
                onChange={e => setNewSkills(e.target.value)}
                style={{ fontSize: '12px', padding: '8px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                  EXPERIENCE LEVEL
                </label>
                <select 
                  className="form-control"
                  value={newLevel}
                  onChange={e => setNewLevel(e.target.value)}
                  style={{ fontSize: '11.5px', padding: '6px' }}
                >
                  <option value="Junior">Junior (1-2y)</option>
                  <option value="Mid">Mid Level (3-5y)</option>
                  <option value="Senior">Senior (5-8y)</option>
                  <option value="Lead / Principal">Lead / Principal</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                  URGENCY
                </label>
                <select 
                  className="form-control"
                  value={newUrgency}
                  onChange={e => setNewUrgency(e.target.value as any)}
                  style={{ fontSize: '11.5px', padding: '6px' }}
                >
                  <option value="URGENT">Urgent</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="FUTURE">Future Project</option>
                </select>
              </div>
            </div>

            <button type="submit" className="sharp-btn sharp-btn-primary" style={{ width: '100%', padding: '10px', fontSize: '12px', marginTop: '6px' }}>
              Add Requirement
            </button>
          </form>
        </div>

        {/* Requirements Queue */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Briefcase size={14} /> ACTIVE HIRING PIPELINES
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {requirements.map(req => (
              <div 
                key={req.id} 
                style={{ 
                  border: 'var(--border-thin)', 
                  padding: '14px', 
                  borderRadius: '8px', 
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 800 }}>{req.role}</h4>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>Level: <strong>{req.level}</strong></span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span 
                      className="sharp-badge" 
                      style={{ 
                        fontSize: '9px',
                        backgroundColor: req.urgency === 'URGENT' ? 'rgba(185,87,87,0.1)' : 'var(--color-surface-secondary)', 
                        color: req.urgency === 'URGENT' ? 'var(--color-health-red)' : 'var(--color-text-primary)' 
                      }}
                    >
                      {req.urgency}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {req.skills.map((s, idx) => (
                    <code key={idx} style={{ fontSize: '10px', padding: '1px 4px', border: 'var(--border-thin)', borderRadius: '3px', backgroundColor: 'var(--color-surface-secondary)' }}>
                      {s}
                    </code>
                  ))}
                </div>

                <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>
                    Matched Prospects: <strong>{req.candidatesCount} candidates</strong>
                  </span>
                  <a href="#talent" style={{ color: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', gap: '2px', textDecoration: 'none', fontWeight: 700 }}>
                    Auto-Search Scrapers <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
};
