import { Calendar, CheckCircle2 } from 'lucide-react';
import { Project } from '../../types';
import { StatusBadge } from '../common/StatusBadge';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.clientName}</h3>
          <p className="text-sm text-gray-600">{project.type}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <p className="text-sm text-gray-600 mb-4">{project.detail}</p>

      {project.checklists && project.checklists.length > 0 && (
        <div className="space-y-3 mb-4">
          {project.checklists.map((checklist) => {
            const percent = checklist.total > 0
              ? Math.round((checklist.done / checklist.total) * 100)
              : 0;
            return (
              <div key={checklist.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">{checklist.label}</span>
                  <span className="text-sm font-medium text-gray-900">
                    {checklist.done}/{checklist.total}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {typeof project.progress === 'number' && !project.checklists && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">Progresso</span>
            <span className="text-sm font-medium text-gray-900">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      )}

      {project.deadline && (
        <div className="flex items-center text-sm font-medium text-primary-700">
          <Calendar className="h-4 w-4 mr-2" />
          <span>{project.deadline}</span>
        </div>
      )}

      {project.status === 'finalizado' && (
        <div className="flex items-center text-sm text-green-700">
          <CheckCircle2 className="h-4 w-4 mr-2" />
          <span>Tudo entregue</span>
        </div>
      )}
    </div>
  );
}
