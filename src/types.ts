export type UserRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'PROJECT_LEAD'
  | 'TEAM_LEAD'
  | 'MEMBER'
  | 'RESEARCHER'
  | 'FOUNDER'
  | 'VIEWER';

export type VentureStage =
  | 'IDEA'
  | 'DISCOVERY'
  | 'VALIDATION'
  | 'CONCEPT'
  | 'MVP'
  | 'PROTOTYPE'
  | 'TESTING'
  | 'LAUNCH PREPARATION'
  | 'LAUNCH'
  | 'GROWTH'
  | 'PAUSED'
  | 'GRADUATED';

export interface VentureHealth {
  product: number; // percentage
  business: number;
  tech: number;
  design: number;
  research: number;
  operations: number;
  team: number;
  finance: number;
  overall: number;
}

export interface Venture {
  id: string;
  name: string;
  logoText: string;
  description: string;
  category: string;
  industry: string;
  founders: string[];
  teamIds: string[];
  website?: string;
  creationDate: string;
  stage: VentureStage;
  projectLeadId: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'ACTIVE' | 'PAUSED' | 'ON HOLD' | 'COMPLETED';
  health: VentureHealth;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  outcomeInfo?: string;
}

export type RequirementStatus =
  | 'NEW'
  | 'TRIAGED'
  | 'APPROVED'
  | 'REJECTED'
  | 'PLANNED'
  | 'IN PROGRESS'
  | 'BLOCKED'
  | 'COMPLETED'
  | 'ARCHIVED';

export interface Requirement {
  id: string;
  title: string;
  description: string;
  ventureId: string;
  category: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  requesterId: string;
  ownerId: string;
  status: RequirementStatus;
  deadline: string;
  dependencies: string[];
  relatedProjectId?: string;
  commentsCount: number;
  clientVisible: boolean;
}

export type ProjectStatus =
  | 'PLANNING'
  | 'ACTIVE'
  | 'ON HOLD'
  | 'COMPLETED'
  | 'CANCELLED';

export interface Project {
  id: string;
  name: string;
  description: string;
  ventureId: string;
  ownerId: string;
  teamIds: string[];
  startDate: string;
  deadline: string;
  status: ProjectStatus;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  budgetInfo?: string;
}

export type TaskStatus =
  | 'BACKLOG'
  | 'READY'
  | 'IN PROGRESS'
  | 'WAITING'
  | 'BLOCKED'
  | 'REVIEW'
  | 'APPROVED'
  | 'COMPLETED'
  | 'CANCELLED';

export interface Task {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  assigneeId: string;
  team: string; // 'Product', 'Design', 'Technology', 'Research', 'Operations'
  ventureId: string;
  projectId: string;
  milestoneId?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: TaskStatus;
  estimatedEffort: number;
  actualEffort: number;
  startDate: string;
  dueDate: string;
  dependencies: string[]; // Task IDs
  commentsCount: number;
  clientVisible: boolean;
  sopId?: string;
}

export interface Milestone {
  id: string;
  title: string;
  projectId: string;
  ventureId: string;
  deadline: string;
  progress: number;
  tasksCount: number;
  completedCount: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface Member {
  id: string;
  name: string;
  role: string;
  team: string;
  skills: string[];
  availabilityHours: number;
  assignedHours: number;
  avatarText: string;
  email: string;
}

export type DocumentType =
  | 'PRD'
  | 'BRD'
  | 'RESEARCH_REPORT'
  | 'MEETING_NOTES'
  | 'STRATEGY_DECK'
  | 'TECHNICAL_DOC'
  | 'CONTRACT';

export interface Document {
  id: string;
  name: string;
  type: DocumentType;
  ownerId: string;
  ventureId: string;
  projectId?: string;
  tags: string[];
  version: string;
  date: string;
  clientVisible: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  participants: string[];
  ventureId: string;
  projectId?: string;
  agenda: string;
  notes: string;
  decisions: string[];
  actionItemIds: string[];
}

export interface Decision {
  id: string;
  ventureId: string;
  topic: string;
  decisionText: string;
  reason: string;
  alternatives: string[];
  makerId: string;
  date: string;
  status: 'PROPOSED' | 'APPROVED' | 'REJECTED' | 'SUPERSEDED';
}

export interface Risk {
  id: string;
  title: string;
  description: string;
  probability: 'LOW' | 'MEDIUM' | 'HIGH';
  impact: 'LOW' | 'MEDIUM' | 'HIGH';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  ownerId: string;
  mitigation: string;
  status: 'OPEN' | 'MITIGATED' | 'CLOSED';
  deadline: string;
  ventureId: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  priority: 'INFO' | 'NORMAL' | 'IMPORTANT' | 'URGENT';
  timestamp: string;
  read: boolean;
  ventureId?: string;
  projectId?: string;
  taskId?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  entityType: string;
  entityId: string;
  entityName: string;
}

export interface HardwareResource {
  id: string;
  name: string;
  status: 'ONLINE' | 'OFFLINE' | 'MAINTENANCE';
  cpuUsage: number;
  ramUsage: number;
  gpuUsage: number;
  storageUsage: number;
  currentJob: string;
  userId: string;
}

// NEW PIPELINE ENTITIES (Venture Studio OS)
export type OpportunityStage =
  | 'LEAD'
  | 'QUALIFIED'
  | 'DISCOVERY'
  | 'EVALUATION'
  | 'PROPOSAL'
  | 'NEGOTIATION'
  | 'ACCEPTED'
  | 'ONBOARDING'
  | 'CONVERTED'
  | 'REJECTED';

export interface Opportunity {
  id: string;
  organization: string;
  contactName: string;
  source: string;
  type: string; // e.g., 'Venture Partnership', 'Spin-off opportunity'
  value: number; // Potential valuation/revenue
  industry: string;
  interest: string; // core idea pitch
  ownerId: string; // Member ID
  lastContactDate: string;
  nextAction: string;
  probability: number; // percentage (0-100)
  stage: OpportunityStage;
  notes: string;
}

export interface SOP {
  id: string;
  title: string;
  owner: string; // department
  version: string;
  estimatedTime: string;
  relatedTasks: string[];
  content: string; // Summary of SOP steps
}

export interface TestCase {
  id: string;
  title: string;
  product: string;
  feature: string;
  environment: string;
  steps: string[];
  expectedResult: string;
  actualResult: string;
  status: 'PASSED' | 'FAILED' | 'BLOCKED' | 'UNTESTED';
  testerId: string;
}

export interface Bug {
  id: string;
  title: string;
  description: string;
  status: 'REPORTED' | 'TRIAGED' | 'ASSIGNED' | 'DEVELOPMENT' | 'READY_FOR_QA' | 'TESTING' | 'CLOSED';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  ventureId: string;
  projectId: string;
  taskId: string;
}
