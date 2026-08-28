import React, { useState, useEffect } from 'react';
import type { Venture, Task, Meeting, HardwareResource, Member, Bug } from '../types';
import { 
  CheckSquare, 
  Calendar, 
  Layers, 
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  Progress, 
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  AvatarGroup, 
  Avatar, 
  AvatarFallback, 
  NotificationList, 
  CodeTabs,
  RadialIntro,
  ToggleGroup,
  ToggleGroupItem
} from './AnimateUiComponents';

interface DashboardViewProps {
  ventures: Venture[];
  tasks: Task[];
  meetings: Meeting[];
  hardware: HardwareResource[];
  currentUser: Member;
  bugs: Bug[];
  onAddTaskClick: () => void;
  onAddVentureClick: () => void;
  onNavigateToView: (view: string, targetId?: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 } 
  }
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  ventures,
  tasks,
  meetings,
  hardware,
  currentUser,
  bugs,
  onAddTaskClick,
  onAddVentureClick,
  onNavigateToView
}) => {
  void onAddVentureClick;
  const [activeSegment, setActiveSegment] = useState('pipeline');
  const [logLines, setLogLines] = useState<string[]>([
    "[08:24:00] Initializing local SLM (GNN-based node mapping)...",
    "[08:24:02] Synced RAG database indices with 14 active nodes.",
    "[08:24:05] LinkedIn Scraper cron triggered: processed 2 new profiles.",
    "[08:24:10] Agent Co-pilot: Listening for user queries on port 5173..."
  ]);

  useEffect(() => {
    const logs = [
      "GNN Model Training: Epoch 42 completed successfully.",
      "LinkedIn Scraper: Scouted profile Vikram Seth (HealthTech co-founder prospect).",
      "RAG Query: retrieved 3 documents for search term 'Veloce Setup'.",
      "System Sync: local host security check operating normally.",
      "Auto SOP Log: updated Sprint goals for Project X.",
      "GNN Optimization: latency reduced to 12ms per node query."
    ];
    const interval = setInterval(() => {
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      const time = new Date().toTimeString().split(' ')[0];
      setLogLines(prev => [...prev.slice(-8), `[${time}] ${randomLog}`]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  
  // Filter current user tasks
  const myTasks = tasks.filter(t => t.assigneeId === currentUser.id && t.status !== 'COMPLETED');
  
  // Filter current user meetings
  const myMeetings = meetings.filter(m => m.participants.includes(currentUser.id));
  
  // Attention alerts
  const overdueTasks = tasks.filter(t => {
    if (t.status === 'COMPLETED') return false;
    const dueDate = new Date(t.dueDate);
    const today = new Date('2026-08-26'); // fixed app date
    return dueDate < today;
  });

  const blockedTasks = tasks.filter(t => t.status === 'BLOCKED');
  const criticalBugs = bugs.filter(b => b.severity === 'CRITICAL');

  // Convert alerts to simple notifications list
  const activeAlerts = [
    ...overdueTasks.map(t => ({ id: t.id, title: `Overdue Checkpoint: ${t.title}`, description: `Due date: ${t.dueDate}`, priority: 'URGENT' })),
    ...blockedTasks.map(t => ({ id: t.id, title: `Blocked Checkpoint: ${t.title}`, description: 'Upstream dependencies delayed', priority: 'IMPORTANT' })),
    ...criticalBugs.map(b => ({ id: b.id, title: `Critical Bug: ${b.title}`, description: `Severity level: ${b.severity}`, priority: 'URGENT' }))
  ];

  const codeFiles = {
    "system_status.json": `{
  "timestamp": "${new Date().toISOString()}",
  "env": "private-offline",
  "active_startups": ${ventures.length},
  "blocked_timeline": "Veloce Setup",
  "overallocated_team": "Dheeraj Kumar (105%)",
  "RAG_db": "synced"
}`,
    "pipeline_actions.sh": `# Trigger auto onboarding
pxos onboard --venture-id veloce-setup

# Sync RAG indices
pxos rag sync --all-nodes`
  };

  const radialOrbitItems = ventures.map(v => ({ id: v.id, name: v.name }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      
      {/* Header Command Center */}
      <div className="sharp-card" style={{ margin: 0, padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              CRM OVERVIEW & TRIAGE
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                Venture Operating System Dashboard
              </span>
              <AvatarGroup>
                <Avatar>
                  <AvatarFallback>AM</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>DK</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>NS</AvatarFallback>
                </Avatar>
              </AvatarGroup>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* Toggle group control to switch views */}
            <ToggleGroup type="single" value={activeSegment} onValueChange={(val) => val && setActiveSegment(val)}>
              <ToggleGroupItem value="pipeline">Overview Board</ToggleGroupItem>
              <ToggleGroupItem value="allocation">Infrastructure</ToggleGroupItem>
              <ToggleGroupItem value="logs">Status Logs</ToggleGroupItem>
            </ToggleGroup>

            <button className="sharp-btn sharp-btn-primary" onClick={onAddTaskClick}>
              + Create Task
            </button>
          </div>
        </div>
      </div>

      {/* Top Banner Count Metrics */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="metrics-row" 
        style={{ margin: 0 }}
      >
        <motion.div variants={cardVariants} className="metric-card">
          <span className="metric-card-label">Active Startups</span>
          <span className="metric-card-value">{ventures.filter(v => v.status === 'ACTIVE').length}</span>
          <span className="metric-card-footer" style={{ color: 'var(--color-primary-teal)' }}>
            <Layers size={13} /> Pipeline Tracking
          </span>
        </motion.div>
        
        <motion.div variants={cardVariants} className="metric-card">
          <span className="metric-card-label">Open Checkpoints</span>
          <span className="metric-card-value">{tasks.filter(t => t.status !== 'COMPLETED').length}</span>
          <span className="metric-card-footer">
            <CheckSquare size={13} /> Active Operations
          </span>
        </motion.div>
        
        <motion.div 
          variants={cardVariants} 
          className="metric-card" 
          style={{ borderLeft: overdueTasks.length > 0 ? '3px solid var(--color-health-red)' : '' }}
        >
          <span className="metric-card-label">Overdue Items</span>
          <span className="metric-card-value" style={{ color: overdueTasks.length > 0 ? 'var(--color-health-red)' : '' }}>
            {overdueTasks.length}
          </span>
          <span className="metric-card-footer" style={{ color: 'var(--color-health-red)' }}>
            <Clock size={13} /> Action Required
          </span>
        </motion.div>
        
        <motion.div variants={cardVariants} className="metric-card">
          <span className="metric-card-label">Blocked Steps</span>
          <span className="metric-card-value">{tasks.filter(t => t.status === 'BLOCKED').length}</span>
          <span className="metric-card-footer">
            <Clock size={13} /> Timeline Blockers
          </span>
        </motion.div>
      </motion.div>

      {/* Conditional Segment Renders */}
      {activeSegment === 'pipeline' && (
        <div className="dashboard-grid">
          
          {/* Left Column: Alerts & My Tasks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Attention Required Block */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header">
                <h3 className="sharp-card-title" style={{ color: 'var(--color-text-primary)' }}>
                  ACTIVE PIPELINE ALERTS (STACKED)
                </h3>
                <span className="sharp-badge">Hover to Expand</span>
              </div>
              <NotificationList 
                notifications={activeAlerts} 
                onMarkRead={(id) => alert(`Alert log [${id}] triaged.`)} 
              />
            </div>

            {/* My Checklist Checklist */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header">
                <h3 className="sharp-card-title">
                  MY PIPELINE WORKFLOW ({myTasks.length})
                </h3>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {myTasks.map(t => (
                  <div 
                    key={t.id} 
                    style={{ 
                      padding: '12px 14px', 
                      border: 'var(--border-thin)', 
                      borderRadius: '8px',
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: 'var(--color-surface-secondary)'
                    }}
                  >
                    <div>
                      <span className="mono-text" style={{ fontSize: '10px', marginRight: '6px', color: 'var(--color-text-secondary)' }}>[{t.id}]</span>
                      <span style={{ fontSize: '12.5px', fontWeight: 600 }}>{t.title}</span>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                        Due: {t.dueDate}
                      </div>
                    </div>
                    <button 
                      className="sharp-btn"
                      style={{ padding: '4px 10px', fontSize: '11px' }}
                      onClick={() => onNavigateToView('projects', t.projectId)}
                    >
                      Open Board
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Radial Intro Orbit & Sprints */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Startup Orbit Intro */}
            <div className="sharp-card" style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
              <span style={{ fontSize: '9px', fontWeight: 800, color: 'var(--color-text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '16px' }}>
                ACTIVE STARTUP PORTFOLIO ORBIT
              </span>
              <RadialIntro orbitItems={radialOrbitItems} />
            </div>

            {/* Today Meetings Schedule */}
            <div className="sharp-card" style={{ margin: 0 }}>
              <div className="sharp-card-header">
                <h3 className="sharp-card-title">
                  <Calendar size={15} /> SPRINTS & DEMO DAYS
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {myMeetings.map(m => (
                  <div 
                    key={m.id} 
                    style={{ 
                      padding: '12px', 
                      border: 'var(--border-thin)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--color-surface-secondary)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--color-primary-teal)', fontWeight: 800, marginBottom: '6px' }}>
                      <span>{m.time}</span>
                      <span className="mono-text">{m.id}</span>
                    </div>
                    <strong style={{ fontSize: '12.5px', display: 'block', marginBottom: '4px', color: 'var(--color-text-primary)' }}>{m.title}</strong>
                    <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                      {m.agenda}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Live System Logs Terminal Widget */}
          <div className="sharp-card" style={{ gridColumn: 'span 2', margin: '20px 0 0 0', padding: '16px 24px' }}>
            <div className="sharp-card-header">
              <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="circle-avatar" style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-health-green)', display: 'inline-block' }}></span>
                LIVE SYSTEM STATUS & BUILD LOGS
              </h3>
              <span className="mono-text" style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>status: active</span>
            </div>
            <div 
              style={{ 
                backgroundColor: '#0a0f1d', 
                color: '#34d399', 
                fontFamily: 'monospace', 
                padding: '12px 16px', 
                fontSize: '11px', 
                minHeight: '120px', 
                maxHeight: '180px', 
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                border: '1px solid #1e293b'
              }}
            >
              {logLines.map((line, idx) => (
                <div key={idx} style={{ wordBreak: 'break-all' }}>{line}</div>
              ))}
            </div>
          </div>

        </div>
      )}

      {activeSegment === 'allocation' && (
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header">
            <h3 className="sharp-card-title">LOCAL COMPUTE NODES</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {hardware.map(hw => (
              <div 
                key={hw.id} 
                style={{ 
                  border: 'var(--border-thin)', 
                  borderRadius: '8px',
                  padding: '12px',
                  backgroundColor: 'var(--color-surface-secondary)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 700 }}>{hw.name}</span>
                  <span className="sharp-badge" style={{ fontSize: '9px', padding: '1px 5px' }}>{hw.status}</span>
                </div>
                
                {/* Composable Progress bar usage */}
                <Progress value={hw.gpuUsage}>
                  <ProgressLabel>GPU Core Utilization</ProgressLabel>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <ProgressTrack />
                    <ProgressValue />
                  </div>
                </Progress>

                <span style={{ fontSize: '10.5px', color: 'var(--color-text-secondary)', display: 'block', marginTop: '8px' }}>
                  <strong>Task:</strong> {hw.currentJob}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSegment === 'logs' && (
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header">
            <h3 className="sharp-card-title">PIPELINE CONFIG & BUILD LOGS</h3>
          </div>
          <CodeTabs codes={codeFiles} />
        </div>
      )}

    </motion.div>
  );
};
