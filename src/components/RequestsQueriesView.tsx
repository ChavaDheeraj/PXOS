import React, { useState } from 'react';
import { 
  FileCode, 
  Loader2 
} from 'lucide-react';

interface RequestQuery {
  id: string;
  requirement: string;
  category: string;
  role: string;
  skills: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'TRIAGED' | 'SCANNING' | 'COMPLETED';
}

export const RequestsQueriesView: React.FC = () => {
  const [queries, setQueries] = useState<RequestQuery[]>([
    {
      id: 'req-1',
      requirement: 'Need a UI/UX designer with gaming interface experience.',
      category: 'Design',
      role: 'Senior UI/UX Designer',
      skills: 'Figma, Unity UI, Blender',
      priority: 'HIGH',
      status: 'TRIAGED'
    },
    {
      id: 'req-2',
      requirement: 'Find technical co-founders with Graph Neural Network expertise.',
      category: 'Cofounder Discovery',
      role: 'Chief Technology Officer',
      skills: 'Python, PyG, GNNs, Vector Databases',
      priority: 'CRITICAL',
      status: 'SCANNING'
    }
  ]);

  const [inputReq, setInputReq] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Design');
  const [selectedRole, setSelectedRole] = useState('');
  const [inputSkills, setInputSkills] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'>('MEDIUM');

  const [isConverting, setIsConverting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputReq.trim()) return;

    setIsConverting(true);
    setTimeout(() => {
      const newQuery: RequestQuery = {
        id: `req-${Date.now()}`,
        requirement: inputReq.trim(),
        category: selectedCategory,
        role: selectedRole.trim() || 'Specialist',
        skills: inputSkills.trim() || 'General',
        priority: selectedPriority,
        status: 'PENDING'
      };

      setQueries(prev => [newQuery, ...prev]);
      setInputReq('');
      setSelectedRole('');
      setInputSkills('');
      setIsConverting(false);
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          REQUESTS & QUERIES SYSTEM
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Create and structure talent search queries. The AI system translates requirements into searchable parameters.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.8fr', gap: '20px' }}>
        
        {/* Create Requirement Form */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title">SUBMIT NEW REQUIREMENT</h3>
          </div>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                NATURAL LANGUAGE REQUIREMENT
              </label>
              <textarea 
                className="form-control"
                rows={3}
                placeholder="e.g., Looking for a 2D/3D animator for a short-term project..."
                value={inputReq}
                onChange={e => setInputReq(e.target.value)}
                required
                style={{ fontSize: '12px', padding: '8px 10px', resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                  CATEGORY
                </label>
                <select 
                  className="form-control"
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  style={{ fontSize: '11.5px', padding: '6px' }}
                >
                  <option value="Design">Design</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Cofounder Discovery">Cofounder Discovery</option>
                  <option value="Advisors">Advisors</option>
                  <option value="Research">Research</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                  PRIORITY
                </label>
                <select 
                  className="form-control"
                  value={selectedPriority}
                  onChange={e => setSelectedPriority(e.target.value as any)}
                  style={{ fontSize: '11.5px', padding: '6px' }}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                ROLE FIT (AUTO-DRAFT)
              </label>
              <input 
                type="text"
                className="form-control"
                placeholder="e.g., Lead Animator"
                value={selectedRole}
                onChange={e => setSelectedRole(e.target.value)}
                style={{ fontSize: '12px', padding: '8px' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                SKILLS (COMMA SEPARATED)
              </label>
              <input 
                type="text"
                className="form-control"
                placeholder="e.g., Spine, Blender, Maya"
                value={inputSkills}
                onChange={e => setInputSkills(e.target.value)}
                style={{ fontSize: '12px', padding: '8px' }}
              />
            </div>

            <button 
              type="submit" 
              className="sharp-btn sharp-btn-primary" 
              disabled={isConverting}
              style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '12px' }}
            >
              {isConverting ? (
                <>
                  <Loader2 size={14} className="spin" /> Structuring Query...
                </>
              ) : (
                <>Submit Query</>
              )}
            </button>

          </form>
        </div>

        {/* Requirements List */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileCode size={14} /> ACTIVE REQUIREMENTS QUEUE
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {queries.map(q => (
              <div 
                key={q.id} 
                style={{ 
                  border: 'var(--border-thin)', 
                  padding: '14px', 
                  borderRadius: '8px', 
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-text" style={{ fontSize: '9px', padding: '2px 4px', border: 'var(--border-thin)', borderRadius: '3px', color: 'var(--color-text-secondary)' }}>
                    {q.category}
                  </span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span 
                      className="sharp-badge" 
                      style={{ 
                        fontSize: '9px',
                        backgroundColor: q.priority === 'CRITICAL' ? 'rgba(185, 87, 87, 0.1)' : 'var(--color-surface-secondary)', 
                        color: q.priority === 'CRITICAL' ? 'var(--color-health-red)' : 'var(--color-text-primary)' 
                      }}
                    >
                      {q.priority}
                    </span>
                    <span 
                      className="sharp-badge" 
                      style={{ 
                        fontSize: '9px',
                        backgroundColor: q.status === 'COMPLETED' ? 'rgba(106, 166, 170, 0.1)' : 'var(--color-surface-secondary)', 
                        color: q.status === 'COMPLETED' ? 'var(--color-primary-teal)' : 'var(--color-text-primary)' 
                      }}
                    >
                      {q.status}
                    </span>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '12.5px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {q.requirement}
                </p>

                <div style={{ display: 'flex', gap: '10px', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                  <span>Role: <strong>{q.role}</strong></span>
                  <span>&bull;</span>
                  <span>Skills: <strong>{q.skills}</strong></span>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
};
