import { useState } from 'react';
import { Search } from 'lucide-react';
import { ProjectCard } from '../components/dashboard/ProjectCard';
import { projects } from '../data/mockData';
import type { ProjectStatus } from '../types';

const sections: { status: ProjectStatus; title: string; subtitle: string }[] = [
  { status: 'em_andamento', title: 'Em andamento', subtitle: 'O que está na sua mão agora' },
  { status: 'futuro', title: 'Vem aí', subtitle: 'Próximos serviços já no radar' },
  { status: 'finalizado', title: 'Finalizados', subtitle: 'Trabalhos concluídos e entregues' },
];

export function Projects() {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = projects.filter((project) =>
    project.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Projetos</h1>
        <p className="text-gray-600 mt-1">
          Suas instalações de móveis planejados, do começo ao fim.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar projeto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      {sections.map((section) => {
        const sectionProjects = filtered.filter((p) => p.status === section.status);
        if (sectionProjects.length === 0) return null;
        return (
          <div key={section.status}>
            <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
            <p className="text-sm text-gray-500 mb-4">{section.subtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sectionProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        );
      })}

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum projeto encontrado</h3>
          <p className="text-gray-600">Tente outro nome na busca.</p>
        </div>
      )}
    </div>
  );
}
