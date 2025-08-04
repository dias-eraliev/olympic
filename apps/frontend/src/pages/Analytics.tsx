import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DonutChart } from '../components/charts/DonutChart';
import { BarChart } from '../components/charts/BarChart';
import { LineChart } from '../components/charts/LineChart';
import { HeatmapChart } from '../components/charts/HeatmapChart';
import { UralskMap } from '../components/maps/UralskMap';
import { YandexUralskMap } from '../components/maps/YandexUralskMap';
import { uralskDistricts } from '../data/uralskData';
import { AIAgent } from '../components/ai/AIAgent';
import { ProgressBar } from '../components/ui/ProgressBar';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Users,
  MapPin,
  Calendar,
  Target,
  Activity,
  Brain,
  Filter,
  Download,
  RefreshCw,
  Play,
  Pause,
  Settings,
  Clock,
  Award,
  Flag
} from 'lucide-react';

// Моковые данные для различных графиков
const kpiData = [
  { 
    id: 'coverage', 
    title: 'Охват населения', 
    value: 68.5, 
    target: 75, 
    trend: 'up', 
    change: 2.3,
    icon: Users,
    color: 'blue'
  },
  { 
    id: 'talent_efficiency', 
    title: 'Эффективность выявления', 
    value: 84.2, 
    target: 80, 
    trend: 'up', 
    change: 5.7,
    icon: Target,
    color: 'green'
  },
  { 
    id: 'cost_per_talent', 
    title: 'Стоимость на талант', 
    value: 245000, 
    target: 300000, 
    trend: 'down', 
    change: -8.2,
    icon: Activity,
    color: 'purple'
  },
  { 
    id: 'retention_rate', 
    title: 'Удержание талантов', 
    value: 91.8, 
    target: 90, 
    trend: 'up', 
    change: 1.2,
    icon: Award,
    color: 'orange'
  }
];

// Данные для heatmap
const performanceHeatmap = [
  { x: 'Янв', y: 'Легкая атлетика', value: 85 },
  { x: 'Янв', y: 'Плавание', value: 72 },
  { x: 'Янв', y: 'Гимнастика', value: 91 },
  { x: 'Янв', y: 'Борьба', value: 68 },
  { x: 'Янв', y: 'Бокс', value: 76 },
  { x: 'Фев', y: 'Легкая атлетика', value: 88 },
  { x: 'Фев', y: 'Плавание', value: 74 },
  { x: 'Фев', y: 'Гимнастика', value: 89 },
  { x: 'Фев', y: 'Борьба', value: 71 },
  { x: 'Фев', y: 'Бокс', value: 79 },
  { x: 'Мар', y: 'Легкая атлетика', value: 92 },
  { x: 'Мар', y: 'Плавание', value: 78 },
  { x: 'Мар', y: 'Гимнастика', value: 94 },
  { x: 'Мар', y: 'Борьба', value: 75 },
  { x: 'Мар', y: 'Бокс', value: 82 },
  { x: 'Апр', y: 'Легкая атлетика', value: 90 },
  { x: 'Апр', y: 'Плавание', value: 81 },
  { x: 'Апр', y: 'Гимнастика', value: 96 },
  { x: 'Апр', y: 'Борьба', value: 73 },
  { x: 'Апр', y: 'Бокс', value: 84 },
  { x: 'Май', y: 'Легкая атлетика', value: 93 },
  { x: 'Май', y: 'Плавание', value: 83 },
  { x: 'Май', y: 'Гимнастика', value: 98 },
  { x: 'Май', y: 'Борьба', value: 77 },
  { x: 'Май', y: 'Бокс', value: 87 },
  { x: 'Июн', y: 'Легкая атлетика', value: 95 },
  { x: 'Июн', y: 'Плавание', value: 85 },
  { x: 'Июн', y: 'Гимнастика', value: 99 },
  { x: 'Июн', y: 'Борьба', value: 80 },
  { x: 'Июн', y: 'Бокс', value: 89 }
];

