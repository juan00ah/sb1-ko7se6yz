import { Bot } from 'lucide-react';

export function Header() {
  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <header className="bg-white shadow-soft border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <p className="text-sm text-gray-500 capitalize">{today}</p>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Juan</p>
              <p className="text-xs text-gray-500">Montador · Corte Fácil</p>
            </div>
            <div className="flex items-center justify-center h-9 w-9 rounded-full bg-primary-500 text-white">
              <Bot className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
