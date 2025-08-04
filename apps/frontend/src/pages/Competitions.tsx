import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DonutChart } from '../components/charts/DonutChart';
import { BarChart } from '../components/charts/BarChart';
import { LineChart } from '../components/charts/LineChart';
import { ProgressBar } from '../components/ui/ProgressBar';
import { 
  Trophy, 
  Calendar, 
  Users, 
  MapPin,
  Clock,
  Play,
  CheckCircle,
  AlertCircle,
  XCircle,
  UserPlus,
  Eye,
  Edit,
  Plus,
  Search,
  X,
  Medal,
  Target,
  Download,
  Upload,
  Zap
} from 'lucide-react';
import { mockCompetitions } from '../data/mockData';
import type { Competition } from '../types';

// Mock данные для live-табло
const mockLiveResults = [
  { id: '1', athlete: 'Серикбаев А.', heat: '1', lane: '4', time: '10.85', place: 1, status: 'finished' },
  { id: '2', athlete: 'Касымова А.', heat: '1', lane: '3', time: '11.23', place: 2, status: 'finished' },
  { id: '3', athlete: 'Ниязбеков Д.', heat: '2', lane: '5', time: '-', place: '-', status: 'running' },
  { id: '4', athlete: 'Нурланова А.', heat: '2', lane: '2', time: '-', place: '-', status: 'ready' }
];

const mockRegistrations = [
  { id: '1', athlete: 'Жолдасов М.', club: 'ДЮСШ №1', district: 'Аксай', status: 'confirmed' },
  { id: '2', athlete: 'Ибраева Ж.', club: 'СК "Жайык"', district: 'Уральск', status: 'pending' },
  { id: '3', athlete: 'Сагындыков Т.', club: 'Спорткомплекс', district: 'Теректы', status: 'confirmed' },
  { id: '4', athlete: 'Калиева А.', club: 'Теннисный центр', district: 'Аксай', status: 'pending' }
];

const mockCalendarData = [
  { name: 'Авг', value: 142 },
  { name: 'Сен', value: 198 },
  { name: 'Окт', value: 87 },
  { name: 'Ноя', value: 156 }
];

interface CompetitionCardProps {
  competition: Competition;
  onViewDetails: (competition: Competition) => void;
  onViewLive: (competition: Competition) => void;
  onManageRegistrations: (competition: Competition) => void;
  index: number;
}

