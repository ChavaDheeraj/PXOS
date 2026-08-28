import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { 
  MOCK_VENTURES, 
  MOCK_PROJECTS, 
  MOCK_REQUIREMENTS, 
  MOCK_TASKS, 
  MOCK_DOCUMENTS, 
  MOCK_NOTIFICATIONS, 
  MOCK_ACTIVITY,
  MOCK_HARDWARE,
  MOCK_MEMBERS,
  MOCK_OPPORTUNITIES,
  MOCK_BUGS,
  MOCK_MEETINGS
} from './mockData';
import type { 
  Venture, 
  Project, 
  Requirement, 
  Task, 
  Document, 
  TaskStatus, 
  Notification,
  ActivityLog,
  Opportunity,
  OpportunityStage,
  Bug
} from './types';

// Components
import { DashboardView } from './components/DashboardView';
import { VenturesView } from './components/VenturesView';
import { ProjectsView } from './components/ProjectsView';
import { RequirementsView } from './components/RequirementsView';
import { CalendarView } from './components/CalendarView';
import { PeopleView } from './components/PeopleView';
import { DocumentsView } from './components/DocumentsView';
import { AiAssistant } from './components/AiAssistant';
import { CommandPalette } from './components/CommandPalette';
import { NotificationPane } from './components/NotificationPane';
import { CrmView } from './components/CrmView';
import { AutomationsView } from './components/AutomationsView';
import { IntercomChatView } from './components/IntercomChatView';
import { ReportsView } from './components/ReportsView';
import { TalentIntelligenceView } from './components/TalentIntelligenceView';
import { RequestsQueriesView } from './components/RequestsQueriesView';
import { AiModelHubView } from './components/AiModelHubView';
import { TeamsView } from './components/TeamsView';
import { HiringRequirementsView } from './components/HiringRequirementsView';
import { CofounderDiscoveryView } from './components/CofounderDiscoveryView';
import { OpportunitiesHubView } from './components/OpportunitiesHubView';
import { InvestmentsView } from './components/InvestmentsView';
import { WebIntelView } from './components/WebIntelView';
import { SettingsView } from './components/SettingsView';
import { MyProfileView } from './components/MyProfileView';
import { MyWorkView } from './components/MyWorkView';
import { NotificationsView } from './components/NotificationsView';
import { 
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose
} from './components/AnimateUiComponents';

// Icons
import { 
  Layout, 
  Layers, 
  Folder, 
  Calendar, 
  Users, 
  FileText, 
  Bot, 
  Bell,
  Search,
  Zap,
  Sliders,
  FileCode,
  MessageSquare,
  TrendingUp,
  Cpu,
  Briefcase,
  Sparkles,
  Settings,
  Star,
  DollarSign
} from 'lucide-react';

interface PageConfig {
  id: string;
  label: string;
  icon: any;
  group: 'Home' | 'Work' | 'People & Teams' | 'Organizations' | 'AI & Automation' | 'Communication' | 'Administration' | 'More' | 'None';
}