// Временные ряды для трендов
const trendsData = [
  { name: 'Янв', value: 156, athletes: 2340, talents: 156, efficiency: 6.7 },
  { name: 'Фев', value: 168, athletes: 2450, talents: 168, efficiency: 6.9 },
  { name: 'Мар', value: 184, athletes: 2580, talents: 184, efficiency: 7.1 },
  { name: 'Апр', value: 201, athletes: 2720, talents: 201, efficiency: 7.4 },
  { name: 'Май', value: 218, athletes: 2890, talents: 218, efficiency: 7.5 },
  { name: 'Июн', value: 234, athletes: 3020, talents: 234, efficiency: 7.7 }
];

// Данные по возрастным группам
const ageGroupData = [
  { name: 'До 12 лет', value: 1250, color: '#3B82F6' },
  { name: '12-14 лет', value: 980, color: '#10B981' },
  { name: '15-17 лет', value: 760, color: '#F59E0B' },
  { name: '18+ лет', value: 530, color: '#EF4444' }
];

// Данные по гендеру
const genderData = [
  { name: 'Мужчины', value: 1850 },
  { name: 'Женщины', value: 1670 }
];

// Функционал для получения иконки тренда
const getTrendIcon = (trend: string) => {
  return trend === 'up' ? TrendingUp : TrendingDown;
};

// Компонент KPI карточки
interface KPICardProps {
  kpi: typeof kpiData[0];
  index: number;
}

