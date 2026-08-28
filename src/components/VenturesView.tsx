import React, { useState } from 'react';
import type { Venture, Project, Requirement, Task, Document, Meeting, Member } from '../types';
import { 
  FileText, 
  ChevronRight, 
  Shield, 
  Send, 
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  Progress, 
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Switch, 
  Tabs, 
  TabsList, 
  TabsTrigger, 
  TabsContents, 
  TabsContent
} from './AnimateUiComponents';

interface VenturesViewProps {
  ventures: Venture[];
  projects: Project[];
  requirements: Requirement[];
  tasks: Task[];
  members: Member[];
  documents: Document[];
  meetings: Meeting[];
  selectedVentureId: string | null;
  onSelectVenture: (id: string | null) => void;
  onCreateVenture: (v: Omit<Venture, 'id' | 'health'>) => void;
  onNavigateToView: (view: string, targetId?: string) => void;
}

export const VenturesView: React.FC<VenturesViewProps> = ({
  ventures,
  projects,
  requirements,
  tasks,
  members,
  documents,
  meetings,
  selectedVentureId,
  onSelectVenture,
  onCreateVenture,
  onNavigateToView
}) => {
  const [isFounderPortal, setIsFounderPortal] = useState<boolean>(false);
  const [newVentureName, setNewVentureName] = useState('');
  const [newVentureDesc, setNewVentureDesc] = useState('');
  const [newVentureFounder, setNewVentureFounder] = useState('');
  const [newVentureCategory, setNewVentureCategory] = useState('EdTech');
  const [newVentureStage, setNewVentureStage] = useState<'IDEA' | 'DISCOVERY' | 'VALIDATION' | 'CONCEPT' | 'MVP' | 'PROTOTYPE' | 'TESTING' | 'LAUNCH PREPARATION' | 'LAUNCH' | 'GROWTH'>('IDEA');

  // Founder Request form states
  const [reqType, setReqType] = useState('Product');
  const [reqTitle, setReqTitle] = useState('');
  const [reqDesc, setReqDesc] = useState('');
  const [reqPriority, setReqPriority] = useState('HIGH');
  const [reqDeadline, setReqDeadline] = useState('');
  const [requestsList, setRequestsList] = useState<any[]>([
    { id: 'FR-101', type: 'Product', title: 'Update adaptive module intervals', description: 'Decrease time triggers from 5s to 3s.', priority: 'HIGH', status: 'IN TRIAGE' }
  ]);

  const handleRegisterVenture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVentureName) return;

    onCreateVenture({
      name: newVentureName,
      logoText: newVentureName.substring(0, 2).toUpperCase(),
      description: newVentureDesc,
      category: newVentureCategory,
      industry: newVentureCategory + ' Solutions',
      founders: [newVentureFounder || 'Project X Incubator'],
      teamIds: ['mem-1'],
      creationDate: new Date().toISOString().split('T')[0],
      stage: newVentureStage,
      projectLeadId: 'mem-1',
      priority: 'MEDIUM',
      status: 'ACTIVE',
      riskLevel: 'LOW'
    });

    setNewVentureName('');
    setNewVentureDesc('');
    setNewVentureFounder('');
  };

  const handleFounderRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqTitle) return;

    const newRequest = {
      id: `FR-${Math.floor(100 + Math.random() * 900)}`,
      type: reqType,
      title: reqTitle,
      description: reqDesc,
      priority: reqPriority,
      status: 'IN TRIAGE'
    };

    setRequestsList([newRequest, ...requestsList]);
    setReqTitle('');
    setReqDesc('');
    alert(`Automation Action: Founder Request submitted. AI has parsed this, logged the task, and notified Arjun Mehta (Venture Lead) internally.`);
  };

  const getLeadName = (leadId: string) => {
    return members.find(m => m.id === leadId)?.name || 'Unassigned';
  };

  const activeVenture = ventures.find(v => v.id === selectedVentureId);

  if (!activeVenture) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        
        {/* Header Title Card */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', fontWeight: 800 }}>
                ACTIVE STARTUPS PIPELINE
              </h2>
              <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
                Access and manage granular operations across all active and paused startups in the portfolio.
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '3.2fr 1.2fr', gap: '20px', alignItems: 'start' }}>
          
          {/* Portfolio Table Directory */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <div className="sharp-card-header">
              <h3 className="sharp-card-title">Venture Registry</h3>
              <span className="sharp-badge">{ventures.length} Registered</span>
            </div>
            
            <table className="sharp-table">
              <thead>
                <tr>
                  <th>VENTURE</th>
                  <th>STAGE</th>
                  <th>OVERALL HEALTH</th>
                  <th>PRIORITY</th>
                  <th>LEAD</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {ventures.map(v => (
                  <tr key={v.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div 
                          style={{ 
                            width: '32px', 
                            height: '32px', 
                            backgroundColor: 'var(--color-deep-teal)', 
                            color: 'var(--color-bg-light)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            fontWeight: 800,
                            border: 'var(--border-thin)',
                            borderRadius: '4px'
                          }}
                        >
                          {v.logoText}
                        </div>
                        <div>
                          <strong style={{ fontSize: '12px' }}>{v.name}</strong>
                          <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'block' }}>
                            {v.category} &bull; {v.founders.join(', ')}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="sharp-badge">{v.stage}</span>
                    </td>
                    <td>
                      {/* Composable Progress bar */}
                      <Progress value={v.health.overall} />
                    </td>
                    <td>
                      <span className={`sharp-badge ${v.priority === 'CRITICAL' ? 'sharp-badge-danger' : v.priority === 'HIGH' ? 'sharp-badge-warning' : 'sharp-badge-primary'}`}>
                        {v.priority}
                      </span>
                    </td>
                    <td style={{ fontSize: '11.5px' }}>{getLeadName(v.projectLeadId)}</td>
                    <td>
                      <button 
                        className="sharp-btn sharp-btn-primary" 
                        style={{ padding: '4px 8px', fontSize: '11px' }}
                        onClick={() => {
                          onSelectVenture(v.id);
                          setIsFounderPortal(false);
                        }}
                      >
                        Open Workspace <ChevronRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Register Venture Panel */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
              <h3 className="sharp-card-title">
                REGISTER NEW VENTURE
              </h3>
            </div>
            <form onSubmit={handleRegisterVenture} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="form-group">
                <label className="form-label">Startup Name</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={newVentureName}
                  onChange={e => setNewVentureName(e.target.value)}
                  placeholder="e.g. ZenFlow" 
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Primary Founder</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={newVentureFounder}
                  onChange={e => setNewVentureFounder(e.target.value)}
                  placeholder="e.g. Kenji Sato"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Industry Category</label>
                <select 
                  className="form-control"
                  value={newVentureCategory}
                  onChange={e => setNewVentureCategory(e.target.value)}
                >
                  <option value="EdTech">EdTech</option>
                  <option value="MedTech">MedTech</option>
                  <option value="Logistics">Logistics</option>
                  <option value="CleanTech">CleanTech</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Current Pipeline Stage</label>
                <select 
                  className="form-control"
                  value={newVentureStage}
                  onChange={e => setNewVentureStage(e.target.value as any)}
                >
                  <option value="IDEA">IDEA</option>
                  <option value="DISCOVERY">DISCOVERY</option>
                  <option value="VALIDATION">VALIDATION</option>
                  <option value="CONCEPT">CONCEPT</option>
                  <option value="MVP">MVP</option>
                  <option value="PROTOTYPE">PROTOTYPE</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Workspace Description</label>
                <textarea 
                  className="form-control"
                  value={newVentureDesc}
                  onChange={e => setNewVentureDesc(e.target.value)}
                  placeholder="Short description..."
                  style={{ minHeight: '60px', resize: 'vertical' }}
                />
              </div>
              
              <button type="submit" className="sharp-btn sharp-btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                Register Profile
              </button>
            </form>
          </div>

        </div>

      </motion.div>
    );
  }

  // Else render selected Venture Workspace
  const activeProjList = projects.filter(p => p.ventureId === activeVenture.id);
  const activeReqList = requirements.filter(r => r.ventureId === activeVenture.id);
  const activeTaskList = tasks.filter(t => t.ventureId === activeVenture.id);
  const activeDocList = documents.filter(d => d.ventureId === activeVenture.id);
  const activeMeetList = meetings.filter(m => m.ventureId === activeVenture.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      
      {/* Workspace Header Dashboard */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              className="sharp-btn" 
              onClick={() => onSelectVenture(null)}
              style={{ padding: '6px 12px' }}
            >
              Back to Registry
            </button>
            <div 
              style={{ 
                width: '42px', 
                height: '42px', 
                backgroundColor: 'var(--color-deep-teal)', 
                color: 'var(--color-bg-light)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontWeight: 800,
                fontSize: '1.2rem',
                border: 'var(--border-thin)',
                borderRadius: '6px'
              }}
            >
              {activeVenture.logoText}
            </div>
            <div>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '1.3rem', fontWeight: 800, textTransform: 'uppercase' }}>
                {activeVenture.name.toUpperCase()} WORKSPACE
                {isFounderPortal && <span style={{ marginLeft: '10px', fontSize: '0.72rem', verticalAlign: 'middle' }} className="sharp-badge sharp-badge-warning">FOUNDER PORTAL VIEW</span>}
              </h2>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                Stage: {activeVenture.stage} &bull; Lead: {getLeadName(activeVenture.projectLeadId)} &bull; Health: {activeVenture.health.overall}%
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {/* Custom Premium switch component for Founder Portal toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'var(--border-thin)', padding: '6px 12px', borderRadius: '8px', backgroundColor: 'var(--color-bg-light)' }}>
              <Shield size={14} style={{ color: 'var(--color-primary-teal)' }} />
              <span style={{ fontSize: '11px', fontWeight: 700 }}>Founder Portal</span>
              <Switch checked={isFounderPortal} onChange={setIsFounderPortal} />
            </div>
          </div>
        </div>
      </div>

      {isFounderPortal ? (
        /* FOUNDER / CLIENT PORTAL VIEW */
        <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1.2fr', gap: '20px', alignItems: 'start' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Onboarding milestones */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header">
                <h3 className="sharp-card-title">Shared Milestones progress</h3>
                <span className="sharp-badge">On Track</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Progress value={100} label="Product Discovery & Benchmarking" />
                <Progress value={75} label="MVP Wireframes Design" />
                <Progress value={20} label="Development & QA Testing" />
              </div>
            </div>

            {/* Client-visible Requirements & Tasks */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header">
                <h3 className="sharp-card-title">ACTIVE WORK & TASKS</h3>
                <span className="sharp-badge">Shared View</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeTaskList.filter(t => t.clientVisible).map(t => (
                  <div 
                    key={t.id} 
                    style={{ 
                      padding: '10px 12px', 
                      border: 'var(--border-thin)', 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: 'var(--color-surface-secondary)',
                      borderRadius: '8px'
                    }}
                  >
                    <div>
                      <span className="mono-text" style={{ fontSize: '10px', color: 'var(--color-text-secondary)', marginRight: '6px' }}>[{t.id}]</span>
                      <strong style={{ fontSize: '12px' }}>{t.title}</strong>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'block', marginTop: '2px' }}>
                        Due: {t.dueDate}
                      </span>
                    </div>
                    <span className="sharp-badge">{t.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client-visible Documents */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header">
                <h3 className="sharp-card-title">SHARED DOCUMENTS</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                {activeDocList.filter(d => d.clientVisible).map(doc => (
                  <div 
                    key={doc.id} 
                    style={{ 
                      border: 'var(--border-thin)', 
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      backgroundColor: 'var(--color-surface-secondary)',
                      borderRadius: '8px'
                    }}
                  >
                    <FileText size={18} style={{ color: 'var(--color-primary-teal)' }} />
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ fontSize: '12px', display: 'block', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {doc.name}
                      </strong>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                        v{doc.version} &bull; {doc.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Founder Request & Feedback Portal */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Request Submission Panel */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
                <h3 className="sharp-card-title">
                  <Send size={12} style={{ marginRight: '4px' }} /> SUBMIT WORK REQUEST
                </h3>
              </div>
              <form onSubmit={handleFounderRequestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">Request Type</label>
                  <select 
                    className="form-control"
                    value={reqType}
                    onChange={e => setReqType(e.target.value)}
                  >
                    <option value="Product">Product Change</option>
                    <option value="Research">Research Study</option>
                    <option value="QA">Bug Report</option>
                    <option value="Business">Business Advice</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Request Title</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={reqTitle}
                    onChange={e => setReqTitle(e.target.value)}
                    placeholder="Brief objective..."
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select 
                    className="form-control"
                    value={reqPriority}
                    onChange={e => setReqPriority(e.target.value)}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Desired Deadline</label>
                  <input 
                    type="date" 
                    className="form-control"
                    value={reqDeadline}
                    onChange={e => setReqDeadline(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description Details</label>
                  <textarea 
                    className="form-control" 
                    value={reqDesc}
                    onChange={e => setReqDesc(e.target.value)}
                    placeholder="Provide context..."
                    style={{ minHeight: '60px', resize: 'vertical' }}
                  />
                </div>
                <button type="submit" className="sharp-btn sharp-btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                  Submit Request
                </button>
              </form>
            </div>

            {/* Submitted requests statuses log */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <h3 className="sharp-card-title" style={{ marginBottom: '10px' }}>
                <MessageSquare size={14} style={{ marginRight: '4px' }} /> REQUEST LOG
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {requestsList.map(req => (
                  <div key={req.id} style={{ border: 'var(--border-thin)', padding: '10px', fontSize: '11px', backgroundColor: 'var(--color-surface-secondary)', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                      <strong style={{ color: 'var(--color-primary-teal)' }}>{req.id}</strong>
                      <span className="sharp-badge" style={{ fontSize: '9px' }}>{req.status}</span>
                    </div>
                    <div>{req.title}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* INTERNAL STUDIO OPERATIVE WORKSPACE */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview & Health</TabsTrigger>
              <TabsTrigger value="projects">Active Projects ({activeProjList.length})</TabsTrigger>
              <TabsTrigger value="work">Requirements & Work ({activeTaskList.length})</TabsTrigger>
              <TabsTrigger value="docs">Documents ({activeDocList.length})</TabsTrigger>
              <TabsTrigger value="meetings">Meetings ({activeMeetList.length})</TabsTrigger>
            </TabsList>
            
            <TabsContents>
              <TabsContent value="overview">
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '20px', alignItems: 'start' }}>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Granular health scorecard matrix */}
                    <div className="sharp-card" style={{ margin: 0 }}>
                      <div className="sharp-card-header">
                        <h3 className="sharp-card-title">Granular Health Scorecard</h3>
                        <span className="sharp-badge sharp-badge-primary">Metrics System</span>
                      </div>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                        {[
                          { label: 'PRODUCT', value: activeVenture.health.product },
                          { label: 'BUSINESS', value: activeVenture.health.business },
                          { label: 'TECH', value: activeVenture.health.tech },
                          { label: 'DESIGN', value: activeVenture.health.design },
                          { label: 'RESEARCH', value: activeVenture.health.research },
                          { label: 'OPERATIONS', value: activeVenture.health.operations },
                          { label: 'TEAM', value: activeVenture.health.team },
                          { label: 'FINANCE', value: activeVenture.health.finance }
                        ].map(metric => (
                          <div key={metric.label} style={{ border: 'var(--border-thin)', padding: '12px', borderRadius: '8px', backgroundColor: 'var(--color-surface-secondary)' }}>
                            <Progress value={metric.value}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <ProgressLabel>{metric.label}</ProgressLabel>
                                <ProgressValue />
                              </div>
                              <ProgressTrack />
                            </Progress>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Outcomes Tracking */}
                    <div className="sharp-card" style={{ margin: 0 }}>
                      <div className="sharp-card-header">
                        <h3 className="sharp-card-title">Venture Building Outcomes</h3>
                      </div>
                      <div style={{ borderLeft: '3px solid var(--color-primary-teal)', padding: '12px', backgroundColor: 'var(--color-surface-secondary)', borderRadius: '8px' }}>
                        <p style={{ margin: 0, fontSize: '12px', fontStyle: 'italic', color: 'var(--color-text-primary)' }}>
                          "{activeVenture.outcomeInfo || 'No validation experiments tracked yet for this startup stage.'}"
                        </p>
                      </div>
                    </div>

                    {/* Problem definition */}
                    <div className="sharp-card" style={{ margin: 0 }}>
                      <h3 className="sharp-card-title" style={{ marginBottom: '10px' }}>Problem pitch</h3>
                      <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>{activeVenture.description}</p>
                    </div>

                  </div>

                  {/* Sidebar stats panel */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="sharp-card" style={{ margin: 0 }}>
                      <h3 className="sharp-card-title" style={{ marginBottom: '12px' }}>Workspace Stats</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Active Projects</span>
                          <strong className="mono-text">{activeProjList.length}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Tracked Requirements</span>
                          <strong className="mono-text">{activeReqList.length}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Active Tasks</span>
                          <strong className="mono-text">{activeTaskList.length}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Shared Documents</span>
                          <strong className="mono-text">{activeDocList.length}</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </TabsContent>

              <TabsContent value="projects">
                <div className="sharp-card" style={{ margin: 0 }}>
                  <div className="sharp-card-header">
                    <h3 className="sharp-card-title">Initiated Projects</h3>
                  </div>
                  <table className="sharp-table">
                    <thead>
                      <tr>
                        <th>PROJECT NAME</th>
                        <th>START DATE</th>
                        <th>DEADLINE</th>
                        <th>PRIORITY</th>
                        <th>STATUS</th>
                        <th>BUDGET ASSIGNED</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeProjList.map(p => (
                        <tr key={p.id}>
                          <td style={{ fontWeight: 700 }}>
                            <a 
                              style={{ cursor: 'pointer', textDecoration: 'underline', color: 'var(--color-primary-teal)' }}
                              onClick={() => onNavigateToView('projects', p.id)}
                            >
                              {p.name}
                            </a>
                          </td>
                          <td>{p.startDate}</td>
                          <td>{p.deadline}</td>
                          <td>
                            <span className="sharp-badge">{p.priority}</span>
                          </td>
                          <td>
                            <span className="sharp-badge sharp-badge-primary">{p.status}</span>
                          </td>
                          <td style={{ fontSize: '11.5px' }}>{p.budgetInfo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="work">
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '20px', alignItems: 'start' }}>
                  
                  {/* Requirements Hub */}
                  <div className="sharp-card" style={{ margin: 0 }}>
                    <div className="sharp-card-header">
                      <h3 className="sharp-card-title">Requirements Hub</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {activeReqList.map(req => (
                        <div key={req.id} style={{ border: 'var(--border-thin)', padding: '12px', backgroundColor: 'var(--color-surface-secondary)', borderRadius: '8px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <strong style={{ fontSize: '12px' }}>{req.title}</strong>
                            <span className="sharp-badge" style={{ fontSize: '9px' }}>{req.status}</span>
                          </div>
                          <p style={{ margin: 0, fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: '1.3' }}>
                            {req.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tasks List */}
                  <div className="sharp-card" style={{ margin: 0 }}>
                    <div className="sharp-card-header">
                      <h3 className="sharp-card-title">Workspace Active Tasks</h3>
                    </div>
                    <table className="sharp-table">
                      <thead>
                        <tr>
                          <th>TASK</th>
                          <th>TEAM</th>
                          <th>STATUS</th>
                          <th>ASSIGNEE</th>
                          <th>DUE DATE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeTaskList.map(t => (
                          <tr key={t.id}>
                            <td>
                              <div style={{ fontWeight: 600, fontSize: '12px' }}>{t.title}</div>
                              <span className="mono-text" style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>[{t.id}]</span>
                            </td>
                            <td>{t.team}</td>
                            <td>
                              <span className="sharp-badge">{t.status}</span>
                            </td>
                            <td>{getLeadName(t.assigneeId)}</td>
                            <td>{t.dueDate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                </div>
              </TabsContent>

              <TabsContent value="docs">
                <div className="sharp-card" style={{ margin: 0 }}>
                  <div className="sharp-card-header">
                    <h3 className="sharp-card-title">Shared & Internal Documentation</h3>
                  </div>
                  <table className="sharp-table">
                    <thead>
                      <tr>
                        <th>DOCUMENT NAME</th>
                        <th>TYPE</th>
                        <th>VERSION</th>
                        <th>DATE CREATED</th>
                        <th>VISIBILITY</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeDocList.map(doc => (
                        <tr key={doc.id}>
                          <td style={{ fontWeight: 700 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <FileText size={14} style={{ color: 'var(--color-primary-teal)' }} />
                              <span>{doc.name}</span>
                            </div>
                          </td>
                          <td>{doc.type}</td>
                          <td className="mono-text">v{doc.version}</td>
                          <td>{doc.date}</td>
                          <td>
                            <span className={`sharp-badge ${doc.clientVisible ? 'sharp-badge-success' : 'sharp-badge-primary'}`}>
                              {doc.clientVisible ? 'Client Visible' : 'Internal Only'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="meetings">
                <div className="sharp-card" style={{ margin: 0 }}>
                  <div className="sharp-card-header">
                    <h3 className="sharp-card-title">Meeting Minutes & Logs</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {activeMeetList.map(meet => (
                      <div key={meet.id} style={{ border: 'var(--border-thin)', padding: '16px', backgroundColor: 'var(--color-surface-secondary)', borderRadius: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 'var(--border-thin)', paddingBottom: '6px', marginBottom: '10px' }}>
                          <strong style={{ fontSize: '13px' }}>{meet.title}</strong>
                          <span className="mono-text" style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                            {meet.date} &bull; {meet.time}
                          </span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                          <strong>Agenda:</strong> {meet.agenda}
                        </div>
                        {meet.decisions.length > 0 && (
                          <div style={{ fontSize: '11.5px', color: 'var(--color-text-primary)' }}>
                            <strong>Key Decisions Logged:</strong>
                            <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px' }}>
                              {meet.decisions.map((d, idx) => <li key={idx}>{d}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </TabsContents>
          </Tabs>

        </div>
      )}

    </motion.div>
  );
};
