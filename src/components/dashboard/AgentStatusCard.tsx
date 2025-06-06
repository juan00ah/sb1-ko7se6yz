import React from 'react';
import { Agent } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { Activity, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface AgentStatusCardProps {
  agent: Agent;
}

const agentTypeColors = {
  core: 'bg-purple-100 text-purple-800',
  operational: 'bg-blue-100 text-blue-800',
  management: 'bg-green-100 text-green-800',
  sales: 'bg-orange-100 text-orange-800'
};

const agentTypeLabels = {
  core: 'Core',
  operational: 'Operacional',
  management: 'Gestão',
  sales: 'Vendas'
};

export function AgentStatusCard({ agent }: AgentStatusCardProps) {
  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-600';
    if (health >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
          <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${agentTypeColors[agent.type]}`}>
            {agentTypeLabels[agent.type]}
          </span>
        </div>
        <StatusBadge status={agent.status} />
      </div>

      {/* Health Indicator */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Activity className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-600">Saúde</span>
        </div>
        <span className={`text-lg font-bold ${getHealthColor(agent.health)}`}>
          {agent.health}%
        </span>
      </div>

      {/* Health Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${
            agent.health >= 90 ? 'bg-green-500' : 
            agent.health >= 70 ? 'bg-yellow-500' : 'bg-red-500'
          }`}
          style={{ width: `${agent.health}%` }}
        ></div>
      </div>

      {/* Last Heartbeat */}
      <div className="flex items-center text-sm text-gray-500">
        <Clock className="h-4 w-4 mr-2" />
        <span>
          Último ping: {formatDistanceToNow(agent.lastHeartbeat, { 
            addSuffix: true, 
            locale: ptBR 
          })}
        </span>
      </div>

      {/* Capabilities */}
      <div className="mt-4">
        <p className="text-xs text-gray-500 mb-2">Capacidades:</p>
        <div className="flex flex-wrap gap-1">
          {agent.capabilities.slice(0, 3).map((capability, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
            >
              {capability}
            </span>
          ))}
          {agent.capabilities.length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md">
              +{agent.capabilities.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}