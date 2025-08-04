import React, { useEffect, useRef } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { DistrictData } from '../../data/uralskData';

interface YandexUralskMapProps {
  districts: DistrictData[];
  title: string;
  onDistrictClick?: (district: DistrictData) => void;
}

declare global {
  interface Window {
    ymaps: any;
  }
}

export const YandexUralskMap: React.FC<YandexUralskMapProps> = ({ 
  districts, 
  title, 
  onDistrictClick 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Загрузка Яндекс.Карт через CDN
  useEffect(() => {
    if (window.ymaps) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://api-maps.yandex.ru/2.1/?apikey=YOUR_API_KEY&lang=ru_RU';
    script.onload = () => {
      window.ymaps.ready(() => {
        setIsLoaded(true);
      });
    };
    script.onerror = () => {
      setError('Не удалось загрузить Яндекс.Карты');
    };
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  // Инициализация карты
  useEffect(() => {
    if (!isLoaded || !mapRef.current || mapInstanceRef.current) return;

    try {
      // Создание карты с центром в Уральске
      const map = new window.ymaps.Map(mapRef.current, {
        center: [51.2357, 51.3661], // Координаты Уральска
        zoom: 11,
        controls: ['zoomControl', 'searchControl', 'typeSelector', 'fullscreenControl']
      });

      mapInstanceRef.current = map;

      // Добавление меток для районов
      districts.forEach((district) => {
        if (!district.coordinates) return;

        const { lat, lng } = district.coordinates;
        
        // Цвет метки в зависимости от эффективности
        const getColor = (value: number) => {
          if (value >= 85) return '#10B981'; // green
          if (value >= 70) return '#F59E0B'; // yellow
          if (value >= 55) return '#EF4444'; // red
          return '#6B7280'; // gray
        };

        // Создание кастомной метки
        const placemark = new window.ymaps.Placemark(
          [lat, lng],
          {
            balloonContentHeader: district.name,
            balloonContentBody: `
              <div style="padding: 10px;">
                <h4 style="margin: 0 0 8px 0; color: #1f2937;">Эффективность: ${district.value}%</h4>
                <div style="width: 100%; height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
                  <div style="width: ${district.value}%; height: 100%; background: ${getColor(district.value)};"></div>
                </div>
                <p style="margin: 8px 0 0 0; font-size: 12px; color: #6b7280;">
                  Кликните для подробной информации
                </p>
              </div>
            `,
            balloonContentFooter: `Район: ${district.name}`
          },
          {
            preset: 'islands#icon',
            iconColor: getColor(district.value),
            iconImageSize: [30, 42],
            iconImageOffset: [-15, -42]
          }
        );

        // Добавление события клика
        placemark.events.add('click', () => {
          onDistrictClick?.(district);
        });

        map.geoObjects.add(placemark);
      });

      // Автоматическое позиционирование карты для показа всех меток
      if (districts.length > 0) {
        const coords = districts
          .filter(d => d.coordinates)
          .map(d => [d.coordinates!.lat, d.coordinates!.lng]);
        
        if (coords.length > 1) {
          map.setBounds(map.geoObjects.getBounds(), {
            checkZoomRange: true,
            zoomMargin: 20
          });
        }
      }

    } catch (err) {
      console.error('Ошибка создания карты:', err);
      setError('Ошибка инициализации карты');
    }
  }, [isLoaded, districts, onDistrictClick]);

  // Компонент загрузки
  if (!isLoaded && !error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <Badge variant="warning" size="sm">
              Загрузка...
            </Badge>
          </div>
          <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Загрузка Яндекс.Карт...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Компонент ошибки
  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <Badge variant="danger" size="sm">
              Ошибка
            </Badge>
          </div>
          <div className="flex items-center justify-center h-96 bg-red-50 rounded-lg border border-red-200">
            <div className="text-center">
              <div className="text-red-600 mb-2">⚠️</div>
              <h3 className="text-lg font-semibold text-red-900 mb-2">Ошибка загрузки карты</h3>
              <p className="text-red-700 text-sm">{error}</p>
              <p className="text-red-600 text-xs mt-2">
                Проверьте подключение к интернету или API ключ
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <div className="flex items-center space-x-2">
            <Badge variant="success" size="sm">
              Яндекс.Карты
            </Badge>
            <Badge variant="info" size="sm">
              Live
            </Badge>
          </div>
        </div>

        {/* Легенда */}
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Эффективность районов</h4>
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>85%+</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>70-84%</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>55-69%</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span>&lt;55%</span>
            </div>
          </div>
        </div>

        {/* Контейнер карты */}
        <div 
          ref={mapRef} 
          className="w-full h-96 rounded-lg border border-gray-200 overflow-hidden"
          style={{ minHeight: '400px' }}
        />

        <p className="text-xs text-gray-500 mt-2">
          Интерактивная карта Уральска на базе Яндекс.Карт. Кликните по меткам для подробной информации.
        </p>
      </CardContent>
    </Card>
  );
};