const KPICard: React.FC<KPICardProps> = ({ kpi, index }) => {
  const Icon = kpi.icon;
  const TrendIcon = getTrendIcon(kpi.trend);
  const progress = (kpi.value / kpi.target) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card hover className="relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg bg-${kpi.color}-100 flex items-center justify-center`}>
              <Icon className={`w-6 h-6 text-${kpi.color}-600`} />
            </div>
            <div className="flex items-center space-x-1">
              <TrendIcon 
                className={`w-4 h-4 ${kpi.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} 
              />
              <span 
                className={`text-sm font-medium ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
              >
                {kpi.change > 0 ? '+' : ''}{kpi.change}%
              </span>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">{kpi.title}</h3>
          
          <div className="flex items-end space-x-2 mb-3">
            <span className="text-3xl font-bold text-gray-900">
              {kpi.id === 'cost_per_talent' 
                ? `${(kpi.value / 1000).toFixed(0)}K ₸`
                : `${kpi.value.toFixed(1)}${kpi.id.includes('rate') || kpi.id.includes('coverage') || kpi.id.includes('efficiency') ? '%' : ''}`
              }
            </span>
            <span className="text-sm text-gray-500 pb-1">
              / {kpi.id === 'cost_per_talent' 
                ? `${(kpi.target / 1000).toFixed(0)}K`
                : `${kpi.target}${kpi.id.includes('rate') || kpi.id.includes('coverage') || kpi.id.includes('efficiency') ? '%' : ''}`
              }
            </span>
          </div>

          <ProgressBar 
            value={Math.min(progress, 100)} 
            max={100} 
            color={kpi.color as "blue" | "green" | "purple" | "yellow" | "red"} 
            size="sm" 
          />
          
          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
            <span>Прогресс к цели</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const Analytics: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = React.useState('6m');
  const [selectedRegion, setSelectedRegion] = React.useState('all');
  const [isRealTime] = React.useState(true);
  const [autoRefresh, setAutoRefresh] = React.useState(true);
  const [useYandexMap, setUseYandexMap] = React.useState(false);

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
          <h1 className="text-3xl font-semibold text-gray-900">Аналитика и KPI</h1>
          <p className="text-gray-600 mt-1">Продвинутая аналитика спортивной экосистемы</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isRealTime ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
            <span className="text-sm text-gray-600">
              {isRealTime ? 'Реальное время' : 'Статические данные'}
            </span>
          </div>
          
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Настройки
          </Button>
          
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Экспорт
          </Button>
          
          <Button>
            <Brain className="w-4 h-4 mr-2" />
            ИИ Анализ
          </Button>
        </div>
      </motion.div>

      {/* Control Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <select
                    value={selectedTimeRange}
                    onChange={(e) => setSelectedTimeRange(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="1m">Последний месяц</option>
                    <option value="3m">3 месяца</option>
                    <option value="6m">6 месяцев</option>
                    <option value="1y">1 год</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">Все районы</option>
                    {uralskDistricts.map(district => (
                      <option key={district.id} value={district.id}>{district.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <Badge variant={selectedRegion !== 'all' ? 'info' : 'default'} size="sm">
                    {selectedRegion !== 'all' 
                      ? uralskDistricts.find(d => d.id === selectedRegion)?.name 
                      : 'Все районы'
                    }
                  </Badge>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <button
                    onClick={() => setUseYandexMap(!useYandexMap)}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      useYandexMap 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {useYandexMap ? 'Яндекс.Карты' : 'SVG Карта'}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`flex items-center space-x-2 px-3 py-1 rounded text-sm transition-colors ${
                    autoRefresh 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {autoRefresh ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                  <span>Автообновление</span>
                </button>

                <Button variant="ghost" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Обновить
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={kpi.id} kpi={kpi} index={index} />
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="lg:col-span-2"
        >
          {useYandexMap ? (
            <YandexUralskMap
              districts={uralskDistricts}
              title="Карта эффективности районов Уральска"
              onDistrictClick={(district) => setSelectedRegion(district.id)}
            />
          ) : (
            <UralskMap
              districts={uralskDistricts}
              title="Карта эффективности районов Уральска"
              onDistrictClick={(district) => setSelectedRegion(district.id)}
            />
          )}
        </motion.div>

        {/* Age Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <DonutChart
                data={ageGroupData}
                title="Распределение по возрасту"
                centerText="3,520 спортсменов"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Performance Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-6">
            <HeatmapChart
              data={performanceHeatmap}
              title="Эффективность по видам спорта (по месяцам)"
              valueLabel="Процент эффективности"
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Trends and Comparisons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trends Line Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <LineChart
                data={trendsData}
                title="Тренды выявления талантов"
                color="#3B82F6"
                height={300}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Gender Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <BarChart
                data={genderData}
                title="Распределение по полу"
                color="#10B981"
                height={300}
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detailed Tables Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Top Performers Table */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Топ районы по эффективности</h3>
              <Badge variant="success" size="sm">
                <TrendingUp className="w-3 h-3 mr-1" />
                Рост
              </Badge>
            </div>
            
            <div className="space-y-3">
              {uralskDistricts
                .sort((a, b) => b.value - a.value)
                .slice(0, 5)
                .map((district, index) => (
                  <div key={district.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                        index === 0 ? 'bg-yellow-100 text-yellow-800' :
                        index === 1 ? 'bg-gray-100 text-gray-800' :
                        index === 2 ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900">{district.name}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-gray-900">{district.value}%</span>
                      <div className="w-16">
                        <ProgressBar 
                          value={district.value} 
                          max={100} 
                          color={index < 3 ? 'green' : 'blue'} 
                          size="sm" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts & Notifications */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Алерты и уведомления</h3>
              <Badge variant="warning" size="sm">
                <AlertTriangle className="w-3 h-3 mr-1" />
                3 критичных
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-red-50 border-l-4 border-red-500 rounded">
                <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-red-900">Критическое снижение в Медеу</h4>
                  <p className="text-sm text-red-700 mt-1">Охват снизился на 23% за месяц</p>
                  <span className="text-xs text-red-600">2 часа назад</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                <Clock className="w-5 h-5 text-yellow-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-yellow-900">Просрочен отчет</h4>
                  <p className="text-sm text-yellow-700 mt-1">Наурызбайский район не сдал отчет</p>
                  <span className="text-xs text-yellow-600">1 день назад</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-green-50 border-l-4 border-green-500 rounded">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-green-900">Цель достигнута</h4>
                  <p className="text-sm text-green-700 mt-1">Алматинский район превысил KPI на 12%</p>
                  <span className="text-xs text-green-600">3 часа назад</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                <Flag className="w-5 h-5 text-blue-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900">Новый рекорд</h4>
                  <p className="text-sm text-blue-700 mt-1">Месячный рекорд по выявленным талантам</p>
                  <span className="text-xs text-blue-600">1 час назад</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Agent - Fixed Position */}
      <AIAgent
        insights={[]}
        onSendMessage={(message) => {
          console.log('AI Message:', message);
        }}
      />
    </div>
  );
};
