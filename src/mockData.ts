import type {
  Member,
  Venture,
  Project,
  Requirement,
  Task,
  Milestone,
  Document,
  Meeting,
  Decision,
  Risk,
  Notification,
  ActivityLog,
  HardwareResource,
  Opportunity,
  SOP,
  TestCase,
  Bug
} from './types';

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'mem-1',
    name: 'Arjun Mehta',
    role: 'Venture & Product Lead',
    team: 'Product',
    skills: ['Product Discovery', 'PRD Strategy', 'MVP Validation', 'User Research'],
    availabilityHours: 40,
    assignedHours: 32,
    avatarText: 'AM',
    email: 'arjun@projectx.io'
  },
  {
    id: 'mem-2',
    name: 'Sarah Jenkins',
    role: 'Tech Lead / Architect',
    team: 'Technology',
    skills: ['System Architecture', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'QA'],
    availabilityHours: 40,
    assignedHours: 38,
    avatarText: 'SJ',
    email: 'sarah.j@projectx.io'
  },
  {
    id: 'mem-3',
    name: 'Dheeraj Kumar',
    role: 'Design Lead',
    team: 'Design',
    skills: ['UX Research', 'Information Architecture', 'Figma', 'UI Design', 'Design Systems'],
    availabilityHours: 40,
    assignedHours: 42,
    avatarText: 'DK',
    email: 'dheeraj.k@projectx.io'
  },
  {
    id: 'mem-4',
    name: 'Priya Sharma',
    role: 'Senior Researcher',
    team: 'Research',
    skills: ['Market Analysis', 'Competitor Benchmarking', 'Technology Forecasting', 'Data Modeling'],
    availabilityHours: 40,
    assignedHours: 20,
    avatarText: 'PS',
    email: 'priya@projectx.io'
  },
  {
    id: 'mem-5',
    name: 'Marcus Vance',
    role: 'Operations Coordinator',
    team: 'Operations',
    skills: ['Project Scheduling', 'Hiring Frameworks', 'Process Automation', 'Resource Allocations'],
    availabilityHours: 40,
    assignedHours: 15,
    avatarText: 'MV',
    email: 'marcus@projectx.io'
  }
];

