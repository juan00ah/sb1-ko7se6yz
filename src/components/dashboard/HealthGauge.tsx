import React from 'react';
import { SystemHealth } from '../../types';

interface HealthGaugeProps {
  health: SystemHealth;
}

export function HealthGauge({ health }: HealthGaugeProps) {
  const getHealthColor = (value: number) => {
    if (value >= 90) return 'text-green-600';
    if (value >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthBg = (value: number) => {
    if (value >= 90) return 'bg-green-500';
    if (value >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (health.overall / 100) * circumference;

  return (
    <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Saúde do Sistema</h3>
      
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className={getHealthColor(health.overall)}
              style={{
                transition: 'stroke-dashoffset 0.5s ease-in-out',
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`text-2xl font-bold ${getHealthColor(health.overall)}`}>
                {health.overall}%
              </div>
              <div className="text-xs text-gray-500">Geral</div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Agentes</span>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getHealthBg(health.agents)}`}></div>
            <span className="text-sm font-medium">{health.agents}%</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Projetos</span>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getHealthBg(health.projects)}`}></div>
            <span className="text-sm font-medium">{health.projects}%</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Performance</span>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getHealthBg(health.performance)}`}></div>
            <span className="text-sm font-medium">{health.performance}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}