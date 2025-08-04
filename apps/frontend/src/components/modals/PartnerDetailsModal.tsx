import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  X,
  MapPin,
  Phone,
  Store,
  Users,
  CreditCard,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Calendar,
  FileText,
  Edit,
  Pause,
  Play,
  Tag,
  Settings
} from 'lucide-react';
import type { Partner } from '../../types/loyalty';

interface PartnerDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  partner: Partner | null;
}

export const PartnerDetailsModal: React.FC<PartnerDetailsModalProps> = ({
  isOpen,
  onClose,
  partner
}) => {
  const [activeTab, setActiveTab] = React.useState('overview');

  if (!partner) return null;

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

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}М`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}к`;
    }
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    return `${formatNumber(amount)} ₸`;
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const tabs = [
    { id: 'overview', label: 'Обзор', icon: Store },
    { id: 'discounts', label: 'Скидки', icon: Tag },
    { id: 'campaigns', label: 'Акции', icon: Calendar },
    { id: 'transactions', label: 'Транзакции', icon: CreditCard },
    { id: 'security', label: 'Безопасность', icon: AlertTriangle },
    { id: 'documents', label: 'Документы', icon: FileText }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden mx-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">{partner.name}</h2>
                <div className="flex items-center space-x-3 mt-2">
                  <Badge variant="info" size="sm">{getCategoryName(partner.category)}</Badge>
                  {getStatusBadge(partner.status)}
                  {partner.fraudFlags.length > 0 && (
                    <Badge variant="danger" size="sm">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      {partner.fraudFlags.length} флагов
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="secondary" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Редактировать
                </Button>
                {partner.status === 'active' && (
                  <Button variant="secondary" size="sm">
                    <Pause className="w-4 h-4 mr-2" />
                    Приостановить
                  </Button>
                )}
                {partner.status === 'paused' && (
                  <Button variant="primary" size="sm">
                    <Play className="w-4 h-4 mr-2" />
                    Возобновить
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex space-x-0 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600 bg-blue-50'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-3">Основная информация</h3>
                        <div className="space-y-3">
                          <div className="flex items-center text-sm">
                            <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-gray-600">Адрес:</span>
                            <span className="ml-2 text-gray-900">{partner.address}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Store className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-gray-600">Район:</span>
                            <span className="ml-2 text-gray-900">{partner.district}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Phone className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-gray-600">Контакт:</span>
                            <span className="ml-2 text-gray-900">{partner.contact}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-3">Координаты</h3>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <span className="text-gray-600">Широта:</span>
                            <span className="ml-2 text-gray-900">{partner.geo.lat.toFixed(4)}</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-gray-600">Долгота:</span>
                            <span className="ml-2 text-gray-900">{partner.geo.lng.toFixed(4)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* KPI Metrics */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Ключевые показатели</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-4 text-center">
                          <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-gray-900">
                            {formatNumber(partner.metrics.uniqueParticipants)}
                          </div>
                          <div className="text-sm text-gray-600">Участники</div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4 text-center">
                          <CreditCard className="w-8 h-8 text-green-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-gray-900">
                            {formatNumber(partner.metrics.totalRedemptions)}
                          </div>
                          <div className="text-sm text-gray-600">Погашения</div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4 text-center">
                          <DollarSign className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-gray-900">
                            {formatCurrency(partner.metrics.totalSavings)}
                          </div>
                          <div className="text-sm text-gray-600">Экономия</div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4 text-center">
                          <TrendingUp className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-gray-900">
                            {formatPercent(partner.metrics.averageDiscount)}
                          </div>
                          <div className="text-sm text-gray-600">Ср. скидка</div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Growth Chart Placeholder */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Динамика активности</h3>
                      <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                        <div className="text-center text-gray-500">
                          <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                          <p className="text-sm">График динамики</p>
                          <p className="text-xs">Рост: {formatPercent(partner.metrics.monthlyGrowth)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Discounts Tab */}
              {activeTab === 'discounts' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Схема скидок</h3>
                    <Button variant="secondary" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Настроить
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {partner.discountScheme.map((discount) => (
                      <Card key={discount.tier}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                              discount.tier === 'bronze' ? 'bg-orange-100 text-orange-700' :
                              discount.tier === 'silver' ? 'bg-gray-100 text-gray-700' :
                              discount.tier === 'gold' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {discount.tier.toUpperCase()}
                            </div>
                            <div className="text-xl font-bold text-gray-900">
                              {discount.percent}%
                            </div>
                          </div>
                          {discount.conditions && (
                            <div className="text-xs text-gray-600">
                              {discount.conditions.join(', ')}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Other tabs placeholder */}
              {activeTab !== 'overview' && activeTab !== 'discounts' && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    {activeTab === 'campaigns' && <Calendar className="w-16 h-16 mx-auto" />}
                    {activeTab === 'transactions' && <CreditCard className="w-16 h-16 mx-auto" />}
                    {activeTab === 'security' && <AlertTriangle className="w-16 h-16 mx-auto" />}
                    {activeTab === 'documents' && <FileText className="w-16 h-16 mx-auto" />}
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {tabs.find(t => t.id === activeTab)?.label}
                  </h3>
                  <p className="text-gray-600">Контент будет добавлен в следующих версиях</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
