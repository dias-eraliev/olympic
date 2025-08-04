import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Store, TrendingUp, AlertTriangle, Eye } from 'lucide-react';
import type { Partner } from '../../types/loyalty';

interface YandexPartnersMapProps {
  partners: Partner[];
  onPartnerClick: (partner: Partner) => void;
  mapMode: 'clusters' | 'heatmap' | 'problems';
  onMapModeChange: (mode: 'clusters' | 'heatmap' | 'problems') => void;
}

export const YandexPartnersMap: React.FC<YandexPartnersMapProps> = ({
  partners,
  onPartnerClick,
  mapMode,
  onMapModeChange
}) => {
  const mapRef = React.useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [ymaps, setYmaps] = React.useState<any>(null);
  const [map, setMap] = React.useState<any>(null);
  const [clusterer, setClusterer] = React.useState<any>(null);

  // Координаты центра Уральска
  const uralskCenter = [51.2357, 51.3681];

  React.useEffect(() => {
    const loadYandexMaps = () => {
      if (window.ymaps) {
        setYmaps(window.ymaps);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://api-maps.yandex.ru/2.1/?apikey=ваш-api-ключ&lang=ru_RU';
      script.async = true;
      script.onload = () => {
        window.ymaps.ready(() => {
          setYmaps(window.ymaps);
        });
      };
      document.head.appendChild(script);
    };

    loadYandexMaps();
  }, []);

  React.useEffect(() => {
    if (ymaps && mapRef.current && !map) {
      const mapInstance = new ymaps.Map(mapRef.current, {
        center: uralskCenter,
        zoom: 12,
        controls: ['zoomControl', 'typeSelector', 'fullscreenControl']
      });

      setMap(mapInstance);
      setIsLoaded(true);

      // Создаем кластеризатор
      const clustererInstance = new ymaps.Clusterer({
        preset: 'islands#invertedVioletClusterIcons',
        groupByCoordinates: false,
        clusterDisableClickZoom: false,
        clusterHideIconOnBalloonOpen: false,
        geoObjectHideIconOnBalloonOpen: false
      });

      setClusterer(clustererInstance);
      mapInstance.geoObjects.add(clustererInstance);
    }
  }, [ymaps, map]);

  React.useEffect(() => {
    if (!map || !clusterer || !ymaps) return;

    // Очищаем старые метки
    clusterer.removeAll();

    // Добавляем метки партнеров
    const placemarks = partners.map(partner => {
      const getStatusColor = (status: string) => {
        switch (status) {
          case 'active': return 'islands#greenIcon';
          case 'paused': return 'islands#yellowIcon';
          case 'moderation': return 'islands#blueIcon';
          case 'expired': return 'islands#grayIcon';
          case 'blocked': return 'islands#redIcon';
          default: return 'islands#grayIcon';
        }
      };

      const getHeatmapColor = (redemptions: number) => {
        if (redemptions > 200) return 'islands#redIcon';
        if (redemptions > 100) return 'islands#orangeIcon';
        if (redemptions > 50) return 'islands#yellowIcon';
        return 'islands#greenIcon';
      };

      const getProblemsColor = (partner: Partner) => {
        if (partner.fraudFlags.length > 0 || partner.status === 'blocked') return 'islands#redIcon';
        if (partner.status === 'paused') return 'islands#orangeIcon';
        return 'islands#grayIcon';
      };

      let preset = 'islands#blueIcon';
      switch (mapMode) {
        case 'clusters':
          preset = getStatusColor(partner.status);
          break;
        case 'heatmap':
          preset = getHeatmapColor(partner.metrics.totalRedemptions);
          break;
        case 'problems':
          preset = getProblemsColor(partner);
          break;
      }

      const placemark = new ymaps.Placemark(
        [partner.geo.lat, partner.geo.lng],
        {
          hintContent: partner.name,
          balloonContentHeader: partner.name,
          balloonContentBody: `
            <div style="font-size: 12px;">
              <p><strong>Категория:</strong> ${getCategoryName(partner.category)}</p>
              <p><strong>Адрес:</strong> ${partner.address}</p>
              <p><strong>Статус:</strong> ${getStatusName(partner.status)}</p>
              <p><strong>Участники:</strong> ${partner.metrics.uniqueParticipants}</p>
              <p><strong>Погашения:</strong> ${partner.metrics.totalRedemptions}</p>
              <p><strong>Экономия:</strong> ${formatCurrency(partner.metrics.totalSavings)}</p>
              ${partner.fraudFlags.length > 0 ? 
                `<p style="color: red;"><strong>⚠️ Фрод-флаги:</strong> ${partner.fraudFlags.length}</p>` 
                : ''
              }
            </div>
          `,
          balloonContentFooter: `
            <button onclick="window.openPartnerDetails('${partner.id}')" 
                    style="background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-top: 8px;">
              Подробнее
            </button>
          `
        },
        {
          preset: preset,
          iconColor: '#2563eb'
        }
      );

      placemark.events.add('click', () => {
        onPartnerClick(partner);
      });

      return placemark;
    });

    // Фильтруем метки в зависимости от режима
    let filteredPlacemarks = placemarks;
    if (mapMode === 'problems') {
      filteredPlacemarks = placemarks.filter((_, index) => {
        const partner = partners[index];
        return partner.fraudFlags.length > 0 || 
               partner.status === 'paused' || 
               partner.status === 'blocked';
      });
    }

    clusterer.add(filteredPlacemarks);

    // Устанавливаем границы карты по меткам
    if (filteredPlacemarks.length > 0) {
      map.setBounds(clusterer.getBounds(), {
        checkZoomRange: true,
        zoomMargin: 50
      });
    }

    // Глобальная функция для открытия деталей партнера
    (window as any).openPartnerDetails = (partnerId: string) => {
      const partner = partners.find(p => p.id === partnerId);
      if (partner) {
        onPartnerClick(partner);
      }
    };

  }, [partners, mapMode, map, clusterer, ymaps, onPartnerClick]);

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'sports_goods': return 'Спорттовары';
      case 'food': return 'Питание';
      case 'medical': return 'Медицина';
      case 'services': return 'Услуги';
      default: return category;
    }
  };

  const getStatusName = (status: string) => {
    switch (status) {
      case 'active': return 'Активен';
      case 'paused': return 'На паузе';
      case 'moderation': return 'На модерации';
      case 'expired': return 'Истёк';
      case 'blocked': return 'Заблокирован';
      default: return status;
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}М ₸`;
    } else if (amount >= 1000) {
      return `${(amount / 1000).toFixed(0)}к ₸`;
    }
    return `${amount} ₸`;
  };

  return (
    <Card className="h-[600px]">
      <CardContent className="p-0 h-full relative">
        {/* Map Controls */}
        <div className="absolute top-4 left-4 z-10 space-y-2">
          <div className="bg-white rounded-lg shadow-lg p-2 space-y-1">
            <div className="text-xs font-medium text-gray-700 mb-2">Режим карты</div>
            <Button
              variant={mapMode === 'clusters' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onMapModeChange('clusters')}
              className="w-full justify-start text-xs"
            >
              <Store className="w-3 h-3 mr-2" />
              Кластеры
            </Button>
            <Button
              variant={mapMode === 'heatmap' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onMapModeChange('heatmap')}
              className="w-full justify-start text-xs"
            >
              <TrendingUp className="w-3 h-3 mr-2" />
              Heatmap
            </Button>
            <Button
              variant={mapMode === 'problems' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onMapModeChange('problems')}
              className="w-full justify-start text-xs"
            >
              <AlertTriangle className="w-3 h-3 mr-2" />
              Проблемы
            </Button>
          </div>
        </div>

        {/* Map Legend */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white rounded-lg shadow-lg p-3 space-y-2">
            <div className="text-xs font-medium text-gray-700 mb-2">Легенда</div>
            <div className="space-y-1">
              {mapMode === 'clusters' && (
                <>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Активен</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>На паузе</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Модерация</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Заблокирован</span>
                  </div>
                </>
              )}
              {mapMode === 'heatmap' && (
                <>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Низкая активность</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>Средняя</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Высокая</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Очень высокая</span>
                  </div>
                </>
              )}
              {mapMode === 'problems' && (
                <>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Критичные</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Требуют внимания</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Yandex Map Container */}
        <div 
          ref={mapRef} 
          className="w-full h-full rounded-lg"
          style={{ minHeight: '600px' }}
        />

        {/* Loading State */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-sm">Загрузка карты...</p>
            </div>
          </div>
        )}

        {/* Map Stats Overlay */}
        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
          <div className="text-xs text-gray-600 mb-1">Статистика карты</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className="font-medium text-gray-900">
                {mapMode === 'problems' 
                  ? partners.filter(p => p.fraudFlags.length > 0 || p.status === 'paused' || p.status === 'blocked').length
                  : partners.length
                }
              </div>
              <div className="text-gray-600">
                {mapMode === 'problems' ? 'Проблемных' : 'Всего точек'}
              </div>
            </div>
            <div>
              <div className="font-medium text-gray-900">
                {partners.filter(p => p.status === 'active').length}
              </div>
              <div className="text-gray-600">Активных</div>
            </div>
            <div>
              <div className="font-medium text-gray-900">
                {partners.reduce((sum, p) => sum + p.metrics.totalRedemptions, 0)}
              </div>
              <div className="text-gray-600">Погашений</div>
            </div>
            <div>
              <div className="font-medium text-gray-900">
                {partners.filter(p => p.fraudFlags.length > 0).length}
              </div>
              <div className="text-gray-600">Флагов</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
