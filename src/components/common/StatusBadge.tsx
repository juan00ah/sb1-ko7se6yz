interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const statusConfig: Record<string, { label: string; color: string }> = {
  em_andamento: { label: 'Em andamento', color: 'bg-yellow-100 text-yellow-800' },
  futuro: { label: 'Futuro', color: 'bg-blue-100 text-blue-800' },
  finalizado: { label: 'Finalizado', color: 'bg-green-100 text-green-800' },
  active: { label: 'Ativo', color: 'bg-green-100 text-green-800' },
  agendado: { label: 'Agendado', color: 'bg-blue-100 text-blue-800' },
  concluido: { label: 'Concluído', color: 'bg-green-100 text-green-800' },
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    color: 'bg-gray-100 text-gray-800',
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${config.color} ${sizeClasses[size]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current mr-1.5" />
      {config.label}
    </span>
  );
}
