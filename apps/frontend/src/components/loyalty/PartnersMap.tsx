import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Store, TrendingUp, AlertTriangle, Eye } from 'lucide-react';
import type { Partner } from '../../types/loyalty';

interface PartnersMapProps {
  partners: Partner[];
  onPartnerClick: (partner: Partner) => void;
  mapMode: 'clusters' | 'heatmap' | 'problems';
  onMapModeChange: (mode: 'clusters' | 'heatmap' | 'problems') => void;
}

export const PartnersMap: React.FC<PartnersMapProps> = ({
  partners,
  onPartnerClick,
  mapMode,
  onMapModeChange
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'moderation': return 'bg-blue-500';
      case 'expired': return 'bg-gray-500';
      case 'blocked': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sports_goods': return '🏃';
      case 'food': return '🥗';
      case 'medical': return '🏥';
      case 'services': return '💪';
      default: return '🏪';
    }
  };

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

  // Группировка партнеров по районам для кластеров
  const partnersByDistrict = partners.reduce((acc, partner) => {
    if (!acc[partner.district]) {
      acc[partner.district] = [];
    }
    acc[partner.district].push(partner);
    return acc;
  }, {} as Record<string, Partner[]>);

  return (
    <Card className="h-[600px]">
      <CardContent className="p-0 h-full">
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
                <span>Проблемы</span>
              </div>
            </div>
          </div>
        </div>

        {/* Simulated Map Container */}
        <div className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ccc" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Map Mode: Clusters */}
          {mapMode === 'clusters' && (
            <div className="absolute inset-0 p-8">
              {Object.entries(partnersByDistrict).map(([district, districtPartners], index) => (
                <motion.div
                  key={district}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="absolute"
                  style={{
                    left: `${20 + (index % 3) * 30}%`,
                    top: `${20 + Math.floor(index / 3) * 25}%`
                  }}
                >
                  {/* District Cluster */}
                  <div className="relative">
                    <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-blue-200">
                      <div className="text-center mb-3">
                        <h4 className="font-semibold text-gray-900">{district}</h4>
                        <Badge variant="info" size="sm">
                          {districtPartners.length} партнеров
                        </Badge>
                      </div>
                      
                      {/* Partners in District */}
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {districtPartners.map((partner) => (
                          <div
                            key={partner.id}
                            className="flex items-center justify-between p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                            onClick={() => onPartnerClick(partner)}
                          >
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(partner.status)}`}></div>
                              <span className="text-xs font-medium">{getCategoryIcon(partner.category)}</span>
                              <div>
                                <div className="text-xs font-medium text-gray-900">{partner.name}</div>
                                <div className="text-xs text-gray-500">{getCategoryName(partner.category)}</div>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" className="p-1">
                              <Eye className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Map Mode: Heatmap */}
          {mapMode === 'heatmap' && (
            <div className="absolute inset-0 p-8">
              {partners.map((partner, index) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="absolute cursor-pointer"
                  style={{
                    left: `${15 + (index % 5) * 20}%`,
                    top: `${15 + Math.floor(index / 5) * 20}%`
                  }}
                  onClick={() => onPartnerClick(partner)}
                >
                  <div 
                    className={`relative w-8 h-8 rounded-full border-2 border-white shadow-lg ${
                      partner.metrics.totalRedemptions > 200 ? 'bg-red-500' :
                      partner.metrics.totalRedemptions > 100 ? 'bg-orange-500' :
                      partner.metrics.totalRedemptions > 50 ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    title={`${partner.name}: ${partner.metrics.totalRedemptions} погашений`}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                      {partner.name}: {partner.metrics.totalRedemptions} погашений
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {/* Heatmap Legend */}
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
                <div className="text-xs font-medium text-gray-700 mb-2">Активность</div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-xs">Низкая</span>
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span className="text-xs">Средняя</span>
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span className="text-xs">Высокая</span>
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-xs">Очень высокая</span>
                </div>
              </div>
            </div>
          )}

          {/* Map Mode: Problems */}
          {mapMode === 'problems' && (
            <div className="absolute inset-0 p-8">
              {partners
                .filter(partner => partner.fraudFlags.length > 0 || partner.status === 'paused' || partner.status === 'blocked')
                .map((partner, index) => (
                  <motion.div
                    key={partner.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="absolute cursor-pointer"
                    style={{
                      left: `${20 + (index % 4) * 25}%`,
                      top: `${20 + Math.floor(index / 4) * 30}%`
                    }}
                    onClick={() => onPartnerClick(partner)}
                  >
                    <div className="bg-white rounded-xl shadow-lg p-4 border-l-4 border-red-500 min-w-[200px]">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{partner.name}</h4>
                          <p className="text-sm text-gray-600">{partner.district}</p>
                        </div>
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                      </div>
                      
                      <div className="space-y-2">
                        {partner.status === 'paused' && (
                          <Badge variant="warning" size="sm">На паузе</Badge>
                        )}
                        {partner.status === 'blocked' && (
                          <Badge variant="danger" size="sm">Заблокирован</Badge>
                        )}
                        {partner.fraudFlags.map((flag) => (
                          <Badge key={flag.id} variant="danger" size="sm">
                            Фрод-флаг: {flag.type}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Fraud Score: {(partner.metrics.fraudScore * 100).toFixed(1)}%</span>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-3 h-3 mr-1" />
                            Подробнее
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              
              {partners.filter(partner => partner.fraudFlags.length > 0 || partner.status === 'paused' || partner.status === 'blocked').length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-green-500" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Все партнеры в порядке</h3>
                    <p className="text-gray-600">Проблемных точек не обнаружено</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Map Stats Overlay */}
          <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Статистика карты</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <div className="font-medium text-gray-900">{partners.length}</div>
                <div className="text-gray-600">Всего точек</div>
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
                <div className="text-gray-600">Проблем</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
