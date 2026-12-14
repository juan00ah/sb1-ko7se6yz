import { Hammer, MessageCircle, Pill, Flag, CloudRain, CalendarClock } from 'lucide-react';
import { scheduleWeek } from '../data/mockData';
import type { ScheduleItem } from '../types';

const kindStyles: Record<ScheduleItem['kind'], { classes: string; icon: typeof Hammer }> = {
  trabalho: { classes: 'bg-primary-50 text-primary-800 border-primary-100', icon: Hammer },
  conversa: { classes: 'bg-yellow-50 text-yellow-800 border-yellow-100', icon: MessageCircle },
  remedio: { classes: 'bg-red-50 text-red-800 border-red-100', icon: Pill },
  prazo: { classes: 'bg-green-50 text-green-800 border-green-100', icon: Flag },
  clima: { classes: 'bg-blue-50 text-blue-800 border-blue-100', icon: CloudRain },
};

export function Schedule() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Cronograma</h1>
        <p className="text-gray-600 mt-1">Sua semana de segunda, 14/12, a sexta, 18/12/2026.</p>
      </div>

      {/* Prazo em destaque */}
      <div className="bg-wood-50 border border-wood-200 rounded-xl p-5 flex items-center space-x-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-wood-500 text-white">
          <CalendarClock className="h-6 w-6" />
        </div>
        <div>
          <p className="font-semibold text-wood-900">Prazo da Nádia: quarta, 23/12</p>
          <p className="text-sm text-wood-700">
            Segunda é o único dia seco da semana — de terça em diante, chuva e trabalho interno.
          </p>
        </div>
      </div>

      {/* Dias da semana */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
        {scheduleWeek.map((day) => (
          <div
            key={day.dateLabel}
            className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
              <p className="font-semibold text-gray-900">{day.dayLabel}</p>
              <p className="text-sm text-gray-500">{day.dateLabel}/2026</p>
            </div>
            <div className="p-4 space-y-3">
              {day.items.map((item) => {
                const style = kindStyles[item.kind];
                const Icon = style.icon;
                return (
                  <div key={`${item.time}-${item.title}`} className={`rounded-lg border p-3 ${style.classes}`}>
                    <div className="flex items-center space-x-2">
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      {item.time && <span className="text-xs font-bold">{item.time}</span>}
                    </div>
                    <p className="text-sm font-medium mt-1">{item.title}</p>
                    {item.detail && <p className="text-xs opacity-80 mt-0.5">{item.detail}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="text-sm text-gray-500">
        Os lembretes de segunda (7h, 8h15, 8h20 e 13h) já estão programados e chegam no seu chat.
      </p>
    </div>
  );
}
