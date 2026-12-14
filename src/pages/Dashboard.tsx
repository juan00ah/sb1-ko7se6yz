import { Link } from 'react-router-dom';
import {
  Hammer,
  FolderOpen,
  CalendarClock,
  MapPin,
  ArrowRight,
  ListChecks,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { StatCard } from '../components/dashboard/StatCard';
import { ProjectCard } from '../components/dashboard/ProjectCard';
import { projects, workByMonth, nextSteps } from '../data/mockData';

export function Dashboard() {
  const activeProjects = projects.filter((p) => p.status === 'em_andamento');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Saudação */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Olá, Juan! 👋</h1>
        <p className="text-gray-600 mt-1">
          Seu painel da Click Planejados, atualizado pelo Max. Aqui está o resumo do seu trabalho.
        </p>
      </div>

      {/* Números principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Dias trabalhados"
          value="83,5"
          subtitle="Desde 1º de julho de 2026"
          icon={Hammer}
          color="wood"
        />
        <StatCard
          title="Projetos em andamento"
          value={activeProjects.length}
          subtitle="Jéssica (São Manuel) e Nádia"
          icon={FolderOpen}
          color="blue"
        />
        <StatCard
          title="Próximo prazo"
          value="23/12"
          subtitle="Entrega da cozinha da Nádia"
          icon={CalendarClock}
          color="yellow"
        />
        <StatCard
          title="Próxima saída"
          value="Seg 14/12"
          subtitle="Finalizar a Jéssica em São Manuel"
          icon={MapPin}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gráfico */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-soft p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Dias trabalhados por mês</h2>
          <p className="text-sm text-gray-500 mb-6">
            Julho a dezembro de 2026 · *dezembro até o dia 09/12
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workByMonth} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  formatter={(value: number) => [
                    `${String(value).replace('.', ',')} dias`,
                    'Dias trabalhados',
                  ]}
                />
                <Bar dataKey="dias" radius={[6, 6, 0, 0]}>
                  {workByMonth.map((entry) => (
                    <Cell
                      key={entry.month}
                      fill={entry.month === 'Dez*' ? '#c4a889' : '#4A6FA5'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Próximos passos */}
        <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
          <div className="flex items-center space-x-2 mb-4">
            <ListChecks className="h-5 w-5 text-primary-600" />
            <h2 className="text-xl font-semibold text-gray-900">Próximos passos</h2>
          </div>
          <ul className="space-y-3">
            {nextSteps.map((step) => (
              <li key={step} className="flex items-start space-x-3 text-sm text-gray-700">
                <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-wood-500" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/schedule"
            className="mt-6 inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            Ver o cronograma da semana
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </div>

      {/* Projetos em andamento */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Projetos em andamento</h2>
          <Link to="/projects" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Ver todos
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
