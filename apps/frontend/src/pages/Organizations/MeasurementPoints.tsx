import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DonutChart } from '../../components/charts/DonutChart';
import { BarChart } from '../../components/charts/BarChart';
import { LineChart } from '../../components/charts/LineChart';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { 
  Activity, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  MapPin,
  Plus,
  Search,
  Filter,
  Eye,
  Settings,
  Video,
  Monitor,
  X,
  Signal,
  Wifi,
  Shield,
  BarChart3
} from 'lucide-react';
import { mockMeasurementPoints, mockDistricts } from '../../data/mockData';
import type { MeasurementPoint } from '../../types';

// Mock данные для камер и посещений
const mockCameraFeeds = [
  { id: 'cam1', name: 'Основной зал', status: 'online', url: '/api/camera/1' },
  { id: 'cam2', name: 'Раздевалка', status: 'online', url: '/api/camera/2' },
  { id: 'cam3', name: 'Вход', status: 'offline', url: '/api/camera/3' },
  { id: 'cam4', name: 'Площадка тестирования', status: 'online', url: '/api/camera/4' }
];

const mockVisitors = [
  { id: '1', name: 'Арман Серикбаев', time: '14:30', test: 'Бег 30м', status: 'completed' },
  { id: '2', name: 'Амина Касымова', time: '15:00', test: 'Прыжок в длину', status: 'in_progress' },
  { id: '3', name: 'Даулет Ниязбеков', time: '15:30', test: 'Динамометрия', status: 'scheduled' }
];

const mockVisitData = [
  { name: 'Пн', value: 23 },
  { name: 'Вт', value: 34 },
  { name: 'Ср', value: 28 },
  { name: 'Чт', value: 41 },
  { name: 'Пт', value: 38 },
  { name: 'Сб', value: 52 },
  { name: 'Вс', value: 31 }
];

interface MeasurementPointCardProps {
  point: MeasurementPoint;
  onViewDetails: (point: MeasurementPoint) => void;
  onViewCameras: (point: MeasurementPoint) => void;
  index: number;
}

