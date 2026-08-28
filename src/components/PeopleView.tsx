import React from 'react';
import type { Member, Task } from '../types';
import { Users, Mail, TrendingUp } from 'lucide-react';
import { Progress, ProgressLabel, ProgressTrack, ProgressValue } from './AnimateUiComponents';

interface PeopleViewProps {
  members: Member[];
  tasks: Task[];
}

export const PeopleView: React.FC<PeopleViewProps> = ({ members, tasks }) => {
  // Define skills matrix headers
  const matrixHeaders = ['UX Design', 'UI Design', 'React / FE', 'Node / BE', 'Research', 'Operations', 'QA'];

  const hasSkill = (member: Member, skillKey: string): boolean => {
    const s = skillKey.toLowerCase();
    return member.skills.some(memberSkill => {
      const ms = memberSkill.toLowerCase();
      if (s === 'ux design') return ms.includes('ux') || ms.includes('wireframe') || ms.includes('discovery');
      if (s === 'ui design') return ms.includes('ui') || ms.includes('figma') || ms.includes('design system');
      if (s === 'react / fe') return ms.includes('react') || ms.includes('typescript') || ms.includes('frontend');
      if (s === 'node / be') return ms.includes('node') || ms.includes('postgresql') || ms.includes('system architecture');
      if (s === 'research') return ms.includes('research') || ms.includes('market') || ms.includes('competitor');
      if (s === 'operations') return ms.includes('scheduling') || ms.includes('operations') || ms.includes('process');
      if (s === 'qa') return ms.includes('qa') || ms.includes('test') || ms.includes('validation');
      return false;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div className="sharp-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 0 }}>
        <div>
          <h2 style={{ margin: 0, fontWeight: 800 }}>RESOURCE ALLOCATIONS</h2>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
            Track developer allocation, specialist availability, and skills distribution matrices.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
        
        {/* MEMBERS LIST WITH WORKLOAD */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header">
            <h3 className="sharp-card-title">
              <Users size={18} /> PROJECT X SPECIALISTS
            </h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {members.map(member => {
              const activeMemberTasks = tasks.filter(t => t.assigneeId === member.id && t.status !== 'COMPLETED');
              const totalAllocatedHours = activeMemberTasks.reduce((sum, t) => sum + t.estimatedEffort, 0);
              const utilization = Math.round((totalAllocatedHours / member.availabilityHours) * 100);
              const isOverloaded = utilization > 100;

              return (
                <div 
                  key={member.id} 
                  style={{ 
                    border: 'var(--border-thin)', 
                    padding: '16px', 
                    backgroundColor: 'var(--color-surface-secondary)',
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div 
                        className="mono-text"
                        style={{ 
                          width: '38px', 
                          height: '38px', 
                          backgroundColor: 'var(--color-primary-teal)', 
                          color: 'var(--color-bg-light)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          fontSize: '14px',
                          fontWeight: 800,
                          border: 'var(--border-thin)',
                          borderRadius: '4px'
                        }}
                      >
                        {member.avatarText}
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontWeight: 800, fontSize: '13px' }}>{member.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                          <span>{member.role}</span>
                          <span>&bull;</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Mail size={11} /> {member.email}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <span className={`sharp-badge ${isOverloaded ? 'sharp-badge-danger' : utilization > 70 ? 'sharp-badge-warning' : 'sharp-badge-success'}`}>
                        {isOverloaded ? 'OVERLOADED' : utilization > 70 ? 'HIGH' : 'HEALTHY'}
                      </span>
                    </div>
                  </div>

                  {/* Skills tags */}
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {member.skills.map(skill => (
                      <span key={skill} className="sharp-badge" style={{ fontSize: '10px' }}>{skill}</span>
                    ))}
                  </div>

                  {/* Utilization Progress Bar */}
                  <div style={{ marginTop: '4px' }}>
                    <Progress value={Math.min(utilization, 100)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <ProgressLabel>
                          WEEKLY UTILIZATION ({totalAllocatedHours}h / {member.availabilityHours}h)
                        </ProgressLabel>
                        <ProgressValue />
                      </div>
                      <ProgressTrack />
                    </Progress>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SKILLS MATRIX */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header">
            <h3 className="sharp-card-title">
              <TrendingUp size={18} /> SKILLS DISTRIBUTION MATRIX
            </h3>
          </div>
          
          <table className="sharp-table">
            <thead>
              <tr>
                <th>Member</th>
                {matrixHeaders.map(h => (
                  <th key={h} style={{ fontSize: '10px', padding: '8px 4px', textAlign: 'center' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {members.map(member => (
                <tr key={member.id}>
                  <td style={{ fontWeight: 700, fontSize: '11.5px' }}>{member.name.split(' ')[0]}</td>
                  {matrixHeaders.map(header => {
                    const ok = hasSkill(member, header);
                    return (
                      <td key={header} style={{ textAlign: 'center', fontSize: '15px', color: ok ? 'var(--color-primary-teal)' : 'var(--color-text-secondary)' }}>
                        {ok ? '●' : '-'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '16px', lineHeight: '1.4' }}>
            * This matrix is referenced by the AI scheduling and allocation agent to automatically suggest task assignments based on specialization profiles.
          </p>
        </div>

      </div>

    </div>
  );
};