export const MOCK_VENTURES: Venture[] = [
  {
    id: 'ven-1',
    name: 'Veloce',
    logoText: 'VL',
    description: 'An AI-powered adaptive EdTech platform that personalizes textbook assignments and learning paces for K-12 students.',
    category: 'EdTech',
    industry: 'Education Technology',
    founders: ['Dr. Linda Torres', 'Ray Chen'],
    teamIds: ['mem-1', 'mem-2', 'mem-3'],
    website: 'https://veloce-learning.io',
    creationDate: '2026-02-15',
    stage: 'MVP',
    projectLeadId: 'mem-1',
    priority: 'HIGH',
    status: 'ACTIVE',
    health: {
      product: 82,
      business: 74,
      tech: 61,
      design: 88,
      research: 73,
      operations: 69,
      team: 91,
      finance: 56,
      overall: 74
    },
    riskLevel: 'HIGH',
    outcomeInfo: '8/12 users successfully completed onboarding. Friction in module 3 identified and resolved.'
  },
  {
    id: 'ven-2',
    name: 'AuraHealth',
    logoText: 'AH',
    description: 'Next-generation MedTech tracking using local privacy-first biometric sensors and edge ML anomaly alerts.',
    category: 'MedTech',
    industry: 'Healthcare Technology',
    founders: ['Aisha Al-Jamil', 'Dr. David Stein'],
    teamIds: ['mem-1', 'mem-4', 'mem-2'],
    website: 'https://aura-sensing.net',
    creationDate: '2026-04-10',
    stage: 'DISCOVERY',
    projectLeadId: 'mem-1',
    priority: 'CRITICAL',
    status: 'ACTIVE',
    health: {
      product: 95,
      business: 88,
      tech: 92,
      design: 90,
      research: 96,
      operations: 85,
      team: 98,
      finance: 70,
      overall: 91
    },
    riskLevel: 'LOW',
    outcomeInfo: 'Initial cardiac filters tested on 4 sensor configurations with 98% accuracy.'
  },
  {
    id: 'ven-3',
    name: 'ZenithFlow',
    logoText: 'ZF',
    description: 'Decentralized local logistics coordination matching idle warehouse capacities with rural delivery routes.',
    category: 'Logistics',
    industry: 'Supply Chain & Transportation',
    founders: ['Kenji Sato'],
    teamIds: ['mem-3', 'mem-5'],
    website: 'https://zenithflow.tech',
    creationDate: '2026-05-01',
    stage: 'VALIDATION',
    projectLeadId: 'mem-5',
    priority: 'MEDIUM',
    status: 'ACTIVE',
    health: {
      product: 60,
      business: 65,
      tech: 80,
      design: 55,
      research: 70,
      operations: 85,
      team: 72,
      finance: 60,
      overall: 68
    },
    riskLevel: 'MEDIUM',
    outcomeInfo: '15 operators interviewed. Custom routing pipeline prioritized over public map APIs.'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Veloce MVP Development',
    description: 'Building and testing the core adaptive study interface, student dashboard, and automated teacher reports.',
    ventureId: 'ven-1',
    ownerId: 'mem-1',
    teamIds: ['mem-1', 'mem-2', 'mem-3'],
    startDate: '2026-07-01',
    deadline: '2026-09-20',
    status: 'ACTIVE',
    priority: 'HIGH',
    budgetInfo: '450 Engineering Hours, 150 Design Hours'
  },
  {
    id: 'proj-2',
    name: 'AuraHealth Biosensor Feasibility Study',
    description: 'Evaluating local noise filtering algorithms on sensor prototypes to ensure data purity for health alerts.',
    ventureId: 'ven-2',
    ownerId: 'mem-4',
    teamIds: ['mem-4', 'mem-2'],
    startDate: '2026-07-15',
    deadline: '2026-10-01',
    status: 'ACTIVE',
    priority: 'CRITICAL',
    budgetInfo: '100 Research Hours, 50 Tech Hours'
  },
  {
    id: 'proj-3',
    name: 'ZenithFlow Regional User Survey',
    description: 'Executing user validation interviews and flow simulations with 35 independent operators in targeted districts.',
    ventureId: 'ven-3',
    ownerId: 'mem-5',
    teamIds: ['mem-5', 'mem-3'],
    startDate: '2026-08-10',
    deadline: '2026-09-10',
    status: 'ACTIVE',
    priority: 'MEDIUM',
    budgetInfo: '80 Operations Hours'
  }
];

