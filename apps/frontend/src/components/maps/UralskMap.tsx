import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { DistrictData } from '../../data/uralskData';

interface UralskMapProps {
  districts: DistrictData[];
  title: string;
  onDistrictClick?: (district: DistrictData) => void;
}

// Компонент карты районов Уральска
const FallbackMap: React.FC<UralskMapProps> = ({ districts, onDistrictClick }) => {
  const getFillColor = (value: number) => {
    if (value >= 85) return 'fill-green-500';
    if (value >= 70) return 'fill-yellow-500';
    if (value >= 55) return 'fill-red-500';
    return 'fill-gray-500';
  };

  return (
    <div className="relative bg-blue-50 rounded-lg p-4" style={{ height: '500px' }}>
      {/* Заголовок */}
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-lg font-semibold text-gray-900 bg-white px-3 py-1 rounded shadow">
          Карта районов Уральска
        </h3>
      </div>

      {/* Легенда */}
      <div className="absolute top-4 right-4 z-10 bg-white p-3 rounded shadow">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Эффективность</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>85%+</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>70-84%</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>55-69%</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-500 rounded"></div>
            <span>&lt;55%</span>
          </div>
        </div>
      </div>

      {/* Стилизованная карта районов */}
      <svg viewBox="0 0 800 400" className="w-full h-full">
        {/* Река Урал */}
        <path
          d="M 100 200 Q 200 150 300 180 Q 400 210 500 190 Q 600 170 700 200"
          stroke="#3B82F6"
          strokeWidth="8"
          fill="none"
          opacity="0.6"
        />
        
        {/* Районы города */}
        {districts.map((district, index) => {
          const positions = [
            { x: 200, y: 150 }, // Центральный
            { x: 250, y: 100 }, // Северный
            { x: 200, y: 250 }, // Южный
            { x: 350, y: 150 }, // Восточный
            { x: 150, y: 150 }, // Западный
            { x: 300, y: 280 }, // Промышленный
            { x: 180, y: 120 }, // Прибрежный
          ];
          
          const pos = positions[index] || { x: 200 + index * 80, y: 200 };
          const fillColorClass = getFillColor(district.value);
          
          return (
            <g key={district.id}>
              {/* Район как круг */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r="25"
                className={`${fillColorClass} opacity-80 cursor-pointer hover:opacity-100 transition-all duration-200`}
                stroke="white"
                strokeWidth="3"
                onClick={() => onDistrictClick?.(district)}
              />
              
              {/* Название района */}
              <text
                x={pos.x}
                y={pos.y + 45}
                textAnchor="middle"
                className="text-xs font-semibold fill-gray-700"
              >
                {district.name}
              </text>
              
              {/* Значение */}
              <text
                x={pos.x}
                y={pos.y + 5}
                textAnchor="middle"
                className="text-xs font-bold fill-white"
              >
                {district.value}%
              </text>
            </g>
          );
        })}
        
        {/* Подписи */}
        <text x="450" y="205" className="text-xs fill-blue-600">р. Урал</text>
      </svg>

      {/* Статистика внизу */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-white rounded shadow p-3">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-gray-900">{districts.length}</div>
              <div className="text-xs text-gray-600">Районов</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">
                {Math.round(districts.reduce((acc, d) => acc + d.value, 0) / districts.length)}%
              </div>
              <div className="text-xs text-gray-600">Средняя эффективность</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-600">
                {Math.max(...districts.map(d => d.value))}%
              </div>
              <div className="text-xs text-gray-600">Максимум</div>
            </div>
            <div>
              <div className="text-lg font-bold text-red-600">
                {Math.min(...districts.map(d => d.value))}%
              </div>
              <div className="text-xs text-gray-600">Минимум</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const UralskMap: React.FC<UralskMapProps> = ({ districts, title, onDistrictClick }) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <Badge variant="info" size="sm">
            Demo Mode
          </Badge>
        </div>
        <FallbackMap districts={districts} title={title} onDistrictClick={onDistrictClick} />
        <p className="text-xs text-gray-500 mt-2">
          Интерактивная карта районов Уральска с показателями эффективности
        </p>
      </CardContent>
    </Card>
  );
};
