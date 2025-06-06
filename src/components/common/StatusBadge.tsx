import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const statusConfig = {
  // Project statuses
  proposta: { label: 'Proposta', color: 'bg-blue-100 text-blue-800' },
  aprovado: { label: 'Aprovado', color: 'bg-green-100 text-green-800' },
  producao: { label: 'Produção', color: 'bg-yellow-100 text-yellow-800' },
  montagem: { label: 'Montagem', color: 'bg-purple-100 text-purple-800' },
  entregue: { label: 'Entregue', color: 'bg-green-100 text-green-800' },
  
  // Agent statuses
  active: { label: 'Ativo', color: 'bg-green-100 text-green-800' },
  inactive: { label: 'Inativo', color: 'bg-gray-100 text-gray-800' },
  maintenance: { label: 'Manutenção', color: 'bg-yellow-100 text-yellow-800' },
  error: { label: 'Erro', color: 'bg-red-100 text-red-800' },
  
  // Client statuses
  lead: { label: 'Lead', color: 'bg-blue-100 text-blue-800' },
  cliente: { label: 'Cliente', color: 'bg-green-100 text-green-800' },
  inativo: { label: 'Inativo', color: 'bg-gray-100 text-gray-800' },
  
  // Schedule statuses
  agendado: { label: 'Agendado', color: 'bg-blue-100 text-blue-800' },
  em_andamento: { label: 'Em Andamento', color: 'bg-yellow-100 text-yellow-800' },
  concluido: { label: 'Concluído', color: 'bg-green-100 text-green-800' },
  cancelado: { label: 'Cancelado', color: 'bg-red-100 text-red-800' }
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status as keyof typeof statusConfig] || {
    label: status,
    color: 'bg-gray-100 text-gray-800'
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm'
  };

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${config.color} ${sizeClasses[size]}`}>
      {config.label}
    </span>
  );
}