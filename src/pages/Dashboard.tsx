import React from 'react';
import { 
  Users, 
  FolderOpen, 
  Calendar, 
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { HealthGauge } from '../components/dashboard/HealthGauge';
import { ProjectCard } from '../components/dashboard/ProjectCard';
import { AgentStatusCard } from '../components/dashboard/AgentStatusCard';
import { mockProjects, mockAgents } from '../data/mockData';
import { SystemHealth } from '../types';

export function Dashboard() {
  const systemHealth: SystemHealth = {
    overall: 94,
    agents: 92,
    projects: 96,
    clients: 88,
    performance: 95
  };

  const activeProjects = mockProjects.filter(p => p.status !== 'entregue');
  const activeAgents = mockAgents.filter(a => a.status === 'active');
  const totalRevenue = mockProjects.reduce((sum, p) => sum + p.value, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Visão geral do sistema Click Planejados</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-500">Última atualização</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date().toLocaleTimeString('pt-BR')}
            </p>
          </div>
          <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Projetos Ativos"
          value={activeProjects.length}
          change={{ value: 12, type: 'increase' }}
          icon={FolderOpen}
          color="blue"
        />
        <StatCard
          title="Agentes Online"
          value={`${activeAgents.length}/25`}
          change={{ value: 8, type: 'increase' }}
          icon={Users}
          color="green"
        />
        <StatCard
          title="Receita Total"
          value={`R$ ${(totalRevenue / 1000).toFixed(0)}k`}
          change={{ value: 15, type: 'increase' }}
          icon={DollarSign}
          color="purple"
        />
        <StatCard
          title="Taxa de Entrega"
          value="96%"
          change={{ value: 3, type: 'increase' }}
          icon={CheckCircle}
          color="green"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Projects and Agents */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Projects */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Projetos Recentes</h2>
              <a href="#projects" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                Ver todos
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeProjects.slice(0, 4).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Critical Agents */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Agentes Críticos</h2>
              <a href="#agents" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                Ver todos
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockAgents.slice(0, 4).map((agent) => (
                <AgentStatusCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - System Health and Alerts */}
        <div className="space-y-8">
          {/* System Health */}
          <HealthGauge health={systemHealth} />

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 text-left bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <FolderOpen className="h-5 w-5 text-primary-600" />
                  <span className="text-sm font-medium text-primary-900">Novo Projeto</span>
                </div>
              </button>
              
              <button className="w-full flex items-center justify-between p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-900">Adicionar Cliente</span>
                </div>
              </button>
              
              <button className="w-full flex items-center justify-between p-3 text-left bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-900">Agendar Montagem</span>
                </div>
              </button>
            </div>
          </div>

          {/* System Alerts */}
          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertas do Sistema</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">Agente NEXUS em manutenção</p>
                  <p className="text-xs text-yellow-700">Inventário pode estar desatualizado</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">3 projetos próximos do prazo</p>
                  <p className="text-xs text-blue-700">Verificar cronograma de produção</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}