export const MOCK_REQUIREMENTS: Requirement[] = [
  {
    id: 'req-101',
    title: 'Student Adaptive Learning Engine',
    description: 'The algorithm must adjust text complexity based on reading speed, quiz scores, and daily fatigue inputs.',
    ventureId: 'ven-1',
    category: 'Product Engine',
    priority: 'CRITICAL',
    requesterId: 'mem-1',
    ownerId: 'mem-2',
    status: 'IN PROGRESS',
    deadline: '2026-09-05',
    dependencies: [],
    relatedProjectId: 'proj-1',
    commentsCount: 5,
    clientVisible: true
  },
  {
    id: 'req-102',
    title: 'Parent/Teacher Analytics Dashboard',
    description: 'Consolidated visualization tracking assignment completion rates and warning triggers for struggling students.',
    ventureId: 'ven-1',
    category: 'Analytics UI',
    priority: 'HIGH',
    requesterId: 'mem-1',
    ownerId: 'mem-3',
    status: 'BLOCKED',
    deadline: '2026-09-10',
    dependencies: ['req-101'],
    relatedProjectId: 'proj-1',
    commentsCount: 8,
    clientVisible: true
  },
  {
    id: 'req-201',
    title: 'Privacy-First Edge Encryption',
    description: 'Ensure local biosensor streams are fully AES-256 encrypted before local flash storage dump.',
    ventureId: 'ven-2',
    category: 'Security Infrastructure',
    priority: 'CRITICAL',
    requesterId: 'mem-2',
    ownerId: 'mem-2',
    status: 'APPROVED',
    deadline: '2026-09-15',
    dependencies: [],
    relatedProjectId: 'proj-2',
    commentsCount: 2,
    clientVisible: false
  },
  {
    id: 'req-301',
    title: 'Warehouse Matching Workflow API',
    description: 'Endpoints to query current empty square footage based on geographic radius search.',
    ventureId: 'ven-3',
    category: 'Backend Integration',
    priority: 'MEDIUM',
    requesterId: 'mem-5',
    ownerId: 'mem-2',
    status: 'NEW',
    deadline: '2026-09-25',
    dependencies: [],
    relatedProjectId: 'proj-3',
    commentsCount: 0,
    clientVisible: true
  }
];

