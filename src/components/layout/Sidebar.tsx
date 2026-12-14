import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  FolderOpen,
  Calendar,
  Hammer,
} from 'lucide-react';

const navigation = [
  { name: 'Painel', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Projetos', href: '/projects', icon: FolderOpen },
  { name: 'Agentes', href: '/agents', icon: Bot },
  { name: 'Cronograma', href: '/schedule', icon: Calendar },
];

export function Sidebar() {
  return (
    <div className="fixed inset-y-0 left-0 z-50 bg-white shadow-strong w-16 lg:w-64 transition-all duration-300">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center px-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-wood-500">
              <Hammer className="h-5 w-5 text-white" />
            </div>
            <div className="hidden lg:block">
              <h1 className="text-lg font-bold text-gray-900 leading-tight">Click Planejados</h1>
              <p className="text-xs text-gray-500">Painel do Juan</p>
            </div>
          </div>
        </div>

        {/* Navegação */}
        <nav className="flex-1 space-y-1 px-2 py-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`flex-shrink-0 h-5 w-5 ${
                        isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                      }`}
                    />
                    <span className="ml-3 hidden lg:block">{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Status */}
        <div className="p-4 border-t border-gray-200 hidden lg:block">
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900">Max online</p>
              <p className="text-xs text-gray-500">Cuidando dos bastidores</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