const PAGE_CONFIGS: PageConfig[] = [
  // HOME
  { id: 'dashboard', label: 'Dashboard / Triage', icon: Layout, group: 'Home' },
  { id: 'mywork', label: 'My Work Workspace', icon: FileText, group: 'Home' },
  { id: 'notifications_page', label: 'Notifications Log', icon: Bell, group: 'None' },

  // WORK
  { id: 'projects', label: 'Startups Work Kanban', icon: Folder, group: 'Work' },
  { id: 'requirements', label: 'Product Spec Backlogs', icon: FileCode, group: 'Work' },
  { id: 'queries', label: 'Requests & Queries', icon: FileCode, group: 'Work' },
  { id: 'calendar', label: 'Sprints & Demo Days', icon: Calendar, group: 'Work' },

  // PEOPLE & TEAMS
  { id: 'people', label: 'People / Profiles', icon: Users, group: 'People & Teams' },
  { id: 'teams', label: 'Current Teams', icon: Users, group: 'People & Teams' },
  { id: 'hiring', label: 'Hiring Requirements', icon: Briefcase, group: 'People & Teams' },

  // ORGANIZATIONS
  { id: 'ventures', label: 'Active Startups Pipeline', icon: Layers, group: 'Organizations' },
  { id: 'opportunities', label: 'Opportunities Hub', icon: Layers, group: 'Organizations' },
  { id: 'investments', label: 'Investment Intel', icon: DollarSign, group: 'Organizations' },
  { id: 'crm', label: 'Partnerships CRM Deals', icon: Sliders, group: 'Organizations' },

  // AI & AUTOMATION (Ordered: 1. Talent Scout, 2. Co-founder Discovery, 3. Co-pilot Assistant)
  { id: 'talent', label: 'AI Talent Scout Intelligence', icon: Users, group: 'AI & Automation' },
  { id: 'cofounder', label: 'Co-founder Discovery', icon: Sparkles, group: 'AI & Automation' },
  { id: 'ai', label: 'AI Co-pilot Assistant', icon: Bot, group: 'AI & Automation' },

  // COMMUNICATION
  { id: 'chat', label: 'Chat', icon: MessageSquare, group: 'Communication' },

  // ADMINISTRATION
  { id: 'settings', label: 'Settings', icon: Settings, group: 'Administration' },

  // MORE Expandable Group
  { id: 'automations', label: 'Automations & SOP Logs', icon: Zap, group: 'More' },
  { id: 'models', label: 'AI Model Hub', icon: Cpu, group: 'More' },
  { id: 'documents', label: 'Knowledge & RAG', icon: FileText, group: 'More' },
  { id: 'reports', label: 'Reports & Analytics', icon: TrendingUp, group: 'More' }
];

