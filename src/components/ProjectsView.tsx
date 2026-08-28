import React, { useState } from 'react';
import type { Project, Task, Member, Venture } from '../types';
import { 
  ArrowRight, 
  ArrowLeft,
  AlertTriangle,
  FolderOpen
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  PinList, 
  Progress, 
  ProgressLabel,
  ProgressValue,
  ProgressTrack,
  PlayfulTodolist, 
  Sheet,
  SheetContent
} from './AnimateUiComponents';

interface ProjectsViewProps {
  projects: Project[];
  tasks: Task[];
  members: Member[];
  ventures: Venture[];
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  onUpdateTaskStatus: (taskId: string, nextStatus: any) => void;
  onAddTaskClick: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring' as const, stiffness: 350, damping: 28 } }
};

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  tasks,
  members,
  ventures,
  selectedProjectId,
  onSelectProject,
  onUpdateTaskStatus,
  onAddTaskClick
}) => {
  // Pinned states
  const [pinnedProjects, setPinnedProjects] = useState<string[]>(['proj-1']); // default Veloce Setup pinned
  
  // Sheet state for task details
  const [selectedTaskSheet, setSelectedTaskSheet] = useState<Task | null>(null);

  // Playful checklist checkpoints state
  const [taskCheckpoints, setTaskCheckpoints] = useState<Record<string, { id: string; title: string; completed: boolean }[]>>({
    'task-101': [
      { id: 'cp-1', title: 'Define scope bounds', completed: true },
      { id: 'cp-2', title: 'Draft schema models', completed: false },
      { id: 'cp-3', title: 'Obtain team signoff', completed: false }
    ],
    'task-102': [
      { id: 'cp-4', title: 'Wireframe user profiles', completed: true },
      { id: 'cp-5', title: 'Review with founders', completed: true }
    ],
    'task-103': [
      { id: 'cp-6', title: 'Draft legal agreements template', completed: false },
      { id: 'cp-7', title: 'Review with studio counsel', completed: false }
    ]
  });

  const getMemberName = (id: string) => {
    return members.find(m => m.id === id)?.name || 'Unassigned';
  };

  const getVentureName = (id: string) => {
    return ventures.find(v => v.id === id)?.name || 'Unknown Venture';
  };

  const handleTogglePin = (id: string) => {
    setPinnedProjects(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  // Convert projects list to pin list items format
  const pinListItems = projects.map(p => ({
    id: p.id,
    name: p.name,
    info: `Lead: ${getMemberName(p.ownerId)} • Venture: ${getVentureName(p.ventureId)}`,
    pinned: pinnedProjects.includes(p.id)
  }));

  if (!selectedProjectId) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        
        <div className="sharp-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                Studio Projects Registry
              </h2>
              <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
                Track deliverables, check budget timelines, and open active task boards for individual ventures.
              </p>
            </div>
            <button className="sharp-btn sharp-btn-primary" onClick={onAddTaskClick}>
              + Create New Task
            </button>
          </div>
        </div>

        {/* Pin List of projects */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <PinList items={pinListItems} onTogglePin={handleTogglePin} />
        </div>

        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header">
            <h3 className="sharp-card-title">PROJECTS LISTING</h3>
            <span className="sharp-badge">{projects.length} Total Projects</span>
          </div>

          <table className="sharp-table">
            <thead>
              <tr>
                <th>PROJECT</th>
                <th>VENTURE OWNER</th>
                <th>PROJECT LEAD</th>
                <th>TIMELINE DURATION</th>
                <th>PRIORITY</th>
                <th>STATUS</th>
                <th>OPERATIVE BOARD</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 700 }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{p.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 400 }}>{p.description}</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{getVentureName(p.ventureId)}</td>
                  <td>{getMemberName(p.ownerId)}</td>
                  <td className="mono-text" style={{ fontSize: '11.5px' }}>
                    {p.startDate} to {p.deadline}
                  </td>
                  <td>
                    <span className="sharp-badge">{p.priority}</span>
                  </td>
                  <td>
                    <span className="sharp-badge sharp-badge-primary">{p.status}</span>
                  </td>
                  <td>
                    <button 
                      className="sharp-btn sharp-btn-primary"
                      style={{ padding: '4px 10px', fontSize: '11px', gap: '4px' }}
                      onClick={() => onSelectProject(p.id)}
                    >
                      <FolderOpen size={12} /> Open Board
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </motion.div>
    );
  }

  const activeProj = projects.find(p => p.id === selectedProjectId);
  if (!activeProj) return null;

  // Filter tasks for this project
  const projectTasks = tasks.filter(t => t.projectId === activeProj.id);

  // Kanban statuses column maps
  const COLUMNS = [
    { title: 'BACKLOG', key: 'BACKLOG' },
    { title: 'IN PROGRESS', key: 'IN PROGRESS' },
    { title: 'BLOCKED', key: 'BLOCKED' },
    { title: 'REVIEW', key: 'REVIEW' },
    { title: 'COMPLETED', key: 'COMPLETED' }
  ] as const;

  // Downstream task dependency calculations
  const blockedOrOverdueTasks = projectTasks.filter(t => {
    if (t.status === 'COMPLETED') return false;
    if (t.status === 'BLOCKED') return true;
    const isOverdue = new Date(t.dueDate) < new Date('2026-08-26');
    return isOverdue;
  });

  const dependencyWarnings: string[] = [];
  blockedOrOverdueTasks.forEach(upstreamTask => {
    const downstreamTasks = projectTasks.filter(t => t.dependencies.includes(upstreamTask.id));
    if (downstreamTasks.length > 0) {
      dependencyWarnings.push(
        `Upstream delay on [${upstreamTask.id}] "${upstreamTask.title}" directly affects ${downstreamTasks.length} downstream tasks: ${downstreamTasks.map(d => `[${d.id}] "${d.title}"`).join(', ')}`
      );
    }
  });

  // Checkpoint handlers for active task sheet
  const activeTaskCheckpoints = selectedTaskSheet ? (taskCheckpoints[selectedTaskSheet.id] || []) : [];
  
  const handleToggleCheckpoint = (cpId: string) => {
    if (!selectedTaskSheet) return;
    setTaskCheckpoints(prev => {
      const list = prev[selectedTaskSheet.id] || [];
      return {
        ...prev,
        [selectedTaskSheet.id]: list.map(cp => cp.id === cpId ? { ...cp, completed: !cp.completed } : cp)
      };
    });
  };

  const handleAddCheckpoint = (title: string) => {
    if (!selectedTaskSheet) return;
    setTaskCheckpoints(prev => {
      const list = prev[selectedTaskSheet.id] || [];
      const newCp = { id: `cp-${Date.now()}`, title, completed: false };
      return {
        ...prev,
        [selectedTaskSheet.id]: [...list, newCp]
      };
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      
      {/* Board Header Dashboard */}
      <div className="sharp-card" style={{ margin: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button className="sharp-btn" onClick={() => onSelectProject(null)}>
              Back to Catalog
            </button>
            <div>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                {activeProj.name.toUpperCase()} KANBAN
              </h2>
              <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
                Venture: {getVentureName(activeProj.ventureId)} &bull; Lead: {getMemberName(activeProj.ownerId)} &bull; Deadline: {activeProj.deadline}
              </p>
            </div>
          </div>
          <button className="sharp-btn sharp-btn-primary" onClick={onAddTaskClick}>
            + Add Task
          </button>
        </div>
      </div>

      {/* Downstream Dependency Warning alert banner */}
      {dependencyWarnings.length > 0 && (
        <div 
          style={{ 
            border: '1px solid rgba(239, 68, 68, 0.2)', 
            borderLeft: '4px solid var(--color-health-red)', 
            borderRadius: '8px',
            padding: '12px 16px', 
            backgroundColor: 'rgba(239, 68, 68, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-health-red)', fontWeight: 800, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            <AlertTriangle size={15} /> CRITICAL TASK DEPENDENCY ALERTS
          </div>
          {dependencyWarnings.map((warn, i) => (
            <p key={i} style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-primary)' }}>
              &bull; {warn}
            </p>
          ))}
        </div>
      )}

      {/* Milestones Progress Grid */}
      <div className="sharp-card" style={{ margin: 0 }}>
        <div className="sharp-card-header">
          <h3 className="sharp-card-title">PROJECT MILESTONES</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <Progress value={75}>
            <ProgressLabel>Adaptive Algorithm Core Development</ProgressLabel>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <ProgressTrack />
              <ProgressValue />
            </div>
          </Progress>
          
          <Progress value={20}>
            <ProgressLabel>Teacher Panel Wireframes Signoff</ProgressLabel>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <ProgressTrack />
              <ProgressValue />
            </div>
          </Progress>
          
          <Progress value={0}>
            <ProgressLabel>Beta QA Integration tests</ProgressLabel>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <ProgressTrack />
              <ProgressValue />
            </div>
          </Progress>
        </div>
      </div>

      {/* Columns board */}
      <div className="kanban-board">
        {COLUMNS.map(col => {
          const colTasks = projectTasks.filter(t => t.status === col.key);
          return (
            <div className="kanban-column" key={col.key}>
              <div className="kanban-column-header">
                <span className="kanban-column-title">
                  {col.title}
                </span>
                <span className="mono-text" style={{ fontSize: '10px', padding: '1px 5px', border: 'var(--border-thin)', borderRadius: '4px', backgroundColor: 'var(--color-surface-secondary)' }}>
                  {colTasks.length}
                </span>
              </div>

              <motion.div 
                layout
                variants={containerVariants}
                initial="hidden"
                animate="show"
                style={{ display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '350px' }}
              >
                {colTasks.map(t => (
                  <motion.div 
                    layout
                    variants={cardVariants}
                    className="kanban-card" 
                    key={t.id}
                    onClick={() => setSelectedTaskSheet(t)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="kanban-card-id">[{t.id}]</span>
                      <span className={`sharp-badge ${t.priority === 'CRITICAL' ? 'sharp-badge-danger' : t.priority === 'HIGH' ? 'sharp-badge-warning' : 'sharp-badge-primary'}`} style={{ fontSize: '9px', padding: '1px 4px' }}>
                        {t.priority}
                      </span>
                    </div>
                    <div className="kanban-card-title">{t.title}</div>
                    
                    <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                      Assignee: {getMemberName(t.assigneeId)}
                    </div>

                    {t.dependencies.length > 0 && (
                      <div style={{ fontSize: '10px', color: 'var(--color-health-yellow)', fontWeight: 700 }}>
                        Deps: {t.dependencies.join(', ')}
                      </div>
                    )}

                    {/* Column Shift buttons */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: 'var(--border-thin)', paddingTop: '8px', marginTop: '6px' }}>
                      <button 
                        type="button"
                        className="sharp-btn"
                        style={{ padding: '4px 6px', fontSize: '9px' }}
                        disabled={col.key === 'BACKLOG'}
                        onClick={(e) => {
                          e.stopPropagation();
                          const idx = COLUMNS.findIndex(c => c.key === col.key);
                          if (idx > 0) {
                            onUpdateTaskStatus(t.id, COLUMNS[idx - 1].key);
                          }
                        }}
                      >
                        <ArrowLeft size={10} /> Back
                      </button>
                      <button 
                        type="button"
                        className="sharp-btn"
                        style={{ padding: '4px 6px', fontSize: '9px' }}
                        disabled={col.key === 'COMPLETED'}
                        onClick={(e) => {
                          e.stopPropagation();
                          const idx = COLUMNS.findIndex(c => c.key === col.key);
                          if (idx < COLUMNS.length - 1) {
                            onUpdateTaskStatus(t.id, COLUMNS[idx + 1].key);
                          }
                        }}
                      >
                        Next <ArrowRight size={10} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Task Checkpoints Drawer (Composable) */}
      <Sheet open={selectedTaskSheet !== null} onOpenChange={(open) => !open && setSelectedTaskSheet(null)}>
        <SheetContent>
          {selectedTaskSheet && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <span className="sharp-badge sharp-badge-primary">Operative Task Tracker</span>
                <h3 style={{ margin: '6px 0 0 0', fontSize: '1.3rem', fontWeight: 800 }}>{selectedTaskSheet.title}</h3>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                  Status: <strong>{selectedTaskSheet.status}</strong> &bull; Priority: <strong>{selectedTaskSheet.priority}</strong>
                </div>
              </div>

              <div style={{ borderTop: 'var(--border-thin)', paddingTop: '12px' }}>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>ASSIGNEE</div>
                <strong style={{ fontSize: '12px' }}>{getMemberName(selectedTaskSheet.assigneeId)}</strong>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>DUE DATE</div>
                <strong style={{ fontSize: '12px' }}>{selectedTaskSheet.dueDate}</strong>
              </div>

              {/* Playful checklist strikethrough components */}
              <div style={{ borderTop: 'var(--border-thin)', paddingTop: '16px' }}>
                <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '10px' }}>
                  Task Checkpoints Checklist
                </span>
                <PlayfulTodolist 
                  tasks={activeTaskCheckpoints}
                  onToggleTask={handleToggleCheckpoint}
                  onAddTask={handleAddCheckpoint}
                />
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

    </motion.div>
  );
};
