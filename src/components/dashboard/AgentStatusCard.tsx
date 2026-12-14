import { Clock } from 'lucide-react';
import { Agent } from '../../types';
import { StatusBadge } from '../common/StatusBadge';

interface AgentStatusCardProps {
  agent: Agent;
}

export function AgentStatusCard({ agent }: AgentStatusCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
        <StatusBadge status={agent.status} />
      </div>

      <p className="text-sm text-gray-600 mb-4">{agent.description}</p>

      <div className="flex items-center text-sm text-gray-500 mb-4">
        <Clock className="h-4 w-4 mr-2" />
        <span>{agent.schedule}</span>
      </div>

      <div className="flex flex-wrap gap-1">
        {agent.capabilities.map((capability) => (
          <span
            key={capability}
            className="px-2 py-1 text-xs bg-primary-50 text-primary-700 rounded-md"
          >
            {capability}
          </span>
        ))}
      </div>
    </div>
  );
}