function App() {
  // Global React States
  const [ventures, setVentures] = useState<Venture[]>(MOCK_VENTURES);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [requirements, setRequirements] = useState<Requirement[]>(MOCK_REQUIREMENTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [documents] = useState<Document[]>(MOCK_DOCUMENTS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [activities, setActivities] = useState<ActivityLog[]>(MOCK_ACTIVITY);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(MOCK_OPPORTUNITIES);
  const [bugs] = useState<Bug[]>(MOCK_BUGS);
  const theme = 'light';

  // Layout states
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [selectedVentureId, setSelectedVentureId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [userPresence, setUserPresence] = useState<'Online' | 'Away' | 'Busy' | 'Offline'>('Online');
  const [pinnedViews, setPinnedViews] = useState<string[]>([]);
  const [isMoreExpanded, setIsMoreExpanded] = useState(false);

  const togglePinView = (viewId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPinnedViews(prev => 
      prev.includes(viewId) ? prev.filter(v => v !== viewId) : [...prev, viewId]
    );
  };

  // Keyboard shortcut listener for Ctrl+K Command Palette
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentUser = MOCK_MEMBERS[0]; // Arjun Mehta

  // Navigation handlers
  const handleNavigate = (view: string, targetId?: string) => {
    setCurrentView(view);
    if (view === 'ventures') {
      setSelectedVentureId(targetId || null);
    } else if (view === 'projects') {
      setSelectedProjectId(targetId || null);
    }
  };

  // State modification logic: Kanban shift
  const handleUpdateTaskStatus = (taskId: string, nextStatus: TaskStatus) => {
    setTasks(prevTasks => {
      return prevTasks.map(t => {
        if (t.id === taskId) {
          const updated = { ...t, status: nextStatus };
          
          // Append audit log
          const newLog: ActivityLog = {
            id: `act-${Date.now()}`,
            timestamp: new Date().toISOString(),
            userId: currentUser.id,
            userName: currentUser.name,
            action: `shifted status to [${nextStatus}]`,
            entityType: 'Task',
            entityId: t.id,
            entityName: t.title
          };
          setActivities(prevLogs => [newLog, ...prevLogs]);

          return updated;
        }
        return t;
      });
    });
  };

  // State modification logic: CRM Stage Update
  const handleUpdateOpportunityStage = (oppId: string, stage: OpportunityStage) => {
    setOpportunities(prevOpps => {
      return prevOpps.map(o => {
        if (o.id === oppId) {
          const updated = { ...o, stage };
          
          const newLog: ActivityLog = {
            id: `act-${Date.now()}`,
            timestamp: new Date().toISOString(),
            userId: currentUser.id,
            userName: currentUser.name,
            action: `advanced opportunity stage to [${stage}]`,
            entityType: 'Opportunity',
            entityId: o.id,
            entityName: o.organization
          };
          setActivities(prevLogs => [newLog, ...prevLogs]);

          return updated;
        }
        return o;
      });
    });
  };

  // CRM -> Venture Automation trigger!
  const handleOnboardVenture = (opp: Opportunity) => {
    // 1. Check if already onboarded to prevent duplicates
    if (ventures.some(v => v.name.toLowerCase() === opp.organization.split(' ')[0].toLowerCase())) {
      alert('This venture has already been onboarded!');
      return;
    }

    const newVentureId = `ven-${ventures.length + 1}`;
    const newProjId = `proj-${projects.length + 1}`;

    // 2. Add New Venture
    const newVenture: Venture = {
      id: newVentureId,
      name: opp.organization.split(' ')[0],
      logoText: opp.organization.substring(0, 2).toUpperCase(),
      description: opp.interest,
      category: opp.industry,
      industry: opp.industry,
      founders: [opp.contactName],
      teamIds: ['mem-1', 'mem-2', 'mem-5'],
      creationDate: new Date().toISOString().split('T')[0],
      stage: 'IDEA',
      projectLeadId: 'mem-1',
      priority: 'HIGH',
      status: 'ACTIVE',
      health: {
        product: 80,
        business: 80,
        tech: 80,
        design: 80,
        research: 80,
        operations: 80,
        team: 80,
        finance: 80,
        overall: 80
      },
      riskLevel: 'LOW',
      outcomeInfo: 'Onboarding workflow successfully executed. Default startup documents initialized.'
    };

    // 3. Create default project for onboarding
    const newProj: Project = {
      id: newProjId,
      name: `${newVenture.name} Setup & Onboarding`,
      description: 'Provision workspace, gather product specifications, and establish founder guidelines.',
      ventureId: newVentureId,
      ownerId: 'mem-1',
      teamIds: ['mem-1', 'mem-2', 'mem-5'],
      startDate: new Date().toISOString().split('T')[0],
      deadline: '2026-09-15',
      status: 'ACTIVE',
      priority: 'HIGH',
      budgetInfo: '40 Engineering Hours'
    };

    // 4. Create default tasks
    const defaultTasks: Task[] = [
      {
        id: `task-${tasks.length + 101}`,
        title: `Draft founder partnership agreement`,
        description: 'Verify equity structures and intellectual property transfer options.',
        ownerId: 'mem-1',
        assigneeId: 'mem-1',
        team: 'Product',
        ventureId: newVentureId,
        projectId: newProjId,
        priority: 'CRITICAL',
        status: 'IN PROGRESS',
        estimatedEffort: 10,
        actualEffort: 0,
        startDate: newProj.startDate,
        dueDate: '2026-09-02',
        dependencies: [],
        commentsCount: 0,
        clientVisible: true
      },
      {
        id: `task-${tasks.length + 102}`,
        title: `Seed operational workspace templates`,
        description: 'Create requirements directory, meetings planner, and seed standard files.',
        ownerId: 'mem-1',
        assigneeId: 'mem-5',
        team: 'Operations',
        ventureId: newVentureId,
        projectId: newProjId,
        priority: 'HIGH',
        status: 'READY',
        estimatedEffort: 8,
        actualEffort: 0,
        startDate: newProj.startDate,
        dueDate: '2026-09-05',
        dependencies: [],
        commentsCount: 0,
        clientVisible: false
      }
    ];

    // 5. Update global states
    setVentures([...ventures, newVenture]);
    setProjects([...projects, newProj]);
    setTasks([...tasks, ...defaultTasks]);
    
    // Set CRM opportunity to CONVERTED
    setOpportunities(prevOpps => prevOpps.map(o => o.id === opp.id ? { ...o, stage: 'CONVERTED' } : o));

    // 6. Alert & Audit
    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      title: 'CRM Onboarding Successful',
      description: `Venture ${newVenture.name} provisioned. Default onboarding tasks registered.`,
      priority: 'URGENT',
      timestamp: new Date().toISOString(),
      read: false,
      ventureId: newVentureId
    };
    setNotifications([newNotif, ...notifications]);

    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: currentUser.id,
      userName: currentUser.name,
      action: `triggered onboarding automation for accepted lead [${opp.organization}]`,
      entityType: 'Venture',
      entityId: newVentureId,
      entityName: newVenture.name
    };
    setActivities([newLog, ...activities]);

    alert(`SUCCESS: CRM Onboarding automation executed. Provisioned ${newVenture.name} workspace.`);
    
    // 7. Route immediately to new venture
    setSelectedVentureId(newVentureId);
    setCurrentView('ventures');
  };

  // State modification logic: add requirement
  const handleCreateRequirement = (newReq: Omit<Requirement, 'id' | 'commentsCount' | 'clientVisible'>) => {
    const requirement: Requirement = {
      ...newReq,
      id: `req-${100 + requirements.length + 1}`,
      commentsCount: 0,
      clientVisible: true
    };
    setRequirements([...requirements, requirement]);

    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: currentUser.id,
      userName: currentUser.name,
      action: `created requirement [${requirement.id}]`,
      entityType: 'Requirement',
      entityId: requirement.id,
      entityName: requirement.title
    };
    setActivities([newLog, ...activities]);
  };

  // State modification logic: add task
  const handleAddTask = () => {
    const title = prompt('Enter Task Title:');
    if (!title) return;
    const newTask: Task = {
      id: `task-${100 + tasks.length + 1}`,
      title,
      description: 'Manually logged from command palette.',
      ownerId: currentUser.id,
      assigneeId: currentUser.id,
      team: 'Product',
      ventureId: selectedVentureId || ventures[0].id,
      projectId: selectedProjectId || projects[0].id,
      priority: 'MEDIUM',
      status: 'BACKLOG',
      estimatedEffort: 10,
      actualEffort: 0,
      startDate: '2026-08-26',
      dueDate: '2026-09-02',
      dependencies: [],
      commentsCount: 0,
      clientVisible: true
    };
    setTasks([...tasks, newTask]);

    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: currentUser.id,
      userName: currentUser.name,
      action: `manually created task [${newTask.id}]`,
      entityType: 'Task',
      entityId: newTask.id,
      entityName: newTask.title
    };
    setActivities([newLog, ...activities]);
    alert(`Task ${newTask.id} created successfully!`);
  };

  // Simulation run: Trigger Veloce Overdue rule and alert
  const triggerSimulationRun = () => {
    // 1. Update Veloce Health
    setVentures(prev => {
      return prev.map(v => {
        if (v.id === 'ven-1') {
          return {
            ...v,
            health: {
              ...v.health,
              overall: 54, // Downgrade overall health
              operations: 40
            },
            riskLevel: 'CRITICAL'
          };
        }
        return v;
      });
    });

    // 2. Append Notification
    const simNotif: Notification = {
      id: `notif-sim-${Date.now()}`,
      title: 'AUTOMATION TRIGGER: Critical Task Overdue',
      description: 'Milestone "Adaptive Algorithm Complete" delayed by overdue task-102. Escalate to Dheeraj.',
      priority: 'URGENT',
      timestamp: new Date().toISOString(),
      read: false,
      ventureId: 'ven-1',
      taskId: 'task-102'
    };
    setNotifications([simNotif, ...notifications]);

    // 3. Append Activity
    const simLog: ActivityLog = {
      id: `act-sim-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: 'SYSTEM',
      userName: 'Automation Rules Engine',
      action: 'triggered alert rule for Veloce overdue milestone',
      entityType: 'Venture',
      entityId: 'ven-1',
      entityName: 'Veloce'
    };
    setActivities([simLog, ...activities]);

    alert('Simulation Triggered: Rule-01 executed. Veloce overall health dropped to 54%, and critical alert logged.');
  };

  const unreadNotifCount = notifications.filter(n => !n.read).length;



  return (
    <SidebarProvider>
      <div className={"app-container " + theme}>
        
        {/* SIDEBAR NAVIGATION (Layer 1, 2, and 3) */}
        <Sidebar>
          <SidebarHeader>
            <div className="sidebar-brand">
              PROJECT X
            </div>
          </SidebarHeader>

          <SidebarContent>
            {/* Pinned / Favorites Navigation */}
            {pinnedViews.length > 0 && (
              <SidebarGroup>
                <SidebarGroupLabel>Pinned Favorites</SidebarGroupLabel>
                <SidebarMenu>
                  {pinnedViews.map(viewId => {
                    const cfg = PAGE_CONFIGS.find(c => c.id === viewId);
                    if (!cfg) return null;
                    const Icon = cfg.icon;
                    return (
                      <SidebarMenuItem key={viewId}>
                        <SidebarMenuButton active={currentView === viewId} onClick={() => handleNavigate(viewId)}>
                          <Icon size={16} /> <span>{cfg.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            )}

            {/* Reorganized Sidebar Categories */}
            {(['Home', 'Work', 'People & Teams', 'Organizations', 'AI & Automation', 'Communication', 'Administration'] as const).map(groupName => (
              <SidebarGroup key={groupName}>
                <SidebarGroupLabel>{groupName}</SidebarGroupLabel>
                <SidebarMenu>
                  {PAGE_CONFIGS.filter(c => c.group === groupName).map(cfg => {
                    const Icon = cfg.icon;
                    return (
                      <SidebarMenuItem key={cfg.id}>
                        <SidebarMenuButton active={currentView === cfg.id} onClick={() => handleNavigate(cfg.id)}>
                          <Icon size={16} /> <span>{cfg.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}

                  {/* Manual expandable "More" sub-group inside Administration */}
                  {groupName === 'Administration' && (
                    <SidebarMenuItem key="more-expandable-item">
                      <SidebarMenuButton 
                        active={['automations', 'models', 'documents', 'reports'].includes(currentView)} 
                        onClick={() => setIsMoreExpanded(!isMoreExpanded)}
                      >
                        <Layers size={16} /> <span>More {isMoreExpanded ? '▼' : '▶'}</span>
                      </SidebarMenuButton>
                      {isMoreExpanded && (
                        <div style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px', borderLeft: '1px solid var(--color-border-light)', marginLeft: '12px', marginTop: '4px' }}>
                          {PAGE_CONFIGS.filter(c => c.group === 'More').map(subCfg => {
                            const SubIcon = subCfg.icon;
                            return (
                              <SidebarMenuButton 
                                key={subCfg.id}
                                active={currentView === subCfg.id} 
                                onClick={() => handleNavigate(subCfg.id)}
                              >
                                <SubIcon size={14} /> <span style={{ fontSize: '11px' }}>{subCfg.label}</span>
                              </SidebarMenuButton>
                            );
                          })}
                        </div>
                      )}
                    </SidebarMenuItem>
                  )}
                </SidebarMenu>
              </SidebarGroup>
            ))}
          </SidebarContent>

          {/* Sidebar Footer User presence Menu */}
          <div style={{ padding: '12px', borderTop: 'var(--border-thin)', display: 'flex', flexDirection: 'column', gap: '6px', position: 'relative' }}>
            <div 
              style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <div style={{ position: 'relative' }}>
                <div className="circle-avatar" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-primary-teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 800 }}>
                  AM
                </div>
                <span 
                  className="badge-dot" 
                  style={{ 
                    position: 'absolute', 
                    bottom: 0, 
                    right: 0, 
                    width: '9px', 
                    height: '9px', 
                    border: '1.5px solid var(--color-surface-secondary)',
                    backgroundColor: userPresence === 'Online' 
                      ? 'var(--color-primary-teal)' 
                      : userPresence === 'Away' 
                        ? 'var(--color-health-yellow)' 
                        : userPresence === 'Busy' 
                          ? 'var(--color-health-red)' 
                          : 'var(--color-text-secondary)'
                  }}
                ></span>
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <span style={{ display: 'block', fontSize: '12px', fontWeight: 700, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  Arjun Mehta
                </span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block' }}>
                  PM Lead &bull; {userPresence}
                </span>
              </div>
            </div>

            {/* Compact User Menu Popover */}
            {isUserMenuOpen && (
              <div 
                className="sharp-card"
                style={{ 
                  position: 'absolute', 
                  bottom: '50px', 
                  left: '12px', 
                  width: '180px', 
                  zIndex: 1000, 
                  margin: 0, 
                  padding: '8px 0',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: 'var(--color-surface-secondary)',
                  border: 'var(--border-thin)',
                  borderRadius: '8px',
                  textAlign: 'left'
                }}
              >
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { handleNavigate('myprofile'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', display: 'block', color: 'var(--color-text-primary)' }}
                >
                  My Profile
                </button>
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { handleNavigate('mywork'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', display: 'block', color: 'var(--color-text-primary)' }}
                >
                  My Work
                </button>
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { handleNavigate('teams'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', display: 'block', color: 'var(--color-text-primary)' }}
                >
                  My Teams
                </button>
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { handleNavigate('notifications_page'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', display: 'block', color: 'var(--color-text-primary)' }}
                >
                  Notifications
                </button>
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { handleNavigate('settings'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', display: 'block', color: 'var(--color-text-primary)' }}
                >
                  Preferences
                </button>
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { handleNavigate('settings'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', display: 'block', color: 'var(--color-text-primary)' }}
                >
                  Settings
                </button>
                <div style={{ borderTop: 'var(--border-light)', margin: '4px 0' }}></div>
                <button 
                  className="sharp-btn-flat" 
                  onClick={() => { alert('Sign out successfully triggered'); setIsUserMenuOpen(false); }}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', background: 'none', fontSize: '11.5px', cursor: 'pointer', color: 'var(--color-health-red)', display: 'block' }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </Sidebar>

      {/* MAIN CONTENT WRAPPER */}
      <div className="main-wrapper">
        
        {/* Top Header Controls */}
        <header className="top-bar">
          <div className="top-bar-left" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-text-primary)' }}>
              {PAGE_CONFIGS.find(p => p.id === currentView)?.label || currentView}
            </span>
            {currentView !== 'dashboard' && (
              <button 
                onClick={(e) => togglePinView(currentView, e)}
                className="sharp-btn"
                style={{ fontSize: '10px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '4px', height: '24px' }}
              >
                <Star size={11} fill={pinnedViews.includes(currentView) ? 'var(--color-text-primary)' : 'none'} stroke="currentColor" />
                {pinnedViews.includes(currentView) ? 'Pinned' : 'Pin Workspace'}
              </button>
            )}
            <div style={{ borderLeft: 'var(--border-thin)', height: '20px' }}></div>
            <div className="search-container" onClick={() => setIsCmdOpen(true)} style={{ cursor: 'pointer' }}>
              <Search className="search-icon" />
              <div 
                className="search-input" 
                style={{ 
                  lineHeight: '1.8', 
                  fontSize: '0.82rem', 
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                Search ventures, tasks, RAG documents...
              </div>
              <span className="cmd-badge">Ctrl+K</span>
            </div>
          </div>

          <div className="top-bar-right">
            <button className="icon-button" onClick={() => setIsNotifOpen(!isNotifOpen)}>
              <Bell size={18} />
              {unreadNotifCount > 0 && <span className="badge-dot"></span>}
            </button>
            <div style={{ borderLeft: 'var(--border-thin)', height: '24px' }}></div>
             <button 
              className={`sharp-btn ${currentView === 'chat' ? 'sharp-btn-primary' : ''}`}
              style={{ fontSize: '0.78rem', fontWeight: 700, padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
              onClick={() => handleNavigate('chat')}
             >
               <MessageSquare size={13} /> Chat
             </button>
            <div style={{ borderLeft: 'var(--border-thin)', height: '24px' }}></div>
            <div style={{ position: 'relative' }}>
              <button 
                className={`sharp-btn ${isProfileOpen ? 'sharp-btn-primary' : ''}`}
                style={{ fontSize: '0.78rem', fontWeight: 700, padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                onClick={() => setIsProfileOpen(true)}
              >
                <Users size={13} /> Team
              </button>
            </div>
            <button 
              className={`sharp-btn ${currentView === 'myprofile' ? 'sharp-btn-primary' : ''}`}
              style={{ fontSize: '0.78rem', fontWeight: 700, padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '6px' }}
              onClick={() => handleNavigate('myprofile')}
            >
              <div className="circle-avatar" style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--color-primary-teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', fontWeight: 900 }}>
                AM
              </div>
              Me
            </button>
          </div>
        </header>

        {/* Dynamic Navigation Pages */}
        <main className="workspace-pane">
          
          {/* Dashboard (Home) */}
          {currentView === 'dashboard' && (
            <DashboardView 
              ventures={ventures}
              tasks={tasks}
              meetings={MOCK_MEETINGS}
              hardware={MOCK_HARDWARE}
              currentUser={currentUser}
              bugs={bugs}
              onAddTaskClick={handleAddTask}
              onAddVentureClick={() => handleNavigate('ventures')}
              onNavigateToView={handleNavigate}
            />
          )}

          {/* Ventures Workspace */}
          {currentView === 'ventures' && (
            <VenturesView 
              ventures={ventures}
              projects={projects}
              requirements={requirements}
              tasks={tasks}
              members={MOCK_MEMBERS}
              documents={documents}
              meetings={MOCK_MEETINGS}
              selectedVentureId={selectedVentureId}
              onSelectVenture={setSelectedVentureId}
              onCreateVenture={(v) => {
                const newV: Venture = {
                  ...v,
                  id: `ven-${ventures.length + 1}`,
                  health: { product: 80, business: 80, tech: 80, design: 80, research: 80, operations: 80, team: 80, finance: 80, overall: 80 }
                };
                setVentures([...ventures, newV]);
              }}
              onNavigateToView={handleNavigate}
            />
          )}

          {/* Projects Kanban Board */}
          {currentView === 'projects' && (
            <ProjectsView 
              projects={projects}
              tasks={tasks}
              members={MOCK_MEMBERS}
              ventures={ventures}
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
              onUpdateTaskStatus={handleUpdateTaskStatus}
              onAddTaskClick={handleAddTask}
            />
          )}

          {/* Requirements Directory */}
          {currentView === 'requirements' && (
            <RequirementsView 
              requirements={requirements}
              ventures={ventures}
              members={MOCK_MEMBERS}
              onCreateRequirement={handleCreateRequirement}
            />
          )}

          {/* CRM Board */}
          {currentView === 'crm' && (
            <CrmView 
              opportunities={opportunities}
              members={MOCK_MEMBERS}
              onUpdateOpportunityStage={handleUpdateOpportunityStage}
              onOnboardVenture={handleOnboardVenture}
            />
          )}

          {/* Calendar Agenda */}
          {currentView === 'calendar' && (
            <CalendarView 
              tasks={tasks}
              meetings={MOCK_MEETINGS}
              ventures={ventures}
            />
          )}

          {/* Roster & Skills */}
          {currentView === 'people' && (
            <PeopleView 
              members={MOCK_MEMBERS}
              tasks={tasks}
            />
          )}

          {/* Documents Vault */}
          {currentView === 'documents' && (
            <DocumentsView 
              documents={documents}
              ventures={ventures}
              members={MOCK_MEMBERS}
            />
          )}

          {/* AI Advisor Chat */}
          {currentView === 'ai' && (
            <AiAssistant 
              ventures={ventures}
              tasks={tasks}
              members={MOCK_MEMBERS}
            />
          )}

          {/* Workflow Automation Visual Builder */}
          {currentView === 'automations' && (
            <AutomationsView 
              onTriggerSimulation={triggerSimulationRun}
              activities={activities}
            />
          )}

          {/* Local Intercom Chat Room */}
          {currentView === 'chat' && (
            <IntercomChatView />
          )}

          {/* Portfolio Reports & Analytics */}
          {currentView === 'reports' && (
            <ReportsView ventures={ventures} />
          )}

          {/* AI Talent Intelligence */}
          {currentView === 'talent' && (
            <TalentIntelligenceView />
          )}

          {/* Requests & Queries System */}
          {currentView === 'queries' && (
            <RequestsQueriesView />
          )}

          {/* AI Model Hub */}
          {currentView === 'models' && (
            <AiModelHubView />
          )}

          {/* Current Teams */}
          {currentView === 'teams' && (
            <TeamsView />
          )}

          {/* Hiring Requirements */}
          {currentView === 'hiring' && (
            <HiringRequirementsView />
          )}

          {/* Co-founder Discovery */}
          {currentView === 'cofounder' && (
            <CofounderDiscoveryView />
          )}

          {/* Opportunities Hub */}
          {currentView === 'opportunities' && (
            <OpportunitiesHubView />
          )}

          {/* Investment Intel */}
          {currentView === 'investments' && (
            <InvestmentsView />
          )}

          {/* Web & Market Intel */}
          {currentView === 'webintel' && (
            <WebIntelView />
          )}

          {/* System Settings */}
          {currentView === 'settings' && (
            <SettingsView />
          )}

          {/* My Profile */}
          {currentView === 'myprofile' && (
            <MyProfileView 
              userPresence={userPresence}
              setUserPresence={setUserPresence}
            />
          )}

          {/* My Work */}
          {currentView === 'mywork' && (
            <MyWorkView />
          )}

          {/* Notifications Log Page */}
          {currentView === 'notifications_page' && (
            <NotificationsView />
          )}



        </main>
      </div>

      <AnimatePresence>
        {isNotifOpen && (
          <NotificationPane 
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
            notifications={notifications}
            ventures={ventures}
            onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))}
            onMarkAllAsRead={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
            onNavigateToView={handleNavigate}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCmdOpen && (
          <CommandPalette 
            isOpen={isCmdOpen}
            onClose={() => setIsCmdOpen(false)}
            ventures={ventures}
            projects={projects}
            onNavigateToView={handleNavigate}
            onAddTaskClick={handleAddTask}
            onAddVentureClick={() => handleNavigate('ventures')}
          />
        )}
      </AnimatePresence>

      <Sheet open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Active Team presence</SheetTitle>
            <SheetDescription>Real-time availability of core specialists on Project X</SheetDescription>
          </SheetHeader>

          {/* Personal Profile Section */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', borderBottom: 'var(--border-light)', paddingBottom: '16px', marginTop: '20px' }}>
            <div className="user-avatar" style={{ margin: 0, width: '36px', height: '36px', backgroundColor: 'var(--color-primary-teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px' }}>
              {currentUser.avatarText}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-text-primary)' }}>{currentUser.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Studio PM Lead</div>
            </div>
          </div>

          {/* Active Team Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="badge-dot" style={{ backgroundColor: 'var(--color-primary-teal)', width: '6px', height: '6px' }}></span>
                  <span>Arjun Mehta</span>
                </div>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>Online</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="badge-dot" style={{ backgroundColor: 'var(--color-primary-teal)', width: '6px', height: '6px' }}></span>
                  <span>Dheeraj Kumar</span>
                </div>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>Online</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="badge-dot" style={{ backgroundColor: 'var(--color-text-secondary)', width: '6px', height: '6px' }}></span>
                  <span>Neha Sharma</span>
                </div>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>Offline</span>
              </div>
            </div>
          </div>

          <SheetFooter>
            <SheetClose>
              <button className="sharp-btn">Close Panel</button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      </div>
    </SidebarProvider>
  );
}

export default App;