export const MOCK_MILESTONES: Milestone[] = [
  {
    id: 'mil-1',
    title: 'Adaptive Algorithm Complete',
    projectId: 'proj-1',
    ventureId: 'ven-1',
    deadline: '2026-09-01',
    progress: 75,
    tasksCount: 12,
    completedCount: 9,
    riskLevel: 'MEDIUM'
  },
  {
    id: 'mil-2',
    title: 'Teacher Interface Signoff',
    projectId: 'proj-1',
    ventureId: 'ven-1',
    deadline: '2026-09-12',
    progress: 20,
    tasksCount: 10,
    completedCount: 2,
    riskLevel: 'HIGH'
  },
  {
    id: 'mil-3',
    title: 'Hardware Proof of Concept V1',
    projectId: 'proj-2',
    ventureId: 'ven-2',
    deadline: '2026-09-15',
    progress: 90,
    tasksCount: 6,
    completedCount: 5,
    riskLevel: 'LOW'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 'task-101',
    title: 'Define student adaptive heuristics',
    description: 'Map math competency quiz outputs to student level modifiers. Write core logic unit tests.',
    ownerId: 'mem-1',
    assigneeId: 'mem-2',
    team: 'Technology',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    milestoneId: 'mil-1',
    priority: 'CRITICAL',
    status: 'IN PROGRESS',
    estimatedEffort: 40,
    actualEffort: 32,
    startDate: '2026-08-10',
    dueDate: '2026-08-30',
    dependencies: [],
    commentsCount: 3,
    clientVisible: false,
    sopId: 'sop-02'
  },
  {
    id: 'task-102',
    title: 'Design adaptive interface wireframes',
    description: 'Build wireframes demonstrating student textbook layout adjustments based on reading parameters.',
    ownerId: 'mem-1',
    assigneeId: 'mem-3',
    team: 'Design',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    milestoneId: 'mil-1',
    priority: 'HIGH',
    status: 'REVIEW',
    estimatedEffort: 24,
    actualEffort: 28,
    startDate: '2026-08-12',
    dueDate: '2026-08-25', // Overdue as of Aug 26
    dependencies: [],
    commentsCount: 4,
    clientVisible: true,
    sopId: 'sop-01'
  },
  {
    id: 'task-103',
    title: 'Build adaptivity scoring microservice',
    description: 'Write local Node express service logic to process learning metrics.',
    ownerId: 'mem-2',
    assigneeId: 'mem-2',
    team: 'Technology',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    milestoneId: 'mil-1',
    priority: 'HIGH',
    status: 'READY',
    estimatedEffort: 30,
    actualEffort: 0,
    startDate: '2026-08-28',
    dueDate: '2026-09-05',
    dependencies: ['task-101'],
    commentsCount: 1,
    clientVisible: false
  },
  {
    id: 'task-104',
    title: 'Design teacher dashboard analytics panel',
    description: 'Create high-fidelity interactive prototype for teacher classroom progression graphs. Blocked waiting on final metrics definitions in PRD and UX adaptive heuristic review.',
    ownerId: 'mem-3',
    assigneeId: 'mem-3',
    team: 'Design',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    milestoneId: 'mil-2',
    priority: 'HIGH',
    status: 'BLOCKED',
    estimatedEffort: 35,
    actualEffort: 4,
    startDate: '2026-08-20',
    dueDate: '2026-09-10',
    dependencies: ['task-102'],
    commentsCount: 7,
    clientVisible: true
  },
  {
    id: 'task-201',
    title: 'Write raw signal filtering models',
    description: 'Implement butterworth bandpass filters in Python to isolate cardiac cycles from wrist sensors.',
    ownerId: 'mem-4',
    assigneeId: 'mem-4',
    team: 'Research',
    ventureId: 'ven-2',
    projectId: 'proj-2',
    milestoneId: 'mil-3',
    priority: 'CRITICAL',
    status: 'COMPLETED',
    estimatedEffort: 50,
    actualEffort: 48,
    startDate: '2026-07-20',
    dueDate: '2026-08-20',
    dependencies: [],
    commentsCount: 2,
    clientVisible: false
  },
  {
    id: 'task-202',
    title: 'Test battery life under signal loads',
    description: 'Benchmark microcontroller discharge rate while running local inference loop at 100Hz.',
    ownerId: 'mem-2',
    assigneeId: 'mem-2',
    team: 'Technology',
    ventureId: 'ven-2',
    projectId: 'proj-2',
    milestoneId: 'mil-3',
    priority: 'MEDIUM',
    status: 'IN PROGRESS',
    estimatedEffort: 20,
    actualEffort: 18,
    startDate: '2026-08-15',
    dueDate: '2026-08-29',
    dependencies: ['task-201'],
    commentsCount: 0,
    clientVisible: false
  },
  {
    id: 'task-301',
    title: 'Conduct rural route interviews',
    description: 'Perform structured interviews with 15 delivery providers to detail scheduling pain points.',
    ownerId: 'mem-5',
    assigneeId: 'mem-5',
    team: 'Operations',
    ventureId: 'ven-3',
    projectId: 'proj-3',
    priority: 'MEDIUM',
    status: 'IN PROGRESS',
    estimatedEffort: 40,
    actualEffort: 35,
    startDate: '2026-08-12',
    dueDate: '2026-08-30',
    dependencies: [],
    commentsCount: 1,
    clientVisible: true
  }
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc-101',
    name: 'Veloce_Product_Requirements_Document_v1.2',
    type: 'PRD',
    ownerId: 'mem-1',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    tags: ['Adaptive Engine', 'Milestone 1', 'PRD'],
    version: '1.2',
    date: '2026-07-05',
    clientVisible: true
  },
  {
    id: 'doc-102',
    name: 'Veloce_User_Flows_Adaptive_V1',
    type: 'TECHNICAL_DOC',
    ownerId: 'mem-3',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    tags: ['UX', 'Student Journey', 'Figma'],
    version: '1.0',
    date: '2026-08-18',
    clientVisible: false
  },
  {
    id: 'doc-201',
    name: 'AuraHealth_Biosensor_Signal_Report',
    type: 'RESEARCH_REPORT',
    ownerId: 'mem-4',
    ventureId: 'ven-2',
    projectId: 'proj-2',
    tags: ['Hardware Feasibility', 'Filter Algorithms', 'Research'],
    version: '2.1',
    date: '2026-08-20',
    clientVisible: false
  },
  {
    id: 'doc-301',
    name: 'ZenithFlow_Operator_Interview_Transcript',
    type: 'MEETING_NOTES',
    ownerId: 'mem-5',
    ventureId: 'ven-3',
    projectId: 'proj-3',
    tags: ['User Survey', 'Interviews'],
    version: '1.0',
    date: '2026-08-15',
    clientVisible: true
  }
];

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'meet-1',
    title: 'Veloce Adaptive Heuristics Review',
    date: '2026-08-26',
    time: '10:00 - 11:00 AM',
    participants: ['mem-1', 'mem-2', 'mem-3'],
    ventureId: 'ven-1',
    projectId: 'proj-1',
    agenda: 'Align on scoring heuristics and map final UX states based on fatigue inputs.',
    notes: 'Agreed to scale difficulty level incrementally rather than in sudden jumps. Dheeraj to update mockups accordingly.',
    decisions: ['Limit maximum adaptive difficulty adjustments to 15% delta per study module'],
    actionItemIds: ['task-102']
  },
  {
    id: 'meet-2',
    title: 'AuraHealth Edge Algorithm Deep-Dive',
    date: '2026-08-28',
    time: '2:00 - 3:30 PM',
    participants: ['mem-4', 'mem-2'],
    ventureId: 'ven-2',
    projectId: 'proj-2',
    agenda: 'Review signal filtering reports and define hardware power budget goals.',
    notes: 'Prepare prototype simulation files for edge execution tests.',
    decisions: [],
    actionItemIds: ['task-202']
  }
];

