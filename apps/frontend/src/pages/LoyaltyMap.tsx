import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { YandexPartnersMap } from '../components/loyalty/YandexPartnersMap';
import { PartnerDetailsModal } from '../components/modals/PartnerDetailsModal';
import {
  Store,
  Tag,
  Users,
  CreditCard,
  DollarSign,
  AlertTriangle,
  Plus,
  Download,
  Settings,
  Filter,
  Search,
  Calendar,
  MapPin,
  Eye,
  Edit,
  Pause,
  Play,
  Ban
} from 'lucide-react';
import { partnersData, loyaltyKPIs } from '../data/loyaltyData';
import type { Partner, PartnerFilter, LoyaltyKPI } from '../types/loyalty';

export const LoyaltyMap: React.FC = () => {
  const [mapMode, setMapMode] = React.useState<'clusters' | 'heatmap' | 'problems'>('clusters');
  const [selectedPartner, setSelectedPartner] = React.useState<Partner | null>(null);
  const [filters, setFilters] = React.useState<PartnerFilter>({
    period: '1m',
    district: 'all',
    category: 'all',
    discountLevel: 'all',
    status: 'all',
    verificationType: 'all',
    search: ''
  });

  const getIconComponent = (iconName: string): React.ComponentType<React.ComponentProps<'svg'>> => {
    const iconMap: Record<string, React.ComponentType<React.ComponentProps<'svg'>>> = {
      Store,
      Tag,
      Users,
      CreditCard,
      DollarSign,
      AlertTriangle
    };
    return iconMap[iconName] || Store;
  };

  const formatKPIValue = (kpi: LoyaltyKPI) => {
    switch (kpi.format) {
      case 'currency':
        if (kpi.value >= 1000000) {
          return `${(kpi.value / 1000000).toFixed(1)}М ₸`;
        } else if (kpi.value >= 1000) {
          return `${(kpi.value / 1000).toFixed(0)}к ₸`;
        }
        return `${kpi.value} ₸`;
      case 'percentage':
        return `${kpi.value.toFixed(1)}%`;
      default:
        if (kpi.value >= 1000000) {
          return `${(kpi.value / 1000000).toFixed(1)}М`;
        } else if (kpi.value >= 1000) {
          return `${(kpi.value / 1000).toFixed(0)}к`;
        }
        return `${kpi.value}`;
    }
  };


  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm">Активен</Badge>;
      case 'paused':
        return <Badge variant="warning" size="sm">На паузе</Badge>;
      case 'moderation':
        return <Badge variant="info" size="sm">Модерация</Badge>;
      case 'expired':
        return <Badge variant="default" size="sm">Истёк</Badge>;
      case 'blocked':
        return <Badge variant="danger" size="sm">Заблокирован</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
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

  const getDiscountRange = (partner: Partner) => {
    const discounts = partner.discountScheme.map(d => d.percent);
    return `${Math.min(...discounts)}-${Math.max(...discounts)}%`;
  };

  // Фильтрация партнеров
  const filteredPartners = partnersData.filter(partner => {
    if (filters.district !== 'all' && partner.district !== filters.district) return false;
    if (filters.category !== 'all' && partner.category !== filters.category) return false;
    if (filters.status !== 'all' && partner.status !== filters.status) return false;
    if (filters.search && !partner.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const handlePartnerClick = (partner: Partner) => {
    setSelectedPartner(partner);
  };

  const activeFiltersCount = Object.values(filters).filter(v => v !== 'all' && v !== '').length;

  return (
    <div className="space-y-6 pb-20">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Карта лояльности</h1>
          <p className="text-gray-600 mt-1">Управление партнерской программой и скидками</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Настройки
          </Button>
          
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Экспорт отчета
          </Button>
          
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Добавить партнера
          </Button>
        </div>
      </motion.div>

      {/* Filters Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <select
                  value={filters.period}
                  onChange={(e) => setFilters({...filters, period: e.target.value})}
                  className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1m">Месяц</option>
                  <option value="3m">3 месяца</option>
                  <option value="6m">6 месяцев</option>
                  <option value="1y">Год</option>
                </select>
              </div>

              <select
                value={filters.district}
                onChange={(e) => setFilters({...filters, district: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все районы</option>
                <option value="Центральный">Центральный</option>
                <option value="Северный">Северный</option>
                <option value="Южный">Южный</option>
                <option value="Восточный">Восточный</option>
                <option value="Западный">Западный</option>
              </select>

              <select
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все категории</option>
                <option value="sports_goods">Спорттовары</option>
                <option value="food">Питание</option>
                <option value="medical">Медицина</option>
                <option value="services">Услуги</option>
              </select>

              <select
                value={filters.discountLevel}
                onChange={(e) => setFilters({...filters, discountLevel: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все скидки</option>
                <option value="low">До 10%</option>
                <option value="medium">10-20%</option>
                <option value="high">Свыше 20%</option>
              </select>

              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все статусы</option>
                <option value="active">Активен</option>
                <option value="paused">На паузе</option>
                <option value="moderation">Модерация</option>
                <option value="blocked">Заблокирован</option>
              </select>

              <select
                value={filters.verificationType}
                onChange={(e) => setFilters({...filters, verificationType: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все типы</option>
                <option value="qr">QR-код</option>
                <option value="promo_code">Промокод</option>
                <option value="virtual_card">Виртуальная карта</option>
              </select>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Активные фильтры:</span>
                <Badge variant="info" size="sm">
                  {activeFiltersCount} применено
                </Badge>
              </div>

              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Поиск партнера..."
                    value={filters.search}
                    onChange={(e) => setFilters({...filters, search: e.target.value})}
                    className="pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <Button variant="secondary" size="sm">
                  Сбросить фильтры
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
      >
        {loyaltyKPIs.map((kpi, index) => {
          const Icon = getIconComponent(kpi.icon);
          const progress = kpi.target ? (kpi.value / kpi.target) * 100 : 100;
          
          return (
            <motion.div
              key={kpi.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="w-full"
            >
              <Card hover className="h-44 w-full">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      kpi.color === 'blue' ? 'bg-blue-100' :
                      kpi.color === 'green' ? 'bg-green-100' :
                      kpi.color === 'purple' ? 'bg-purple-100' :
                      kpi.color === 'yellow' ? 'bg-yellow-100' :
                      kpi.color === 'red' ? 'bg-red-100' : 'bg-blue-100'
                    }`}>
                      <Icon className={`w-4 h-4 ${
                        kpi.color === 'blue' ? 'text-blue-600' :
                        kpi.color === 'green' ? 'text-green-600' :
                        kpi.color === 'purple' ? 'text-purple-600' :
                        kpi.color === 'yellow' ? 'text-yellow-600' :
                        kpi.color === 'red' ? 'text-red-600' : 'text-blue-600'
                      }`} />
                    </div>
                    {kpi.trend === 'up' && (
                      <Badge variant="success" size="sm">+{kpi.change}</Badge>
                    )}
                    {kpi.trend === 'down' && (
                      <Badge variant="danger" size="sm">{kpi.change}</Badge>
                    )}
                  </div>

                  <div className="flex flex-col h-full">
                    <h3 className="text-xs font-medium text-gray-600 mb-1 leading-tight">{kpi.title}</h3>
                    <div className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                      {formatKPIValue(kpi)}
                    </div>
                    
                    {kpi.target && (
                      <div className="mb-2 flex-grow">
                        <ProgressBar 
                          value={Math.min(progress, 100)} 
                          max={100} 
                          color={kpi.color as "blue" | "green" | "purple" | "yellow" | "red"} 
                          size="sm" 
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span className="truncate">Цель: {formatKPIValue({...kpi, value: kpi.target})}</span>
                          <span className="flex-shrink-0 ml-1">{Math.round(progress)}%</span>
                        </div>
                      </div>
                    )}
                    
                    <p className="text-xs text-gray-500 mt-auto">{kpi.period}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="lg:col-span-2"
        >
          <YandexPartnersMap
            partners={filteredPartners}
            onPartnerClick={handlePartnerClick}
            mapMode={mapMode}
            onMapModeChange={setMapMode}
          />
        </motion.div>

        {/* Partners List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card className="h-[600px]">
            <CardContent className="p-0 h-full flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Список партнеров</h3>
                  <Badge variant="info" size="sm">
                    {filteredPartners.length} из {partnersData.length}
                  </Badge>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {filteredPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className={`p-3 border border-gray-200 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                      selectedPartner?.id === partner.id ? 'bg-blue-50 border-blue-200' : ''
                    }`}
                    onClick={() => handlePartnerClick(partner)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{partner.name}</h4>
                        <p className="text-sm text-gray-600">{getCategoryName(partner.category)}</p>
                        <p className="text-xs text-gray-500 flex items-center mt-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          {partner.district}
                        </p>
                      </div>
                      {getStatusBadge(partner.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-2">
                      <div>
                        <span className="font-medium">Скидки:</span> {getDiscountRange(partner)}
                      </div>
                      <div>
                        <span className="font-medium">Участники:</span> {partner.metrics.uniqueParticipants}
                      </div>
                      <div>
                        <span className="font-medium">Погашения:</span> {partner.metrics.totalRedemptions}
                      </div>
                      <div>
                        <span className="font-medium">Экономия:</span> {
                          partner.metrics.totalSavings >= 1000000 
                            ? `${(partner.metrics.totalSavings / 1000000).toFixed(1)}М ₸`
                            : partner.metrics.totalSavings >= 1000
                            ? `${(partner.metrics.totalSavings / 1000).toFixed(0)}к ₸`
                            : `${partner.metrics.totalSavings} ₸`
                        }
                      </div>
                    </div>
                    
                    {partner.activeCampaigns.length > 0 && (
                      <div className="mb-2">
                        <Badge variant="success" size="sm">
                          {partner.activeCampaigns.length} активных акций
                        </Badge>
                      </div>
                    )}
                    
                    {partner.fraudFlags.length > 0 && (
                      <div className="mb-2">
                        <Badge variant="danger" size="sm">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {partner.fraudFlags.length} флагов
                        </Badge>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-2 pt-2 border-t border-gray-100">
                      <Button variant="ghost" size="sm" className="flex-1">
                        <Eye className="w-3 h-3 mr-1" />
                        Детали
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-3 h-3" />
                      </Button>
                      {partner.status === 'active' && (
                        <Button variant="ghost" size="sm">
                          <Pause className="w-3 h-3" />
                        </Button>
                      )}
                      {partner.status === 'paused' && (
                        <Button variant="ghost" size="sm">
                          <Play className="w-3 h-3" />
                        </Button>
                      )}
                      {partner.status === 'blocked' && (
                        <Button variant="ghost" size="sm">
                          <Ban className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Partner Details Modal */}
      <PartnerDetailsModal
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        partner={selectedPartner}
      />
    </div>
  );
};
