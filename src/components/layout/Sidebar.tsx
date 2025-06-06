import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
  Hammer,
  BarChart3,
  Shield
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '#dashboard', icon: LayoutDashboard, current: true },
  { name: 'Agentes', href: '#agents', icon: Users, current: false },
  { name: 'Projetos', href: '#projects', icon: FolderOpen, current: false },
  { name: 'Cronograma', href: '#schedule', icon: Calendar, current: false },
  { name: 'Relatórios', href: '#reports', icon: BarChart3, current: false },
  { name: 'Configurações', href: '#settings', icon: Settings, current: false },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile backdrop */}
      <div className="lg:hidden fixed inset-0 z-40 bg-gray-600 bg-opacity-75" />
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 bg-white shadow-strong transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200">
            {!collapsed && (
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
                  <Hammer className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">Click</h1>
                  <p className="text-xs text-gray-500">Planejados</p>
                </div>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4 text-gray-500" />
              ) : (
                <ChevronLeft className="h-4 w-4 text-gray-500" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    item.current
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon
                    className={`flex-shrink-0 h-5 w-5 ${
                      item.current ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {!collapsed && (
                    <span className="ml-3 transition-opacity duration-200">{item.name}</span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* System Status */}
          {!collapsed && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900">Sistema Online</p>
                  <p className="text-xs text-gray-500">25 agentes ativos</p>
                </div>
                <Shield className="h-4 w-4 text-green-500" />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}