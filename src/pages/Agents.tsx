import React, { useState } from 'react';
import { Search, Filter, Activity, AlertCircle } from 'lucide-react';
import { AgentStatusCard } from '../components/dashboard/AgentStatusCard';
import { mockAgents } from '../data/mockData';
import { Agent } from '../types';

export function Agents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredAgents = mockAgents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || agent.type === filterType;
    const matchesStatus = filterStatus === 'all' || agent.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const agentStats = {
    total: mockAgents.length,
    active: mockAgents.filter(a => a.status === 'active').length,
    inactive: mockAgents.filter(a => a.status === 'inactive').length,
    maintenance: mockAgents.filter(a => a.status === 'maintenance').length,
    error: mockAgents.filter(a => a.status === 'error').length
  };

  const averageHealth = Math.round(
    mockAgents.reduce((sum, agent) => sum + agent.health, 0) / mockAgents.length
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agentes do Sistema</h1>
          <p className="text-gray-600 mt-1">Monitoramento e controle dos 25 agentes especializados</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-500">Saúde Média</p>
            <p className="text-lg font-bold text-green-600">{averageHealth}%</p>
          </div>
          <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
            <Activity className="h-4 w-4 text-green-600" />
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-soft p-4 border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">{agentStats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-white rounded-lg shadow-soft p-4 border border-gray-100">
          <div className="text-2xl font-bold text-green-600">{agentStats.active}</div>
          <div className="text-sm text-gray-600">Ativos</div>
        </div>
        <div className="bg-white rounded-lg shadow-soft p-4 border border-gray-100">
          <div className="text-2xl font-bold text-gray-600">{agentStats.inactive}</div>
          <div className="text-sm text-gray-600">Inativos</div>
        </div>
        <div className="bg-white rounded-lg shadow-soft p-4 border border-gray-100">
          <div className="text-2xl font-bold text-yellow-600">{agentStats.maintenance}</div>
          <div className="text-sm text-gray-600">Manutenção</div>
        </div>
        <div className="bg-white rounded-lg shadow-soft p-4 border border-gray-100">
          <div className="text-2xl font-bold text-red-600">{agentStats.error}</div>
          <div className="text-sm text-gray-600">Erro</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar agentes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">Todos os tipos</option>
                <option value="core">Core</option>
                <option value="operational">Operacional</option>
                <option value="management">Gestão</option>
                <option value="sales">Vendas</option>
              </select>
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">Todos os status</option>
              <option value="active">Ativo</option>
              <option value="inactive">Inativo</option>
              <option value="maintenance">Manutenção</option>
              <option value="error">Erro</option>
            </select>
          </div>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => (
          <AgentStatusCard key={agent.id} agent={agent} />
        ))}
      </div>

      {/* No Results */}
      {filteredAgents.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum agente encontrado</h3>
          <p className="text-gray-600">Tente ajustar os filtros ou termo de busca.</p>
        </div>
      )}
    </div>
  );
}