import React from 'react';
import { motion } from 'framer-motion';

interface MapRegion {
  id: string;
  name: string;
  value: number;
  coordinates: { x: number; y: number; width: number; height: number };
  color?: string;
}

interface InteractiveMapProps {
  regions: MapRegion[];
  title: string;
  valueLabel?: string;
  onRegionClick?: (region: MapRegion) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  regions,
  title,
  valueLabel = 'Значение',
  onRegionClick
}) => {
  const [hoveredRegion, setHoveredRegion] = React.useState<string | null>(null);
  
  const maxValue = Math.max(...regions.map(r => r.value));
  const minValue = Math.min(...regions.map(r => r.value));
  
  const getIntensity = (value: number) => {
    if (maxValue === minValue) return 1;
    return (value - minValue) / (maxValue - minValue);
  };

  const getColor = (region: MapRegion) => {
    if (region.color) return region.color;
    
    const intensity = getIntensity(region.value);
    if (intensity >= 0.8) return '#EF4444'; // red-500
    if (intensity >= 0.6) return '#F97316'; // orange-500
    if (intensity >= 0.4) return '#EAB308'; // yellow-500
    if (intensity >= 0.2) return '#22C55E'; // green-500
    return '#3B82F6'; // blue-500
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      
      {/* Map Container */}
      <div className="relative bg-gray-50 rounded-lg p-4 overflow-hidden" style={{ height: '400px' }}>
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {regions.map((region) => (
            <motion.rect
              key={region.id}
              x={region.coordinates.x}
              y={region.coordinates.y}
              width={region.coordinates.width}
              height={region.coordinates.height}
              fill={getColor(region)}
              stroke="#fff"
              strokeWidth="2"
              rx="4"
              initial={{ opacity: 0.7 }}
              whileHover={{ 
                opacity: 1,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredRegion(region.id)}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => onRegionClick?.(region)}
            />
          ))}
          
          {/* Region Labels */}
          {regions.map((region) => (
            <text
              key={`label-${region.id}`}
              x={region.coordinates.x + region.coordinates.width / 2}
              y={region.coordinates.y + region.coordinates.height / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
              className="pointer-events-none select-none"
            >
              {region.name}
            </text>
          ))}
          
          {/* Value Labels */}
          {regions.map((region) => (
            <text
              key={`value-${region.id}`}
              x={region.coordinates.x + region.coordinates.width / 2}
              y={region.coordinates.y + region.coordinates.height / 2 + 16}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="10"
              className="pointer-events-none select-none"
            >
              {region.value}
            </text>
          ))}
        </svg>
        
        {/* Tooltip */}
        {hoveredRegion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border z-10"
          >
            {(() => {
              const region = regions.find(r => r.id === hoveredRegion);
              if (!region) return null;
              
              return (
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">{region.name}</div>
                  <div className="text-gray-600">{valueLabel}: {region.value}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {((getIntensity(region.value) * 100)).toFixed(0)}% от максимума
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </div>
      
      {/* Legend */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
          <span>Низкий ({minValue})</span>
          <span>Высокий ({maxValue})</span>
        </div>
        <div className="h-3 bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 via-orange-500 to-red-500 rounded-full"></div>
      </div>
      
      {/* Region Stats */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {regions.slice(0, 4).map((region) => (
          <div key={region.id} className="text-center p-2 bg-gray-50 rounded-lg">
            <div className="text-lg font-semibold" style={{ color: getColor(region) }}>
              {region.value}
            </div>
            <div className="text-xs text-gray-600">{region.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