export const MOCK_DECISIONS: Decision[] = [
  {
    id: 'dec-101',
    ventureId: 'ven-1',
    topic: 'Local DB Selection for Adaptive Rules Engine',
    decisionText: 'Utilize PostgreSQL locally with JSONB profiles rather than Redis cache.',
    reason: 'Strong schema guarantees and ability to run structural queries directly on local network nodes without setting up separate database caches in Phase 1.',
    alternatives: ['Redis for quick rule retrieval', 'SQLite client-side sync DB'],
    makerId: 'mem-2',
    date: '2026-08-14',
    status: 'APPROVED'
  },
  {
    id: 'dec-201',
    ventureId: 'ven-2',
    topic: 'Edge ML Inference Library',
    decisionText: 'Deploy TensorFlow Lite Micro for signal categorization directly on ARM Cortex-M4.',
    reason: 'Proven stability and support for basic convolutional filters on lower-power microcontrollers.',
    alternatives: ['Custom lightweight Python-to-C logic', 'Edge Impulse SDK'],
    makerId: 'mem-2',
    date: '2026-08-05',
    status: 'APPROVED'
  }
];

export const MOCK_RISKS: Risk[] = [
  {
    id: 'risk-101',
    title: 'Veloce adaptive logic timeline delay',
    description: 'Complex rules for student fatigue tracking might take longer to test, risking the MVP beta milestone date.',
    probability: 'HIGH',
    impact: 'HIGH',
    severity: 'CRITICAL',
    ownerId: 'mem-1',
    mitigation: 'Simplify fatigue heuristics for v0.1 pilot and assign Sarah as primary developer support.',
    status: 'OPEN',
    deadline: '2026-09-01',
    ventureId: 'ven-1'
  },
  {
    id: 'risk-301',
    title: 'ZenithFlow route operator response rate',
    description: 'Potential lack of engagement from independent transport providers in survey districts.',
    probability: 'MEDIUM',
    impact: 'HIGH',
    severity: 'HIGH',
    ownerId: 'mem-5',
    mitigation: 'Offer localized fuel card incentives and conduct face-to-face walkthroughs.',
    status: 'OPEN',
    deadline: '2026-09-05',
    ventureId: 'ven-3'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    title: 'Overdue Task Detected',
    description: 'Task "Design adaptive interface wireframes" for Veloce was due on August 25 and is still in REVIEW.',
    priority: 'URGENT',
    timestamp: '2026-08-26T08:00:00Z',
    read: false,
    ventureId: 'ven-1',
    taskId: 'task-102'
  },
  {
    id: 'notif-2',
    title: 'Dependency Blocker Triggered',
    description: 'Task "Design teacher dashboard analytics panel" (mem-3) is blocked because the upstream wireframe task is delayed.',
    priority: 'IMPORTANT',
    timestamp: '2026-08-26T09:15:00Z',
    read: false,
    ventureId: 'ven-1',
    taskId: 'task-104'
  },
  {
    id: 'notif-3',
    title: 'Venture Health Alert',
    description: 'Veloce timeline health indicator updated to RED due to delayed milestone "Adaptive Algorithm Complete".',
    priority: 'IMPORTANT',
    timestamp: '2026-08-25T17:30:00Z',
    read: true,
    ventureId: 'ven-1'
  }
];

