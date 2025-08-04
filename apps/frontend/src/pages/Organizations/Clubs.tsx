import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DonutChart } from '../../components/charts/DonutChart';
import { BarChart } from '../../components/charts/BarChart';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { 
  Building2, 
  Users, 
  UserCheck, 
  TrendingUp, 
  MapPin,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  MoreHorizontal
} from 'lucide-react';
import { mockClubs, mockDistricts } from '../../data/mockData';
import type { Club } from '../../types';

interface ClubCardProps {
  club: Club;
  onView: (club: Club) => void;
  index: number;
}

const ClubCard: React.FC<ClubCardProps> = ({ club, onView, index }) => {
  const district = mockDistricts.find(d => d.id === club.districtId);
  const enrollmentPercentage = (club.currentEnrollment / club.enrollmentQuota) * 100;
  
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in_progress': return 'warning';
      case 'pending': return 'info';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Онбординг завершен';
      case 'in_progress': return 'В процессе';
      case 'pending': return 'Ожидает';
      default: return status;
    }
  };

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
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{club.name}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {district?.name}
              </div>
              <p className="text-sm text-gray-600">{club.address}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={getStatusVariant(club.onboardingStatus)} size="sm">
                {getStatusText(club.onboardingStatus)}
              </Badge>
              <div className="relative">
                <Button variant="ghost" size="sm" className="p-1">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Sports Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {club.sports.slice(0, 3).map(sport => (
              <span
                key={sport.id}
                className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
              >
                {sport.name}
              </span>
            ))}
            {club.sports.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{club.sports.length - 3} еще
              </span>
            )}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">Групп</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{club.groupsCount}</p>
            </div>
            
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <UserCheck className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">Тренеров</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{club.coachesCount}</p>
            </div>
          </div>

          {/* Enrollment Progress */}
          <div className="mb-4">
            <ProgressBar
              value={club.currentEnrollment}
              max={club.enrollmentQuota}
              label="Заполненность"
              color={enrollmentPercentage > 90 ? 'green' : enrollmentPercentage > 70 ? 'yellow' : 'blue'}
              size="sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" onClick={() => onView(club)} className="flex-1">
              <Eye className="w-4 h-4 mr-2" />
              Подробнее
            </Button>
            <Button variant="secondary" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Изменить
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const Clubs: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedDistrict, setSelectedDistrict] = React.useState<string>('all');
  const [selectedClub, setSelectedClub] = React.useState<Club | null>(null);

  const filteredClubs = mockClubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         club.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = selectedDistrict === 'all' || club.districtId === selectedDistrict;
    return matchesSearch && matchesDistrict;
  });

  // Statistics
  const totalClubs = mockClubs.length;
  const completedOnboarding = mockClubs.filter(c => c.onboardingStatus === 'completed').length;
  const totalEnrollment = mockClubs.reduce((sum, c) => sum + c.currentEnrollment, 0);
  const totalQuota = mockClubs.reduce((sum, c) => sum + c.enrollmentQuota, 0);
  const avgFillRate = (totalEnrollment / totalQuota) * 100;

  // Chart data
  const statusData = [
    { name: 'Завершен', value: mockClubs.filter(c => c.onboardingStatus === 'completed').length, color: '#10B981' },
    { name: 'В процессе', value: mockClubs.filter(c => c.onboardingStatus === 'in_progress').length, color: '#F59E0B' },
    { name: 'Ожидает', value: mockClubs.filter(c => c.onboardingStatus === 'pending').length, color: '#6B7280' }
  ];

  const districtData = mockDistricts.map(district => ({
    name: district.name,
    value: mockClubs.filter(c => c.districtId === district.id).length
  }));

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
          <h1 className="text-3xl font-semibold text-gray-900">Клубы/ДЮСШ</h1>
          <p className="text-gray-600 mt-1">Управление спортивными клубами и школами</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Экспорт
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Добавить клуб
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
              <Building2 className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {totalClubs}
              </motion.p>
              <p className="text-sm text-gray-600">Всего клубов</p>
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
              <UserCheck className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {completedOnboarding}
              </motion.p>
              <p className="text-sm text-gray-600">Онбординг завершен</p>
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
                {totalEnrollment.toLocaleString()}
              </motion.p>
              <p className="text-sm text-gray-600">Всего спортсменов</p>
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
              <TrendingUp className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {avgFillRate.toFixed(1)}%
              </motion.p>
              <p className="text-sm text-gray-600">Средняя заполненность</p>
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
                title="Статус онбординга"
                centerText="клубов"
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
                title="Клубы по районам"
                color="#8B5CF6"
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
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClubs.map((club, index) => (
          <ClubCard
            key={club.id}
            club={club}
            onView={setSelectedClub}
            index={index}
          />
        ))}
      </div>

      {filteredClubs.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-12"
        >
          <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Клубы не найдены</h3>
          <p className="text-gray-600">Попробуйте изменить параметры поиска</p>
        </motion.div>
      )}

      {/* Club Details Modal - будет реализован позже */}
      {selectedClub && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold">{selectedClub.name}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedClub(null)}
                >
                  ✕
                </Button>
              </div>
              <p className="text-gray-600">Детальная информация о клубе будет здесь...</p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
