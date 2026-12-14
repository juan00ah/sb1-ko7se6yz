import { Bot, Sparkles } from 'lucide-react';
import { AgentStatusCard } from '../components/dashboard/AgentStatusCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { agents } from '../data/mockData';

export function Agents() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Agentes</h1>
        <p className="text-gray-600 mt-1">
          O Max e os ajudantes automáticos que trabalham pra você, mesmo quando você está na obra.
        </p>
      </div>

      {/* Max em destaque */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl shadow-medium p-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
              <Bot className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Max</h2>
              <p className="text-primary-100 text-sm">Seu agente pessoal</p>
            </div>
          </div>
          <StatusBadge status="active" size="md" />
        </div>
        <p className="mt-4 text-primary-50">
          Sou eu! Cuido dos seus lembretes, checklists, voos para Lisboa, resumos e do controle
          do trabalho — e foi quem continuou este painel que você começou em 2025. 😄
        </p>
        <div className="mt-4 flex items-center space-x-2 text-sm text-primary-100">
          <Sparkles className="h-4 w-4" />
          <span>Disponível o tempo todo, é só chamar no chat.</span>
        </div>
      </div>

      {/* Ajudantes */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Ajudantes automáticos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentStatusCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>
    </div>
  );
}
