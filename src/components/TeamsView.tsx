import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  Zap, 
  TrendingUp, 
  Sparkles,
  MessageSquare,
  Eye
} from 'lucide-react';
import { 
  Progress, 
  ProgressTrack, 
  AvatarGroup,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContents,
  TabsContent,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose
} from './AnimateUiComponents';

interface TeamMember {
  name: string;
  role: string;
  status: 'Active' | 'Overloaded' | 'Away';
  responsibility: string;
  capacity: number;
  project: string;
  tasksCount: number;
  avatarText: string;
}

interface Team {
  id: string;
  name: string;
  description: string;
  project: string;
  lead: string;
  utilization: number;
  health: string;
  skillsGap: string[];
  members: TeamMember[];
}

export const TeamsView: React.FC = () => {
  const teams: Team[] = [
    {
      id: 'team-1',
      name: 'Alpha Core Devs',
      description: 'Core decentralized architecture development and local SLM model integrations.',
      lead: 'Arjun Mehta',
      project: 'Project X Platform Integration',
      utilization: 84,
      health: 'Optimal',
      skillsGap: ['Rust Edge Expert', 'CUDA Optimizer'],
      members: [
        { name: 'Arjun Mehta', role: 'Lead GNN Architecture', status: 'Active', responsibility: 'Model routing weights configuration & relation links mapping', capacity: 80, project: 'Project X', tasksCount: 3, avatarText: 'AM' },
        { name: 'Dheeraj Kumar', role: 'Backend / Fog Nodes Routing', status: 'Active', responsibility: 'Edge server routing and local SQLite sync pools execution', capacity: 88, project: 'Project X', tasksCount: 2, avatarText: 'DK' }
      ]
    },
    {
      id: 'team-2',
      name: 'UI/UX & Branding Studio',
      description: 'Visual interfaces, micro-animations, layout styling patterns, and branding guidelines.',
      lead: 'Neha Sharma',
      project: 'Premium SAAS Dashboard redesign',
      utilization: 95,
      health: 'High Workload',
      skillsGap: ['3D Spine Animator', 'WebGL Specialist'],
      members: [
        { name: 'Neha Sharma', role: 'Chief Branding Designer', status: 'Overloaded', responsibility: 'UX visual structures, Google Font integrations, and animations config', capacity: 95, project: 'PROJECT X Makeover', tasksCount: 4, avatarText: 'NS' }
      ]
    }
  ];

  const [selectedTeamId, setSelectedTeamId] = useState<string>('team-1');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const activeTeam = teams.find(t => t.id === selectedTeamId) || teams[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
            Current Teams & Members
          </h2>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
            Track operational health indicators, balance loads, and explore talent capabilities.
          </p>
        </div>

        {/* Team Selector Pills */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {teams.map(t => (
            <button 
              key={t.id}
              className={`sharp-btn ${selectedTeamId === t.id ? 'sharp-btn-primary' : ''}`}
              onClick={() => {
                setSelectedTeamId(t.id);
              }}
              style={{ fontSize: '11px', padding: '6px 12px' }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '20px' }}>
        
        {/* Dynamic Detail Card with Tabs */}
        <div className="sharp-card" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="ai">AI Insights</TabsTrigger>
            </TabsList>

            <TabsContents>

              <TabsContent value="overview">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
                  <div>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 800 }}>{activeTeam.name}</h3>
                    <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                      {activeTeam.description}
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '12px' }}>
                    <div>
                      Team Lead: <strong>{activeTeam.lead}</strong>
                    </div>
                    <div>
                      Active Project: <strong>{activeTeam.project}</strong>
                    </div>
                    <div>
                      Health Status: <strong style={{ color: activeTeam.health === 'Optimal' ? 'var(--color-primary-teal)' : 'var(--color-health-yellow)' }}>{activeTeam.health}</strong>
                    </div>
                  </div>

                  {/* Progress workload bar */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                      <span>Overall Team Load Utilization</span>
                      <strong>{activeTeam.utilization}%</strong>
                    </div>
                    <Progress value={activeTeam.utilization}>
                      <ProgressTrack />
                    </Progress>
                  </div>

                  {/* Animated Avatar Group Preview */}
                  <div>
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                      TEAM MEMBERS
                    </h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <AvatarGroup>
                        {activeTeam.members.map((m, idx) => (
                          <div 
                            key={idx}
                            className="user-avatar"
                            onClick={() => setSelectedMember(m)}
                            style={{ 
                              cursor: 'pointer',
                              backgroundColor: 'var(--color-primary-teal)',
                              color: '#fff',
                              fontWeight: 800,
                              fontSize: '11px'
                            }}
                          >
                            {m.avatarText}
                          </div>
                        ))}
                      </AvatarGroup>
                      <span style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                        &bull; {activeTeam.members.length} members online
                      </span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="members">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '13px', fontWeight: 800 }}>MEMBER DIRECTORY & CAPACITY</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {activeTeam.members.map((m, idx) => (
                      <div 
                        key={idx}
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
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <div className="user-avatar" style={{ width: '28px', height: '28px', backgroundColor: 'var(--color-primary-teal)', color: '#fff', fontSize: '10px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {m.avatarText}
                            </div>
                            <div>
                              <div style={{ fontSize: '12.5px', fontWeight: 700 }}>{m.name}</div>
                              <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{m.role}</div>
                            </div>
                          </div>
                          <span className="sharp-badge" style={{ fontSize: '9px', backgroundColor: m.status === 'Active' ? 'rgba(106,166,170,0.1)' : 'rgba(185,87,87,0.1)', color: m.status === 'Active' ? 'var(--color-primary-teal)' : 'var(--color-health-red)' }}>
                            {m.status}
                          </span>
                        </div>

                        <div style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                          <strong>Responsibility:</strong> {m.responsibility}
                        </div>

                        <div style={{ display: 'flex', gap: '10px', borderTop: 'var(--border-light)', paddingTop: '8px', marginTop: '4px' }}>
                          <button 
                            className="sharp-btn"
                            onClick={() => setSelectedMember(m)}
                            style={{ fontSize: '10px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '2px' }}
                          >
                            <Eye size={11} /> View Profile
                          </button>
                          <button 
                            className="sharp-btn"
                            onClick={() => alert(`Redirecting to Chat to message ${m.name}`)}
                            style={{ fontSize: '10px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '2px' }}
                          >
                            <MessageSquare size={11} /> Message
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="projects">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', marginTop: '10px' }}>
                  <h3 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 800 }}>ACTIVE PROJECT ASSIGNMENT</h3>
                  <div style={{ padding: '14px', border: 'var(--border-thin)', borderRadius: '8px', backgroundColor: 'var(--color-white)' }}>
                    <div style={{ fontWeight: 800, marginBottom: '4px' }}>{activeTeam.project}</div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>Core milestones integration and deployment routines.</div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="tasks">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                  <h3 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 800 }}>MAPPED WORKLOAD ITEMS</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ padding: '10px 14px', border: 'var(--border-thin)', borderRadius: '6px', backgroundColor: 'var(--color-white)', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Verify local Weight parameters alignment</span>
                      <strong>IN PROGRESS</strong>
                    </div>
                    <div style={{ padding: '10px 14px', border: 'var(--border-thin)', borderRadius: '6px', backgroundColor: 'var(--color-white)', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>CUDA performance optimizer tests</span>
                      <strong>BACKLOG</strong>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ai">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '10px' }}>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: 800, color: 'var(--color-text-primary)' }}>AI COLLABORATION REPORT</h3>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <Sparkles size={16} color="var(--color-primary-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>
                      <strong>Internal restructurings:</strong> The team is currently missing skills for **{activeTeam.skillsGap.join(', ')}**. Scraper agents are actively searching the candidate registries.
                    </span>
                  </div>
                </div>
              </TabsContent>

            </TabsContents>
          </Tabs>

        </div>

        {/* Actionable Insights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Zap size={14} /> AI STRUCTURING INSIGHTS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <AlertTriangle size={16} color="var(--color-health-yellow)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong>Workload Alert:</strong> UI/UX Studio is approaching 95% utilization. Consider distributing WebGL or animator tasks to auxiliary specialists.
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <CheckCircle size={16} color="var(--color-primary-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong>Capacity Optimal:</strong> Alpha Core Dev team holds 16% resource headroom, ideal for upcoming pre-release GNN evaluations.
                </span>
              </div>
            </div>
          </div>

          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <TrendingUp size={14} /> COLLABORATION MAPPING
            </h3>
            <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
              AI models evaluate proximity matches between core teams to identify internal transfer prospects before hiring externally.
            </p>
          </div>

        </div>

      </div>

      {/* Member Profile Sheet Popup */}
      <Sheet open={selectedMember !== null} onOpenChange={(open) => { if (!open) setSelectedMember(null); }}>
        <SheetContent side="right">
          {selectedMember && (
            <>
              <SheetHeader>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '8px' }}>
                  <div className="user-avatar" style={{ width: '48px', height: '48px', backgroundColor: 'var(--color-primary-teal)', color: '#fff', fontSize: '18px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {selectedMember.avatarText}
                  </div>
                  <div>
                    <SheetTitle>{selectedMember.name}</SheetTitle>
                    <SheetDescription>{selectedMember.role}</SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '20px' }}>
                <div>
                  <strong>Current Project:</strong> {selectedMember.project}
                </div>
                <div>
                  <strong>Active Tasks:</strong> {selectedMember.tasksCount} tasks assigned
                </div>
                <div>
                  <strong>Responsibility:</strong> {selectedMember.responsibility}
                </div>
                <div>
                  <strong>Utilization Capacity:</strong> {selectedMember.capacity}%
                </div>
              </div>

              <SheetFooter>
                <SheetClose>
                  <button className="sharp-btn">Close</button>
                </SheetClose>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>

    </div>
  );
};
