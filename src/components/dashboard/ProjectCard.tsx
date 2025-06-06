import React from 'react';
import { Calendar, User, DollarSign } from 'lucide-react';
import { Project } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface ProjectCardProps {
  project: Project;
}

const projectTypeLabels = {
  cozinha: 'Cozinha',
  armario: 'Armário',
  estante: 'Estante',
  escritorio: 'Escritório',
  banheiro: 'Banheiro'
};

const priorityColors = {
  baixa: 'bg-gray-100 text-gray-800',
  media: 'bg-blue-100 text-blue-800',
  alta: 'bg-yellow-100 text-yellow-800',
  urgente: 'bg-red-100 text-red-800'
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.clientName}</h3>
          <p className="text-sm text-gray-600">{projectTypeLabels[project.type]}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityColors[project.priority]}`}>
            {project.priority}
          </span>
          <StatusBadge status={project.status} />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Progresso</span>
          <span className="text-sm font-medium text-gray-900">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Project Details */}
      <div className="space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          <span>Entrega: {format(project.deliveryDate, 'dd/MM/yyyy', { locale: ptBR })}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <User className="h-4 w-4 mr-2" />
          <span>Montador: {project.assignedMontador}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign className="h-4 w-4 mr-2" />
          <span>Valor: R$ {project.value.toLocaleString('pt-BR')}</span>
        </div>
      </div>
    </div>
  );
}