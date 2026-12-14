export interface Agent {
  id: string;
  name: string;
  description: string;
  schedule: string;
  status: 'active';
  capabilities: string[];
}

export type ProjectStatus = 'em_andamento' | 'futuro' | 'finalizado';

export interface ProjectChecklist {
  label: string;
  done: number;
  total: number;
}

export interface Project {
  id: string;
  clientName: string;
  type: string;
  status: ProjectStatus;
  detail: string;
  deadline?: string;
  progress?: number;
  checklists?: ProjectChecklist[];
}

export interface ScheduleItem {
  time?: string;
  title: string;
  detail?: string;
  kind: 'trabalho' | 'conversa' | 'remedio' | 'prazo' | 'clima';
}

export interface ScheduleDay {
  dayLabel: string;
  dateLabel: string;
  items: ScheduleItem[];
}

export interface MonthWork {
  month: string;
  dias: number;
}

// Mantido para compatibilidade com o componente HealthGauge.
export interface SystemHealth {
  overall: number;
  agents: number;
  projects: number;
  clients: number;
  performance: number;
}
