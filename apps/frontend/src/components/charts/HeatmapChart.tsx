import React from 'react';

interface HeatmapData {
  x: string;
  y: string;
  value: number;
  label?: string;
}

interface HeatmapChartProps {
  data: HeatmapData[];
  title: string;
  valueLabel?: string;
}

export const HeatmapChart: React.FC<HeatmapChartProps> = ({ 
  data, 
  title, 
  valueLabel = 'Значение'
}) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  
  const getIntensity = (value: number) => {
    const normalized = (value - minValue) / (maxValue - minValue);
    return normalized;
  };

  const getColor = (intensity: number) => {
    if (intensity >= 0.8) return 'bg-red-500';
    if (intensity >= 0.6) return 'bg-orange-500';
    if (intensity >= 0.4) return 'bg-yellow-500';
    if (intensity >= 0.2) return 'bg-green-500';
    return 'bg-blue-500';
  };

  const uniqueX = [...new Set(data.map(d => d.x))];
  const uniqueY = [...new Set(data.map(d => d.y))];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <div className="grid gap-1" style={{ 
          gridTemplateColumns: `auto repeat(${uniqueX.length}, 1fr)`,
          minWidth: '600px'
        }}>
          {/* Header */}
          <div></div>
          {uniqueX.map(x => (
            <div key={x} className="text-xs font-medium text-gray-600 p-2 text-center">
              {x}
            </div>
          ))}
          
          {/* Rows */}
          {uniqueY.map(y => (
            <React.Fragment key={y}>
              <div className="text-xs font-medium text-gray-600 p-2 flex items-center">
                {y}
              </div>
              {uniqueX.map(x => {
                const point = data.find(d => d.x === x && d.y === y);
                const value = point?.value || 0;
                const intensity = getIntensity(value);
                
                return (
                  <div
                    key={`${x}-${y}`}
                    className={`aspect-square rounded-sm flex items-center justify-center text-white text-xs font-medium cursor-pointer transition-all duration-200 hover:scale-110 ${getColor(intensity)}`}
                    style={{ opacity: 0.2 + intensity * 0.8 }}
                    title={`${x} - ${y}: ${value} ${valueLabel}`}
                  >
                    {value}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-center mt-4 space-x-4">
        <span className="text-xs text-gray-600">Низкий</span>
        <div className="flex space-x-1">
          <div className="w-4 h-4 bg-blue-500 opacity-60 rounded-sm"></div>
          <div className="w-4 h-4 bg-green-500 opacity-70 rounded-sm"></div>
          <div className="w-4 h-4 bg-yellow-500 opacity-80 rounded-sm"></div>
          <div className="w-4 h-4 bg-orange-500 opacity-90 rounded-sm"></div>
          <div className="w-4 h-4 bg-red-500 rounded-sm"></div>
        </div>
        <span className="text-xs text-gray-600">Высокий</span>
      </div>
    </div>
  );
};
