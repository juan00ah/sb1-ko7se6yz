import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { mockScheduleEvents } from '../data/mockData';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, addWeeks, subWeeks, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Schedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getEventsForDay = (date: Date) => {
    return mockScheduleEvents.filter(event => 
      isSameDay(new Date(event.start), date)
    );
  };

  const eventTypeColors = {
    producao: 'bg-blue-100 text-blue-800 border-blue-200',
    montagem: 'bg-purple-100 text-purple-800 border-purple-200',
    entrega: 'bg-green-100 text-green-800 border-green-200',
    reuniao: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  };

  const eventTypeLabels = {
    producao: 'Produção',
    montagem: 'Montagem',
    entrega: 'Entrega',
    reuniao: 'Reunião'
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cronograma</h1>
          <p className="text-gray-600 mt-1">Agendamento de produção, montagem e entregas</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="h-4 w-4" />
          <span>Novo Agendamento</span>
        </button>
      </div>

      {/* Calendar Controls */}
      <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentDate(subWeeks(currentDate, 1))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            
            <h2 className="text-xl font-semibold text-gray-900">
              {format(weekStart, 'dd MMM', { locale: ptBR })} - {format(weekEnd, 'dd MMM yyyy', { locale: ptBR })}
            </h2>
            
            <button
              onClick={() => setCurrentDate(addWeeks(currentDate, 1))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Hoje
            </button>
            
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('week')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'week'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Semana
              </button>
              <button
                onClick={() => setViewMode('month')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'month'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Mês
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {weekDays.map((day) => (
            <div key={day.toISOString()} className="p-4 text-center border-r border-gray-200 last:border-r-0">
              <div className="text-sm font-medium text-gray-900">
                {format(day, 'EEE', { locale: ptBR })}
              </div>
              <div className={`text-lg font-bold mt-1 ${
                isSameDay(day, new Date()) ? 'text-primary-600' : 'text-gray-700'
              }`}>
                {format(day, 'd')}
              </div>
            </div>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-7 min-h-96">
          {weekDays.map((day) => {
            const dayEvents = getEventsForDay(day);
            
            return (
              <div key={day.toISOString()} className="border-r border-gray-200 last:border-r-0 p-2 space-y-2">
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`p-2 rounded-lg border text-xs ${eventTypeColors[event.type]} cursor-pointer hover:shadow-sm transition-shadow`}
                  >
                    <div className="font-medium truncate">{event.title}</div>
                    <div className="flex items-center space-x-1 mt-1 text-xs opacity-75">
                      <Clock className="h-3 w-3" />
                      <span>{format(new Date(event.start), 'HH:mm')}</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-1 text-xs opacity-75">
                      <User className="h-3 w-3" />
                      <span>{event.montador}</span>
                    </div>
                    <div className="mt-1">
                      <StatusBadge status={event.status} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Event List */}
      <div className="bg-white rounded-xl shadow-soft border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Próximos Eventos</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {mockScheduleEvents.slice(0, 5).map((event) => (
            <div key={event.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${eventTypeColors[event.type]}`}>
                      {eventTypeLabels[event.type]}
                    </div>
                    <h4 className="text-lg font-medium text-gray-900">{event.title}</h4>
                  </div>
                  
                  <div className="flex items-center space-x-6 mt-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(event.start), 'dd/MM/yyyy', { locale: ptBR })}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>
                        {format(new Date(event.start), 'HH:mm')} - {format(new Date(event.end), 'HH:mm')}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{event.montador}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <StatusBadge status={event.status} />
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                    Editar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Legenda</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(eventTypeLabels).map(([type, label]) => (
            <div key={type} className="flex items-center space-x-2">
              <div className={`w-4 h-4 rounded border ${eventTypeColors[type as keyof typeof eventTypeColors]}`}></div>
              <span className="text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}