const MeasurementPointCard: React.FC<MeasurementPointCardProps> = ({ 
  point, 
  onViewDetails, 
  onViewCameras, 
  index 
}) => {
  const district = mockDistricts.find(d => d.id === point.districtId);
  
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'maintenance': return 'warning';
      case 'closed': return 'danger';
      case 'seasonal': return 'info';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Активен';
      case 'maintenance': return 'Обслуживание';
      case 'closed': return 'Закрыт';
      case 'seasonal': return 'Сезонный';
      default: return status;
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'red';
    if (utilization >= 75) return 'yellow';
    if (utilization >= 50) return 'green';
    return 'blue';
  };

  const getSLAColor = (sla: number) => {
    if (sla >= 95) return 'green';
    if (sla >= 90) return 'yellow';
    return 'red';
  };

  const workingEquipment = point.equipment.filter(eq => eq.status === 'working').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card hover className="h-full">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{point.name}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {district?.name}
              </div>
              <p className="text-sm text-gray-600">{point.address}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={getStatusVariant(point.status)} size="sm">
                {getStatusText(point.status)}
              </Badge>
            </div>
          </div>

          {/* Equipment Status */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Оборудование</span>
              <span>{workingEquipment}/{point.equipment.length} работает</span>
            </div>
            <div className="flex space-x-1">
              {point.equipment.map((eq) => (
                <div
                  key={eq.id}
                  className={`h-2 flex-1 rounded ${
                    eq.status === 'working' ? 'bg-green-500' :
                    eq.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  title={`${eq.name}: ${eq.status}`}
                />
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Activity className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">Слотов/день</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{point.dailySlots}</p>
            </div>
            
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">Ответственный</span>
              </div>
              <p className="text-xs font-semibold text-gray-900 truncate" title={point.responsiblePerson}>
                {point.responsiblePerson}
              </p>
            </div>
          </div>

          {/* Utilization Progress */}
          <div className="mb-4">
            <ProgressBar
              value={point.utilization}
              max={100}
              label="Загрузка"
              color={getUtilizationColor(point.utilization)}
              size="sm"
            />
          </div>

          {/* SLA Progress */}
          <div className="mb-4">
            <ProgressBar
              value={point.sla}
              max={100}
              label="SLA"
              color={getSLAColor(point.sla)}
              size="sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" onClick={() => onViewCameras(point)} className="flex-1">
              <Video className="w-4 h-4 mr-2" />
              Камеры
            </Button>
            <Button variant="secondary" size="sm" onClick={() => onViewDetails(point)}>
              <Eye className="w-4 h-4 mr-2" />
              Детали
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Camera Modal Component
const CameraModal: React.FC<{
  point: MeasurementPoint | null;
  onClose: () => void;
}> = ({ point, onClose }) => {
  if (!point) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Камеры видеонаблюдения</h2>
                <p className="text-gray-600">{point.name}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockCameraFeeds.map((camera, index) => (
                <motion.div
                  key={camera.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900 rounded-lg overflow-hidden"
                >
                  <div className="p-4 bg-gray-800 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        camera.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <span className="text-white font-medium">{camera.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Signal className="w-4 h-4 text-gray-400" />
                      <Wifi className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                  
                  <div className="aspect-video bg-gray-700 flex items-center justify-center">
                    {camera.status === 'online' ? (
                      <div className="text-center text-white">
                        <Monitor className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm opacity-75">Прямая трансляция</p>
                        <div className="mt-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      </div>
                    ) : (
                      <div className="text-center text-gray-400">
                        <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Камера оффлайн</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button>
                <Settings className="w-4 h-4 mr-2" />
                Настройки камер
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// Details Modal Component
const DetailsModal: React.FC<{
  point: MeasurementPoint | null;
  onClose: () => void;
}> = ({ point, onClose }) => {
  if (!point) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">{point.name}</h2>
                <p className="text-gray-600">Аналитика и посещения</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Visit Chart */}
              <Card>
                <CardContent className="p-6">
                  <LineChart
                    data={mockVisitData}
                    title="Посещения за неделю"
                    color="#10B981"
                    height={250}
                  />
                </CardContent>
              </Card>

              {/* Current Visitors */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Текущие посетители</h3>
                  <div className="space-y-3">
                    {mockVisitors.map((visitor) => (
                      <div key={visitor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{visitor.name}</p>
                          <p className="text-sm text-gray-600">{visitor.test}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">{visitor.time}</p>
                          <Badge 
                            variant={
                              visitor.status === 'completed' ? 'success' :
                              visitor.status === 'in_progress' ? 'warning' : 'info'
                            }
                            size="sm"
                          >
                            {visitor.status === 'completed' ? 'Завершен' :
                             visitor.status === 'in_progress' ? 'В процессе' : 'Запланирован'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Equipment Details */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Оборудование</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {point.equipment.map((equipment) => (
                    <div key={equipment.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{equipment.name}</h4>
                        <Badge 
                          variant={
                            equipment.status === 'working' ? 'success' :
                            equipment.status === 'maintenance' ? 'warning' : 'danger'
                          }
                          size="sm"
                        >
                          {equipment.status === 'working' ? 'Работает' :
                           equipment.status === 'maintenance' ? 'Обслуживание' : 'Неисправен'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">Тип: {equipment.type}</p>
                      <p className="text-sm text-gray-600">
                        Последнее ТО: {equipment.lastMaintenance.toLocaleDateString('ru-RU')}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button>
                <BarChart3 className="w-4 h-4 mr-2" />
                Полная аналитика
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const MeasurementPoints: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedDistrict, setSelectedDistrict] = React.useState<string>('all');
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all');
  const [selectedPoint, setSelectedPoint] = React.useState<MeasurementPoint | null>(null);
  const [showCameras, setShowCameras] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);

  const filteredPoints = mockMeasurementPoints.filter(point => {
    const matchesSearch = point.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         point.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = selectedDistrict === 'all' || point.districtId === selectedDistrict;
    const matchesStatus = selectedStatus === 'all' || point.status === selectedStatus;
    return matchesSearch && matchesDistrict && matchesStatus;
  });

  // Statistics
  const totalPoints = mockMeasurementPoints.length;
  const activePoints = mockMeasurementPoints.filter(p => p.status === 'active').length;
  const avgUtilization = mockMeasurementPoints.reduce((sum, p) => sum + p.utilization, 0) / totalPoints;
  const avgSLA = mockMeasurementPoints.reduce((sum, p) => sum + p.sla, 0) / totalPoints;

  // Chart data
  const statusData = [
    { name: 'Активные', value: mockMeasurementPoints.filter(p => p.status === 'active').length, color: '#10B981' },
    { name: 'Обслуживание', value: mockMeasurementPoints.filter(p => p.status === 'maintenance').length, color: '#F59E0B' },
    { name: 'Закрытые', value: mockMeasurementPoints.filter(p => p.status === 'closed').length, color: '#EF4444' },
    { name: 'Сезонные', value: mockMeasurementPoints.filter(p => p.status === 'seasonal').length, color: '#6B7280' }
  ];

  const districtData = mockDistricts.map(district => ({
    name: district.name,
    value: mockMeasurementPoints.filter(p => p.districtId === district.id).length
  }));

  const handleViewCameras = (point: MeasurementPoint) => {
    setSelectedPoint(point);
    setShowCameras(true);
  };

  const handleViewDetails = (point: MeasurementPoint) => {
    setSelectedPoint(point);
    setShowDetails(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Пункты замера</h1>
          <p className="text-gray-600 mt-1">Управление точками тестирования и видеонаблюдения</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Экспорт
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Добавить пункт
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Activity className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {totalPoints}
              </motion.p>
              <p className="text-sm text-gray-600">Всего пунктов</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {activePoints}
              </motion.p>
              <p className="text-sm text-gray-600">Активных</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {avgUtilization.toFixed(1)}%
              </motion.p>
              <p className="text-sm text-gray-600">Средняя загрузка</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <AlertTriangle className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {avgSLA.toFixed(1)}%
              </motion.p>
              <p className="text-sm text-gray-600">Средний SLA</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <DonutChart
                data={statusData}
                title="Статус пунктов"
                centerText="пунктов"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <BarChart
                data={districtData}
                title="Пункты по районам"
                color="#EC4899"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию или адресу..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все районы</option>
                {mockDistricts.map(district => (
                  <option key={district.id} value={district.id}>{district.name}</option>
                ))}
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все статусы</option>
                <option value="active">Активные</option>
                <option value="maintenance">Обслуживание</option>
                <option value="closed">Закрытые</option>
                <option value="seasonal">Сезонные</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Points Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPoints.map((point, index) => (
          <MeasurementPointCard
            key={point.id}
            point={point}
            onViewDetails={handleViewDetails}
            onViewCameras={handleViewCameras}
            index={index}
          />
        ))}
      </div>

      {filteredPoints.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-12"
        >
          <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Пункты не найдены</h3>
          <p className="text-gray-600">Попробуйте изменить параметры поиска</p>
        </motion.div>
      )}

      {/* Modals */}
      {showCameras && (
        <CameraModal
          point={selectedPoint}
          onClose={() => {
            setShowCameras(false);
            setSelectedPoint(null);
          }}
        />
      )}

      {showDetails && (
        <DetailsModal
          point={selectedPoint}
          onClose={() => {
            setShowDetails(false);
            setSelectedPoint(null);
          }}
        />
      )}
    </div>
  );
};
