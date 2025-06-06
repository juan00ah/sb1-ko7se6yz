import { Agent, Project, Client, ScheduleEvent } from '../types';

export const mockAgents: Agent[] = [
  // Core Agents
  {
    id: 'maestro',
    name: 'MAESTRO',
    type: 'core',
    status: 'active',
    health: 98,
    lastHeartbeat: new Date(),
    capabilities: ['orchestration', 'flow_management', 'agent_coordination'],
    version: '1.0.0'
  },
  {
    id: 'core',
    name: 'CORE',
    type: 'core',
    status: 'active',
    health: 95,
    lastHeartbeat: new Date(),
    capabilities: ['operations_coordinator', 'system_integration'],
    version: '1.0.0'
  },
  {
    id: 'trust',
    name: 'TRUST',
    type: 'core',
    status: 'active',
    health: 100,
    lastHeartbeat: new Date(),
    capabilities: ['audit', 'compliance', 'lgpd', 'security'],
    version: '1.0.0'
  },
  {
    id: 'console',
    name: 'CONSOLE',
    type: 'core',
    status: 'active',
    health: 92,
    lastHeartbeat: new Date(),
    capabilities: ['interface_control', 'user_management'],
    version: '1.0.0'
  },
  
  // Operational Agents
  {
    id: 'tiko',
    name: 'TIKO',
    type: 'operational',
    status: 'active',
    health: 88,
    lastHeartbeat: new Date(),
    capabilities: ['scheduling', 'timeline_management', 'resource_optimization'],
    version: '1.0.0'
  },
  {
    id: 'prisma',
    name: 'PRISMA',
    type: 'operational',
    status: 'active',
    health: 94,
    lastHeartbeat: new Date(),
    capabilities: ['production_planning', 'quality_control'],
    version: '1.0.0'
  },
  {
    id: 'trak',
    name: 'TRAK',
    type: 'operational',
    status: 'active',
    health: 90,
    lastHeartbeat: new Date(),
    capabilities: ['logistics', 'delivery_optimization', 'tracking'],
    version: '1.0.0'
  },
  {
    id: 'nexus',
    name: 'NEXUS',
    type: 'operational',
    status: 'maintenance',
    health: 75,
    lastHeartbeat: new Date(Date.now() - 300000),
    capabilities: ['inventory_management', 'supply_chain'],
    version: '1.0.0'
  },

  // Sales Agents
  {
    id: 'zac',
    name: 'ZAC',
    type: 'sales',
    status: 'active',
    health: 96,
    lastHeartbeat: new Date(),
    capabilities: ['lead_capture', 'lead_qualification', 'chatbot'],
    version: '1.0.0'
  },
  {
    id: 'axel',
    name: 'AXEL',
    type: 'sales',
    status: 'active',
    health: 93,
    lastHeartbeat: new Date(),
    capabilities: ['3d_proposals', 'budget_generation', 'visualization'],
    version: '1.0.0'
  },
  {
    id: 'max',
    name: 'MAX',
    type: 'sales',
    status: 'active',
    health: 89,
    lastHeartbeat: new Date(),
    capabilities: ['sales_funnel', 'conversion_optimization'],
    version: '1.0.0'
  },
  {
    id: 'aria',
    name: 'ARIA',
    type: 'sales',
    status: 'active',
    health: 91,
    lastHeartbeat: new Date(),
    capabilities: ['customer_service', 'support_automation'],
    version: '1.0.0'
  }
];

export const mockProjects: Project[] = [
  {
    id: 'proj-001',
    clientName: 'Maria Silva',
    type: 'cozinha',
    status: 'producao',
    progress: 65,
    startDate: new Date('2024-01-15'),
    deliveryDate: new Date('2024-02-10'),
    value: 12500,
    assignedMontador: 'Juan',
    priority: 'alta'
  },
  {
    id: 'proj-002',
    clientName: 'João Santos',
    type: 'armario',
    status: 'aprovado',
    progress: 25,
    startDate: new Date('2024-01-20'),
    deliveryDate: new Date('2024-02-15'),
    value: 4800,
    assignedMontador: 'Sócio',
    priority: 'media'
  },
  {
    id: 'proj-003',
    clientName: 'Ana Costa',
    type: 'escritorio',
    status: 'montagem',
    progress: 85,
    startDate: new Date('2024-01-10'),
    deliveryDate: new Date('2024-02-05'),
    value: 3200,
    assignedMontador: 'Juan',
    priority: 'baixa'
  },
  {
    id: 'proj-004',
    clientName: 'Carlos Oliveira',
    type: 'estante',
    status: 'proposta',
    progress: 10,
    startDate: new Date('2024-01-25'),
    deliveryDate: new Date('2024-02-20'),
    value: 2800,
    assignedMontador: 'Sócio',
    priority: 'media'
  }
];

export const mockClients: Client[] = [
  {
    id: 'client-001',
    name: 'Maria Silva',
    email: 'maria.silva@email.com',
    phone: '(11) 99999-1234',
    address: 'Rua das Flores, 123 - São Paulo, SP',
    score: 95,
    status: 'cliente',
    projects: ['proj-001'],
    lastContact: new Date('2024-01-15')
  },
  {
    id: 'client-002',
    name: 'João Santos',
    email: 'joao.santos@email.com',
    phone: '(11) 88888-5678',
    address: 'Av. Paulista, 456 - São Paulo, SP',
    score: 78,
    status: 'cliente',
    projects: ['proj-002'],
    lastContact: new Date('2024-01-18')
  },
  {
    id: 'client-003',
    name: 'Ana Costa',
    email: 'ana.costa@email.com',
    phone: '(11) 77777-9012',
    address: 'Rua Augusta, 789 - São Paulo, SP',
    score: 82,
    status: 'cliente',
    projects: ['proj-003'],
    lastContact: new Date('2024-01-12')
  },
  {
    id: 'client-004',
    name: 'Pedro Lima',
    email: 'pedro.lima@email.com',
    phone: '(11) 66666-3456',
    address: 'Rua Oscar Freire, 321 - São Paulo, SP',
    score: 65,
    status: 'lead',
    projects: [],
    lastContact: new Date('2024-01-22')
  }
];

export const mockScheduleEvents: ScheduleEvent[] = [
  {
    id: 'event-001',
    title: 'Produção Cozinha - Maria Silva',
    type: 'producao',
    start: new Date('2024-01-29T08:00:00'),
    end: new Date('2024-01-29T17:00:00'),
    projectId: 'proj-001',
    montador: 'Juan',
    status: 'em_andamento'
  },
  {
    id: 'event-002',
    title: 'Montagem Escritório - Ana Costa',
    type: 'montagem',
    start: new Date('2024-01-30T09:00:00'),
    end: new Date('2024-01-30T15:00:00'),
    projectId: 'proj-003',
    montador: 'Juan',
    status: 'agendado'
  },
  {
    id: 'event-003',
    title: 'Reunião Cliente - João Santos',
    type: 'reuniao',
    start: new Date('2024-01-31T14:00:00'),
    end: new Date('2024-01-31T15:00:00'),
    projectId: 'proj-002',
    montador: 'Sócio',
    status: 'agendado'
  }
];