export const MOCK_ACTIVITY: ActivityLog[] = [
  {
    id: 'act-1',
    timestamp: '2026-08-26T09:42:00Z',
    userId: 'mem-1',
    userName: 'Arjun Mehta',
    action: 'created requirement',
    entityType: 'Requirement',
    entityId: 'req-301',
    entityName: 'Warehouse Matching Workflow API'
  },
  {
    id: 'act-2',
    timestamp: '2026-08-26T10:02:00Z',
    userId: 'mem-1',
    userName: 'Arjun Mehta',
    action: 'assigned task',
    entityType: 'Task',
    entityId: 'task-103',
    entityName: 'Build adaptivity scoring microservice'
  },
  {
    id: 'act-3',
    timestamp: '2026-08-26T11:20:00Z',
    userId: 'mem-3',
    userName: 'Dheeraj Kumar',
    action: 'uploaded document',
    entityType: 'Document',
    entityId: 'doc-102',
    entityName: 'Veloce_User_Flows_Adaptive_V1'
  },
  {
    id: 'act-4',
    timestamp: '2026-08-26T12:10:00Z',
    userId: 'mem-1',
    userName: 'Arjun Mehta',
    action: 'approved design',
    entityType: 'Task',
    entityId: 'task-102',
    entityName: 'Design adaptive interface wireframes'
  }
];

export const MOCK_HARDWARE: HardwareResource[] = [
  {
    id: 'node-01',
    name: 'GPU NODE 01 (V100-PCIE-32GB)',
    status: 'ONLINE',
    cpuUsage: 42,
    ramUsage: 61,
    gpuUsage: 73,
    storageUsage: 48,
    currentJob: 'RAG Embedding Generation - Knowledge Base',
    userId: 'mem-4'
  },
  {
    id: 'node-02',
    name: 'GPU NODE 02 (A100-SXM4-80GB)',
    status: 'ONLINE',
    cpuUsage: 12,
    ramUsage: 25,
    gpuUsage: 0,
    storageUsage: 19,
    currentJob: 'IDLE - Awaiting Task Simulation Jobs',
    userId: 'mem-2'
  }
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    organization: 'MediSync Solutions',
    contactName: 'Aisha Al-Jamil',
    source: 'University Pitch Comp',
    type: 'Venture Partnership',
    value: 1200000,
    industry: 'Healthcare Analytics',
    interest: 'Real-time dashboard matching available doctors to emergency hospital overflows.',
    ownerId: 'mem-1',
    lastContactDate: '2026-08-20',
    nextAction: 'Finalize onboarding agreement',
    probability: 90,
    stage: 'ACCEPTED',
    notes: 'Approved by Project X Investment Committee. Ready for workspace conversion.'
  },
  {
    id: 'opp-2',
    organization: 'GigaWatt Materials',
    contactName: 'Elena Rostova',
    source: 'Cold Outreach',
    type: 'Studio Incubation',
    value: 850000,
    industry: 'CleanTech Energy',
    interest: 'Hardware micro-grid panels utilizing urban residual heat grids.',
    ownerId: 'mem-4',
    lastContactDate: '2026-08-25',
    nextAction: 'Discovery Call',
    probability: 40,
    stage: 'DISCOVERY',
    notes: 'Elena responsive. Needs technical evaluation from Sarah regarding material tolerances.'
  },
  {
    id: 'opp-3',
    organization: 'OmniRoute Logistics',
    contactName: 'Kenji Sato',
    source: 'Referral',
    type: 'Joint Venture',
    value: 2300000,
    industry: 'Supply Chain',
    interest: 'Matching regional logistics flows to under-utilized transport hubs.',
    ownerId: 'mem-5',
    lastContactDate: '2026-08-24',
    nextAction: 'Submit evaluation proposal',
    probability: 60,
    stage: 'EVALUATION',
    notes: 'Kenji interested in localized testing. We need a budget breakdown.'
  }
];

