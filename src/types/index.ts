export interface Agent {
  id: string;
  name: string;
  type: 'core' | 'operational' | 'management' | 'sales';
  status: 'active' | 'inactive' | 'maintenance' | 'error';
  health: number;
  lastHeartbeat: Date;
  capabilities: string[];
  version: string;
}

export interface Project {
  id: string;
  clientName: string;
  type: 'cozinha' | 'armario' | 'estante' | 'escritorio' | 'banheiro';
  status: 'proposta' | 'aprovado' | 'producao' | 'montagem' | 'entregue';
  progress: number;
  startDate: Date;
  deliveryDate: Date;
  value: number;
  assignedMontador: string;
  priority: 'baixa' | 'media' | 'alta' | 'urgente';
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  score: number;
  status: 'lead' | 'cliente' | 'inativo';
  projects: string[];
  lastContact: Date;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  type: 'producao' | 'montagem' | 'entrega' | 'reuniao';
  start: Date;
  end: Date;
  projectId: string;
  montador: string;
  status: 'agendado' | 'em_andamento' | 'concluido' | 'cancelado';
}

export interface SystemHealth {
  overall: number;
  agents: number;
  projects: number;
  clients: number;
  performance: number;
}