const CompetitionCard: React.FC<CompetitionCardProps> = ({ 
  competition, 
  onViewDetails, 
  onViewLive, 
  onManageRegistrations, 
  index 
}) => {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'live': return 'danger';
      case 'open': return 'success';
      case 'in_progress': return 'warning';
      case 'completed': return 'info';
      case 'cancelled': return 'danger';
      case 'draft': return 'default';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'live': return 'Live';
      case 'open': return 'Открыта регистрация';
      case 'in_progress': return 'В процессе';
      case 'completed': return 'Завершено';
      case 'cancelled': return 'Отменено';
      case 'draft': return 'Черновик';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'live': return <Zap className="w-4 h-4 text-red-500" />;
      case 'open': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in_progress': return <Play className="w-4 h-4 text-orange-500" />;
      case 'completed': return <Trophy className="w-4 h-4 text-blue-500" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'draft': return <Edit className="w-4 h-4 text-gray-500" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'district': return 'Районный';
      case 'city': return 'Городской';
      case 'region': return 'Областной';
      case 'national': return 'Республиканский';
      default: return level;
    }
  };

  const getSportText = (sportId: string) => {
    switch (sportId) {
      case 'boxing': return 'Бокс';
      case 'swimming': return 'Плавание';
      case 'athletics': return 'Легкая атлетика';
      case 'football': return 'Футбол';
      case 'tennis': return 'Теннис';
      case 'gymnastics': return 'Гимнастика';
      case 'volleyball': return 'Волейбол';
      case 'wrestling': return 'Борьба';
      case 'basketball': return 'Баскетбол';
      case 'archery': return 'Стрельба из лука';
      default: return sportId;
    }
  };

  const getUtilization = () => {
    if (!competition.maxParticipants) return 0;
    return (competition.participants / competition.maxParticipants) * 100;
  };

  const daysUntilStart = Math.ceil((competition.startDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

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
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{competition.name}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <MapPin className="w-4 h-4 mr-1" />
                {competition.venue}
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <Medal className="w-4 h-4 mr-1" />
                {getSportText(competition.sportId)} • {getLevelText(competition.level)}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(competition.status)}
              <Badge variant={getStatusVariant(competition.status)} size="sm">
                {getStatusText(competition.status)}
              </Badge>
            </div>
          </div>

          {/* Date and Registration Info */}
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-1" />
                {competition.startDate.toLocaleDateString('ru-RU', { 
                  day: 'numeric', 
                  month: 'short' 
                })}
                {competition.startDate.getTime() !== competition.endDate.getTime() && 
                  ` - ${competition.endDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}`
                }
              </div>
              {daysUntilStart > 0 && daysUntilStart <= 30 && (
                <span className="text-xs text-blue-600 font-medium">
                  через {daysUntilStart} дн.
                </span>
              )}
            </div>
            
            {competition.registrationOpen && (
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-1" />
                Регистрация до {competition.registrationDeadline.toLocaleDateString('ru-RU')}
              </div>
            )}
          </div>

          {/* Participants Progress */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Участники</span>
              <span>
                {competition.participants}
                {competition.maxParticipants && `/${competition.maxParticipants}`}
              </span>
            </div>
            {competition.maxParticipants && (
              <ProgressBar
                value={getUtilization()}
                max={100}
                color={getUtilization() >= 90 ? 'red' : getUtilization() >= 70 ? 'yellow' : 'green'}
                size="sm"
              />
            )}
          </div>

          {/* Live indicator for live competitions */}
          {competition.status === 'live' && (
            <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2" />
                <span className="text-sm text-red-700 font-medium">Соревнование идет live</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-2">
            {competition.status === 'live' && (
              <Button variant="danger" size="sm" onClick={() => onViewLive(competition)} className="flex-1">
                <Zap className="w-4 h-4 mr-2" />
                Live
              </Button>
            )}
            {competition.registrationOpen && (
              <Button variant="secondary" size="sm" onClick={() => onManageRegistrations(competition)}>
                <UserPlus className="w-4 h-4 mr-2" />
                Заявки
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => onViewDetails(competition)}>
              <Eye className="w-4 h-4 mr-2" />
              Детали
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Live Results Modal Component
const LiveModal: React.FC<{
  competition: Competition | null;
  onClose: () => void;
}> = ({ competition, onClose }) => {
  if (!competition) return null;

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
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mr-3" />
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">Live Табло</h2>
                  <p className="text-gray-600">{competition.name}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Current Event Info */}
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-red-900">Бег 100м (Финал)</h3>
                  <p className="text-red-700">Мужчины 14-15 лет</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-red-600">Забег 2 из 3</p>
                  <p className="text-lg font-semibold text-red-900">15:42</p>
                </div>
              </div>
            </div>

            {/* Live Results Table */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Результаты</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Место</th>
                      <th className="text-left py-3 px-4">Дорожка</th>
                      <th className="text-left py-3 px-4">Спортсмен</th>
                      <th className="text-left py-3 px-4">Время</th>
                      <th className="text-left py-3 px-4">Статус</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockLiveResults.map((result, index) => (
                      <motion.tr
                        key={result.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4">
                          {result.place !== '-' && (
                            <div className="flex items-center">
                              {result.place === 1 && <Trophy className="w-4 h-4 text-yellow-500 mr-1" />}
                              {result.place === 2 && <Medal className="w-4 h-4 text-gray-400 mr-1" />}
                              {result.place === 3 && <Medal className="w-4 h-4 text-orange-600 mr-1" />}
                              <span className="font-semibold">{result.place}</span>
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4">{result.lane}</td>
                        <td className="py-3 px-4 font-medium">{result.athlete}</td>
                        <td className="py-3 px-4">
                          {result.time !== '-' ? (
                            <span className="font-mono text-lg">{result.time}</span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <Badge 
                            variant={
                              result.status === 'finished' ? 'success' :
                              result.status === 'running' ? 'warning' : 'info'
                            }
                            size="sm"
                          >
                            {result.status === 'finished' ? 'Финишировал' :
                             result.status === 'running' ? 'На дистанции' : 'Готов'}
                          </Badge>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Next Events */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Следующие дисциплины</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h5 className="font-medium text-gray-900">Прыжок в длину</h5>
                  <p className="text-sm text-gray-600">Женщины 14-15 лет • 16:15</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h5 className="font-medium text-gray-900">Метание ядра</h5>
                  <p className="text-sm text-gray-600">Мужчины 16-17 лет • 16:45</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Скачать протокол
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// Registrations Modal Component
const RegistrationsModal: React.FC<{
  competition: Competition | null;
  onClose: () => void;
}> = ({ competition, onClose }) => {
  if (!competition) return null;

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
                <h2 className="text-2xl font-semibold text-gray-900">Управление заявками</h2>
                <p className="text-gray-600">{competition.name}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Registration Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">{competition.participants}</p>
                  <p className="text-sm text-gray-600">Всего заявок</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {mockRegistrations.filter(r => r.status === 'confirmed').length}
                  </p>
                  <p className="text-sm text-gray-600">Подтверждено</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <AlertCircle className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {mockRegistrations.filter(r => r.status === 'pending').length}
                  </p>
                  <p className="text-sm text-gray-600">На рассмотрении</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {competition.maxParticipants ? competition.maxParticipants - competition.participants : '∞'}
                  </p>
                  <p className="text-sm text-gray-600">Свободно мест</p>
                </CardContent>
              </Card>
            </div>

            {/* Registrations List */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Список заявок</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Спортсмен</th>
                      <th className="text-left py-3 px-4">Клуб</th>
                      <th className="text-left py-3 px-4">Район</th>
                      <th className="text-left py-3 px-4">Статус</th>
                      <th className="text-left py-3 px-4">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRegistrations.map((registration, index) => (
                      <motion.tr
                        key={registration.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 font-medium">{registration.athlete}</td>
                        <td className="py-3 px-4">{registration.club}</td>
                        <td className="py-3 px-4">{registration.district}</td>
                        <td className="py-3 px-4">
                          <Badge 
                            variant={registration.status === 'confirmed' ? 'success' : 'warning'}
                            size="sm"
                          >
                            {registration.status === 'confirmed' ? 'Подтверждено' : 'На рассмотрении'}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            {registration.status === 'pending' && (
                              <>
                                <Button variant="primary" size="sm">
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button variant="danger" size="sm">
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Экспорт списка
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
  competition: Competition | null;
  onClose: () => void;
}> = ({ competition, onClose }) => {
  if (!competition) return null;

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
                <h2 className="text-2xl font-semibold text-gray-900">{competition.name}</h2>
                <p className="text-gray-600">Детальная информация о соревновании</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Competition Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Информация о соревновании</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Вид спорта:</span>
                      <span className="font-medium">{competition.sportId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Уровень:</span>
                      <span className="font-medium">{competition.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Место проведения:</span>
                      <span className="font-medium">{competition.venue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Дата начала:</span>
                      <span className="font-medium">{competition.startDate.toLocaleDateString('ru-RU')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Дата окончания:</span>
                      <span className="font-medium">{competition.endDate.toLocaleDateString('ru-RU')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Участники:</span>
                      <span className="font-medium">
                        {competition.participants}
                        {competition.maxParticipants && `/${competition.maxParticipants}`}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Registration Chart */}
              <Card>
                <CardContent className="p-6">
                  <LineChart
                    data={mockCalendarData}
                    title="Регистрации по дням"
                    color="#3B82F6"
                    height={250}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Competition Program */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Программа соревнований</h3>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">День 1 - Квалификация</h4>
                      <span className="text-sm text-gray-600">08:00 - 18:00</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">• Бег 100м (предварительные заезды)</p>
                        <p className="text-gray-600">• Прыжок в длину (квалификация)</p>
                        <p className="text-gray-600">• Метание диска (квалификация)</p>
                      </div>
                      <div>
                        <p className="text-gray-600">• Бег 400м (предварительные заезды)</p>
                        <p className="text-gray-600">• Прыжок в высоту (квалификация)</p>
                        <p className="text-gray-600">• Толкание ядра (квалификация)</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">День 2 - Финалы</h4>
                      <span className="text-sm text-gray-600">09:00 - 17:00</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">• Бег 100м (финалы)</p>
                        <p className="text-gray-600">• Прыжок в длину (финал)</p>
                        <p className="text-gray-600">• Метание диска (финал)</p>
                      </div>
                      <div>
                        <p className="text-gray-600">• Бег 400м (финалы)</p>
                        <p className="text-gray-600">• Прыжок в высоту (финал)</p>
                        <p className="text-gray-600">• Толкание ядра (финал)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button>
                <Edit className="w-4 h-4 mr-2" />
                Редактировать
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const Competitions: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedSport, setSelectedSport] = React.useState<string>('all');
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all');
  const [selectedLevel, setSelectedLevel] = React.useState<string>('all');
  const [selectedCompetition, setSelectedCompetition] = React.useState<Competition | null>(null);
  const [showLive, setShowLive] = React.useState(false);
  const [showRegistrations, setShowRegistrations] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);

  const filteredCompetitions = mockCompetitions.filter(competition => {
    const matchesSearch = competition.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         competition.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSport = selectedSport === 'all' || competition.sportId === selectedSport;
    const matchesStatus = selectedStatus === 'all' || competition.status === selectedStatus;
    const matchesLevel = selectedLevel === 'all' || competition.level === selectedLevel;
    return matchesSearch && matchesSport && matchesStatus && matchesLevel;
  });

  // Statistics
  const totalCompetitions = mockCompetitions.length;
  const liveCompetitions = mockCompetitions.filter(c => c.status === 'live').length;
  const openCompetitions = mockCompetitions.filter(c => c.status === 'open').length;
  const totalParticipants = mockCompetitions.reduce((sum, c) => sum + c.participants, 0);

  // Chart data
  const statusData = [
    { name: 'Открыта регистрация', value: mockCompetitions.filter(c => c.status === 'open').length, color: '#10B981' },
    { name: 'Live', value: mockCompetitions.filter(c => c.status === 'live').length, color: '#EF4444' },
    { name: 'В процессе', value: mockCompetitions.filter(c => c.status === 'in_progress').length, color: '#F59E0B' },
    { name: 'Завершено', value: mockCompetitions.filter(c => c.status === 'completed').length, color: '#3B82F6' },
    { name: 'Черновик', value: mockCompetitions.filter(c => c.status === 'draft').length, color: '#6B7280' }
  ];

  const levelData = [
    { name: 'Районный', value: mockCompetitions.filter(c => c.level === 'district').length },
    { name: 'Городской', value: mockCompetitions.filter(c => c.level === 'city').length },
    { name: 'Областной', value: mockCompetitions.filter(c => c.level === 'region').length },
    { name: 'Республиканский', value: mockCompetitions.filter(c => c.level === 'national').length }
  ];

  const handleViewLive = (competition: Competition) => {
    setSelectedCompetition(competition);
    setShowLive(true);
  };

  const handleManageRegistrations = (competition: Competition) => {
    setSelectedCompetition(competition);
    setShowRegistrations(true);
  };

  const handleViewDetails = (competition: Competition) => {
    setSelectedCompetition(competition);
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
          <h1 className="text-3xl font-semibold text-gray-900">Соревнования</h1>
          <p className="text-gray-600 mt-1">Календарь, регистрация и live-протоколы</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Экспорт календаря
          </Button>
          <Button variant="secondary">
            <Upload className="w-4 h-4 mr-2" />
            Импорт результатов
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Создать соревнование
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
              <Trophy className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {totalCompetitions}
              </motion.p>
              <p className="text-sm text-gray-600">Всего соревнований</p>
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
              <Zap className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {liveCompetitions}
              </motion.p>
              <p className="text-sm text-gray-600">Live сейчас</p>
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
              <UserPlus className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {openCompetitions}
              </motion.p>
              <p className="text-sm text-gray-600">Открыта регистрация</p>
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
              <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {totalParticipants}
              </motion.p>
              <p className="text-sm text-gray-600">Всего участников</p>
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
                title="Статус соревнований"
                centerText="соревнований"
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
                data={levelData}
                title="Соревнования по уровням"
                color="#F59E0B"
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
                  placeholder="Поиск по названию или месту проведения..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <select
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все виды спорта</option>
                <option value="boxing">Бокс</option>
                <option value="athletics">Легкая атлетика</option>
                <option value="swimming">Плавание</option>
                <option value="football">Футбол</option>
                <option value="tennis">Теннис</option>
                <option value="volleyball">Волейбол</option>
                <option value="basketball">Баскетбол</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все статусы</option>
                <option value="open">Открыта регистрация</option>
                <option value="live">Live</option>
                <option value="in_progress">В процессе</option>
                <option value="completed">Завершено</option>
                <option value="draft">Черновик</option>
              </select>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все уровни</option>
                <option value="district">Районный</option>
                <option value="city">Городской</option>
                <option value="region">Областной</option>
                <option value="national">Республиканский</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Competitions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompetitions.map((competition, index) => (
          <CompetitionCard
            key={competition.id}
            competition={competition}
            onViewDetails={handleViewDetails}
            onViewLive={handleViewLive}
            onManageRegistrations={handleManageRegistrations}
            index={index}
          />
        ))}
      </div>

      {filteredCompetitions.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-12"
        >
          <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Соревнования не найдены</h3>
          <p className="text-gray-600">Попробуйте изменить параметры поиска</p>
        </motion.div>
      )}

      {/* Modals */}
      {showLive && (
        <LiveModal
          competition={selectedCompetition}
          onClose={() => {
            setShowLive(false);
            setSelectedCompetition(null);
          }}
        />
      )}

      {showRegistrations && (
        <RegistrationsModal
          competition={selectedCompetition}
          onClose={() => {
            setShowRegistrations(false);
            setSelectedCompetition(null);
          }}
        />
      )}

      {showDetails && (
        <DetailsModal
          competition={selectedCompetition}
          onClose={() => {
            setShowDetails(false);
            setSelectedCompetition(null);
          }}
        />
      )}
    </div>
  );
};