export const MOCK_SOPS: SOP[] = [
  {
    id: 'sop-01',
    title: 'How to Conduct Product Discovery Interviews',
    owner: 'Product',
    version: '2.1',
    estimatedTime: '90 mins',
    relatedTasks: ['task-102', 'task-301'],
    content: `1. Define target user assumptions.
2. Structure open-ended questions targeting current workflow friction.
3. Record interview transcripts and tag key friction keywords.
4. Synthesize findings into requirements in PXOS.`
  },
  {
    id: 'sop-02',
    title: 'MVP Scoping and Architecture Framework',
    owner: 'Technology',
    version: '1.4',
    estimatedTime: '120 mins',
    relatedTasks: ['task-101', 'task-103'],
    content: `1. Map user stories to minimal engineering blocks.
2. Formulate ERD schema diagrams using PostgreSQL models.
3. Outline core API endpoints.
4. Establish local node server tests.`
  }
];

export const MOCK_TEST_CASES: TestCase[] = [
  {
    id: 'test-101',
    title: 'Local adaptive parsing heuristics validation',
    product: 'Veloce Engine',
    feature: 'Heuristic rules engine',
    environment: 'Local sandbox Node node',
    steps: [
      '1. Seed student progress data containing fatigue inputs.',
      '2. Query adaptivity microservice endpoint.',
      '3. Verify score adjusts by <= 15% delta.'
    ],
    expectedResult: 'Difficulty score adjustments correctly bounded between limits.',
    actualResult: 'Heuristics verified within margins, returning correct bounds.',
    status: 'PASSED',
    testerId: 'mem-2'
  },
  {
    id: 'test-102',
    title: 'Edge ML Cardiac signal filtering',
    product: 'AuraHealth edge device',
    feature: 'Signal filtering model',
    environment: 'ARM Cortex-M4 simulator',
    steps: [
      '1. Feed noisy raw biometric signals.',
      '2. Execute filtering inference loops.',
      '3. Check cardiac signal extraction rate.'
    ],
    expectedResult: 'Cardiac noise isolated, yielding cardiac rate within 98% accuracy.',
    actualResult: 'Inference run successful. Filtered rate is 98.4% accurate.',
    status: 'PASSED',
    testerId: 'mem-2'
  }
];

export const MOCK_BUGS: Bug[] = [
  {
    id: 'bug-101',
    title: 'Scoring service timeout under high-concurrent cycles',
    description: 'Scoring calculations block event loops when multiple students submit quizzes at the exact same second.',
    status: 'DEVELOPMENT',
    severity: 'HIGH',
    ventureId: 'ven-1',
    projectId: 'proj-1',
    taskId: 'task-103'
  },
  {
    id: 'bug-201',
    title: 'Biosensor memory leaks during edge flash dump',
    description: 'Signal records cause flash buffer overflow during bulk encryption execution cycles.',
    status: 'REPORTED',
    severity: 'CRITICAL',
    ventureId: 'ven-2',
    projectId: 'proj-2',
    taskId: 'task-202'
  }
];
