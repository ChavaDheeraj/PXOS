import React from 'react';
import { CheckSquare, Calendar, Folder } from 'lucide-react';
import { Progress, ProgressTrack } from './AnimateUiComponents';

export const MyWorkView: React.FC = () => {
  const myWorkload = [
    { id: 'task-101', title: 'Draft founder partnership agreement', project: 'Project X', urgency: 'CRITICAL', status: 'IN PROGRESS', progress: 65 },
    { id: 'task-102', title: 'Seed operational workspace templates', project: 'Project X', urgency: 'HIGH', status: 'READY', progress: 0 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          MY PERSONAL WORKSPACE
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Access your personal tasks, track project deadlines, and monitor assigned workflows.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.1fr 1fr', gap: '20px' }}>
        
        {/* Active Tasks list */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '14px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckSquare size={14} /> MY ASSIGNED TASKS & PROJECTS
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {myWorkload.map(w => (
              <div 
                key={w.id} 
                style={{ 
                  border: 'var(--border-thin)', 
                  padding: '16px', 
                  borderRadius: '8px', 
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span className="mono-text" style={{ fontSize: '9px', padding: '2px 4px', border: 'var(--border-thin)', borderRadius: '3px', color: 'var(--color-text-secondary)', marginRight: '6px' }}>
                      {w.project}
                    </span>
                    <strong style={{ fontSize: '13px' }}>{w.title}</strong>
                  </div>
                  <span 
                    className="sharp-badge" 
                    style={{ 
                      fontSize: '9px', 
                      backgroundColor: w.urgency === 'CRITICAL' ? 'rgba(185,87,87,0.1)' : 'var(--color-surface-secondary)',
                      color: w.urgency === 'CRITICAL' ? 'var(--color-health-red)' : 'var(--color-text-primary)'
                    }}
                  >
                    {w.urgency}
                  </span>
                </div>

                {/* Progress bar of task completion */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                    <span>Task Progress</span>
                    <strong>{w.progress}%</strong>
                  </div>
                  <Progress value={w.progress}>
                    <ProgressTrack />
                  </Progress>
                </div>

                <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                  <span>Task ID: <strong>{w.id}</strong></span>
                  <span style={{ color: 'var(--color-primary-teal)', cursor: 'pointer', fontWeight: 700 }}>
                    Mark Complete
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deadlines & Calendar sprints summaries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Deadlines */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Calendar size={14} /> UPCOMING DEADLINES
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <div style={{ borderLeft: '3px solid var(--color-health-red)', paddingLeft: '8px' }}>
                <div style={{ fontWeight: 800, color: 'var(--color-text-primary)' }}>Founder agreement draft</div>
                <div>Due: Sep 02 (in 6 days)</div>
              </div>
              <div style={{ borderLeft: '3px solid var(--color-health-yellow)', paddingLeft: '8px' }}>
                <div style={{ fontWeight: 800, color: 'var(--color-text-primary)' }}>Workspace templates seeding</div>
                <div>Due: Sep 05 (in 9 days)</div>
              </div>
            </div>
          </div>

          {/* Project Associations */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Folder size={14} /> MY ASSOCIATED TEAMS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
              <div>&bull; <strong>Alpha Core Devs</strong> (Lead Architect)</div>
              <div>&bull; <strong>UI/UX Branding Studio</strong> (PM Advisor)</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
