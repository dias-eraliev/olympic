import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AthleteDetailsModal } from '../components/modals/AthleteDetailsModal';
import { IncidentDetailsModal } from '../components/modals/IncidentDetailsModal';
import {
  Shield,
  AlertTriangle,
  FileText,
  Settings,
  Download,
  Filter,
  Plus,
  Search,
  Calendar,
  UserCheck,
  Flag,
  Eye,
  Edit,
  Ban,
  Play,
  Award,
  Heart,
  BookOpen,
  Activity
} from 'lucide-react';

// Моковые данные для дашборда
const complianceKPIs = [
  {
    id: 'education_completion',
    title: 'Прошли обучение',
    value: 87.3,
    target: 95,
    trend: 'up',
    change: 2.1,
    icon: BookOpen,
    color: 'green',
    urgent: false
  },
  {
    id: 'competition_clearance',
    title: 'Допущены к стартам',
    value: 94.8,
    target: 98,
    trend: 'down',
    change: -1.2,
    icon: Award,
    color: 'yellow',
    urgent: true
  },
  {
    id: 'active_tue',
    title: 'Активные TUE',
    value: 12,
    target: 0,
    trend: 'stable',
    change: 0,
    icon: Heart,
    color: 'blue',
    urgent: false
  },
  {
    id: 'open_incidents',
    title: 'Открытые инциденты',
    value: 3,
    target: 0,
    trend: 'down',
    change: -2,
    icon: AlertTriangle,
    color: 'red',
    urgent: true
  }
];

// Алерты
const criticalAlerts = [
  {
    id: 1,
    type: 'positive_test',
    title: 'Положительная проба',
    athlete: 'Спортсмен #2847',
    club: 'ДЮСШ "Динамо"',
    severity: 'high',
    time: '2 часа назад',
    status: 'investigating'
  },
  {
    id: 2,
    type: 'expired_education',
    title: 'Просрочено обучение',
    athlete: 'Спортсмен #1923',
    club: 'СК "Олимп"',
    severity: 'medium',
    time: '1 день назад',
    status: 'pending'
  },
  {
    id: 3,
    type: 'missing_consent',
    title: 'Отсутствует согласие',
    athlete: 'Спортсмен #3456',
    club: 'ДЮСШ №5',
    severity: 'medium',
    time: '3 дня назад',
    status: 'pending'
  },
  {
    id: 4,
    type: 'coach_check_expired',
    title: 'Истёк бэкграунд-чек',
    athlete: 'Тренер: Иванов И.И.',
    club: 'СК "Барыс"',
    severity: 'high',
    time: '1 неделя назад',
    status: 'overdue'
  }
];

// Данные для таблицы допусков спортсменов
const athleteStatuses = [
  {
    id: 'ATH001',
    name: 'Амиров Д.К.',
    club: 'ДЮСШ "Динамо"',
    level: 'юниор',
    education: { status: 'completed', date: '2024-12-15', score: 95 },
    clearance: 'approved',
    lastTest: '2024-11-20',
    flags: ['none'],
    comments: ''
  },
  {
    id: 'ATH002',
    name: 'Жанова А.С.',
    club: 'СК "Олимп"',
    level: 'взрослый',
    education: { status: 'expired', date: '2024-06-10', score: 88 },
    clearance: 'suspended',
    lastTest: '2024-10-15',
    flags: ['education_expired'],
    comments: 'Требуется переобучение'
  },
  {
    id: 'ATH003',
    name: 'Каримов Н.М.',
    club: 'ДЮСШ №5',
    level: 'юниор',
    education: { status: 'in_progress', date: '2024-12-20', score: 0 },
    clearance: 'pending',
    lastTest: 'Нет данных',
    flags: ['first_time'],
    comments: 'Новый спортсмен'
  },
  {
    id: 'ATH004',
    name: 'Ибрагимова Л.Т.',
    club: 'СК "Барыс"',
    level: 'взрослый',
    education: { status: 'completed', date: '2024-11-30', score: 92 },
    clearance: 'approved',
    lastTest: '2024-12-01',
    flags: ['tue_active'],
    comments: 'Активное TUE до 2025-03-15'
  }
];

// Данные журнала тестирования
const testingData = [
  {
    id: 'TEST001',
    date: '2024-12-01',
    type: 'in_competition',
    athlete: 'Ибрагимова Л.Т.',
    organization: 'NADO Kazakhstan',
    result: 'negative',
    status: 'completed',
    notes: 'Обычное тестирование'
  },
  {
    id: 'TEST002',
    date: '2024-11-28',
    type: 'out_of_competition',
    athlete: 'Спортсмен #2847',
    organization: 'WADA Lab',
    result: 'AAF',
    status: 'investigating',
    notes: 'Обнаружен запрещенный препарат'
  },
  {
    id: 'TEST003',
    date: '2024-11-20',
    type: 'in_competition',
    athlete: 'Амиров Д.К.',
    organization: 'NADO Kazakhstan',
    result: 'negative',
    status: 'completed',
    notes: ''
  }
];

// Данные инцидентов
const incidentData = [
  {
    id: 'INC001',
    date: '2024-12-15',
    category: 'harassment',
    participants: 'Юниор (15 лет)',
    location: 'ДЮСШ "Динамо"',
    officer: 'Петрова М.А.',
    status: 'investigating',
    severity: 'high',
    deadline: '2024-12-30',
    description: 'Жалоба на неподобающее поведение тренера'
  },
  {
    id: 'INC002',
    date: '2024-12-10',
    category: 'bullying',
    participants: 'Юниор (13 лет)',
    location: 'СК "Олимп"',
    officer: 'Сидоров А.В.',
    status: 'in_progress',
    severity: 'medium',
    deadline: '2024-12-25',
    description: 'Конфликт между спортсменами'
  },
  {
    id: 'INC003',
    date: '2024-12-08',
    category: 'safety_violation',
    participants: 'Группа (12-14 лет)',
    location: 'ДЮСШ №5',
    officer: 'Куанышева Д.С.',
    status: 'resolved',
    severity: 'low',
    deadline: '2024-12-15',
    description: 'Нарушение техники безопасности в зале'
  }
];

// Компонент KPI карточки
interface ComplianceKPICardProps {
  kpi: typeof complianceKPIs[0];
  index: number;
}

const ComplianceKPICard: React.FC<ComplianceKPICardProps> = ({ kpi, index }) => {
  const Icon = kpi.icon;
  const progress = kpi.id === 'open_incidents' || kpi.id === 'active_tue' 
    ? 100 - (kpi.value / Math.max(kpi.target, 20)) * 100
    : (kpi.value / kpi.target) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card hover className={`relative overflow-hidden ${kpi.urgent ? 'ring-2 ring-red-200' : ''}`}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg bg-${kpi.color}-100 flex items-center justify-center`}>
              <Icon className={`w-6 h-6 text-${kpi.color}-600`} />
            </div>
            {kpi.urgent && (
              <Badge variant="danger" size="sm">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Требует внимания
              </Badge>
            )}
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">{kpi.title}</h3>
          
          <div className="flex items-end space-x-2 mb-3">
            <span className="text-3xl font-bold text-gray-900">
              {kpi.id.includes('completion') || kpi.id.includes('clearance') 
                ? `${kpi.value.toFixed(1)}%`
                : kpi.value
              }
            </span>
            <span className="text-sm text-gray-500 pb-1">
              / {kpi.id.includes('completion') || kpi.id.includes('clearance') 
                ? `${kpi.target}%`
                : kpi.target
              }
            </span>
          </div>

          <ProgressBar 
            value={Math.min(Math.max(progress, 0), 100)} 
            max={100} 
            color={kpi.urgent ? 'red' : kpi.color as "blue" | "green" | "purple" | "yellow" | "red"} 
            size="sm" 
          />
          
          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
            <span>К целевому показателю</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const AntiDoping: React.FC = () => {
  const [selectedTab, setSelectedTab] = React.useState('dashboard');
  const [selectedFilters, setSelectedFilters] = React.useState({
    period: '1m',
    sport: 'all',
    age: 'all',
    district: 'all',
    clearanceStatus: 'all',
    educationStatus: 'all',
    incidentType: 'all',
    severity: 'all'
  });

  // Modal states
  const [selectedAthlete, setSelectedAthlete] = React.useState<typeof athleteStatuses[0] | null>(null);
  const [selectedIncident, setSelectedIncident] = React.useState<typeof incidentData[0] | null>(null);
  const [isAthleteModalOpen, setIsAthleteModalOpen] = React.useState(false);
  const [isIncidentModalOpen, setIsIncidentModalOpen] = React.useState(false);

  // Handlers
  const handleAthleteClick = (athlete: typeof athleteStatuses[0]) => {
    setSelectedAthlete(athlete);
    setIsAthleteModalOpen(true);
  };

  const handleIncidentClick = (incident: typeof incidentData[0]) => {
    setSelectedIncident(incident);
    setIsIncidentModalOpen(true);
  };

  const handleCloseAthleteModal = () => {
    setIsAthleteModalOpen(false);
    setSelectedAthlete(null);
  };

  const handleCloseIncidentModal = () => {
    setIsIncidentModalOpen(false);
    setSelectedIncident(null);
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return <Badge variant="danger" size="sm">Высокая</Badge>;
      case 'medium':
        return <Badge variant="warning" size="sm">Средняя</Badge>;
      case 'low':
        return <Badge variant="info" size="sm">Низкая</Badge>;
      default:
        return <Badge variant="default" size="sm">Не указана</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
      case 'approved':
      case 'resolved':
        return <Badge variant="success" size="sm">Завершено</Badge>;
      case 'investigating':
      case 'in_progress':
        return <Badge variant="warning" size="sm">В работе</Badge>;
      case 'pending':
        return <Badge variant="info" size="sm">Ожидает</Badge>;
      case 'overdue':
      case 'suspended':
      case 'expired':
        return <Badge variant="danger" size="sm">Просрочено</Badge>;
      case 'AAF':
        return <Badge variant="danger" size="sm">AAF</Badge>;
      case 'negative':
        return <Badge variant="success" size="sm">Отрицательно</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Дашборд', icon: Activity },
    { id: 'antidoping', label: 'Антидопинг', icon: Shield },
    { id: 'safeguarding', label: 'Безопасность', icon: UserCheck },
    { id: 'policies', label: 'Политики', icon: FileText },
    { id: 'audit', label: 'Аудит', icon: Eye }
  ];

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
          <h1 className="text-3xl font-semibold text-gray-900">Антидопинг и Безопасность</h1>
          <p className="text-gray-600 mt-1">Контроль чистоты спорта и безопасной среды</p>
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
            Создать инцидент
          </Button>
        </div>
      </motion.div>

      {/* Tabs Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-8 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <select
                  value={selectedFilters.period}
                  onChange={(e) => setSelectedFilters({...selectedFilters, period: e.target.value})}
                  className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1m">Месяц</option>
                  <option value="3m">3 месяца</option>
                  <option value="6m">6 месяцев</option>
                  <option value="1y">Год</option>
                </select>
              </div>

              <select
                value={selectedFilters.sport}
                onChange={(e) => setSelectedFilters({...selectedFilters, sport: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все виды спорта</option>
                <option value="athletics">Легкая атлетика</option>
                <option value="swimming">Плавание</option>
                <option value="boxing">Бокс</option>
              </select>

              <select
                value={selectedFilters.age}
                onChange={(e) => setSelectedFilters({...selectedFilters, age: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все возраста</option>
                <option value="junior">Юниоры</option>
                <option value="adult">Взрослые</option>
              </select>

              <select
                value={selectedFilters.district}
                onChange={(e) => setSelectedFilters({...selectedFilters, district: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все районы</option>
                <option value="center">Центральный</option>
                <option value="north">Северный</option>
              </select>

              <select
                value={selectedFilters.clearanceStatus}
                onChange={(e) => setSelectedFilters({...selectedFilters, clearanceStatus: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все допуски</option>
                <option value="approved">Допущен</option>
                <option value="suspended">Отстранён</option>
                <option value="pending">Ожидает</option>
              </select>

              <select
                value={selectedFilters.educationStatus}
                onChange={(e) => setSelectedFilters({...selectedFilters, educationStatus: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все обучения</option>
                <option value="completed">Пройдено</option>
                <option value="in_progress">В процессе</option>
                <option value="expired">Просрочено</option>
              </select>

              <select
                value={selectedFilters.incidentType}
                onChange={(e) => setSelectedFilters({...selectedFilters, incidentType: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все инциденты</option>
                <option value="harassment">Домогательства</option>
                <option value="bullying">Буллинг</option>
                <option value="safety_violation">Безопасность</option>
              </select>

              <select
                value={selectedFilters.severity}
                onChange={(e) => setSelectedFilters({...selectedFilters, severity: e.target.value})}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все уровни</option>
                <option value="high">Высокая</option>
                <option value="medium">Средняя</option>
                <option value="low">Низкая</option>
              </select>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Активные фильтры:</span>
                <Badge variant="info" size="sm">
                  {Object.values(selectedFilters).filter(v => v !== 'all').length} применено
                </Badge>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Search className="w-4 h-4 mr-2" />
                  Поиск
                </Button>
                <Button variant="secondary" size="sm">
                  Сбросить фильтры
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Content based on selected tab */}
      {selectedTab === 'dashboard' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceKPIs.map((kpi, index) => (
              <ComplianceKPICard key={kpi.id} kpi={kpi} index={index} />
            ))}
          </div>

          {/* Critical Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Критичные алерты</h3>
                  <Badge variant="danger" size="sm">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    {criticalAlerts.filter(a => a.severity === 'high').length} критичных
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  {criticalAlerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`flex items-center justify-between p-4 rounded-lg border-l-4 ${
                        alert.severity === 'high' ? 'bg-red-50 border-red-500' :
                        alert.severity === 'medium' ? 'bg-yellow-50 border-yellow-500' :
                        'bg-blue-50 border-blue-500'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h4 className="font-medium text-gray-900">{alert.title}</h4>
                          {getSeverityBadge(alert.severity)}
                          {getStatusBadge(alert.status)}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {alert.athlete} • {alert.club}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => {
                          // Найти соответствующего спортсмена или создать моковые данные
                          const mockAthlete = athleteStatuses[0]; // Используем первого для демо
                          handleAthleteClick(mockAthlete);
                        }}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => window.alert('Функция редактирования в разработке')}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}

      {selectedTab === 'antidoping' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Athlete Status Table */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Статусы допуска спортсменов</h3>
                <div className="flex items-center space-x-2">
                  <Button variant="secondary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Назначить обучение
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-3">
                {athleteStatuses.map((athlete) => (
                  <div key={athlete.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{athlete.name}</h4>
                        <p className="text-sm text-gray-600">{athlete.club} • {athlete.level}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(athlete.clearance)}
                        {athlete.flags.includes('education_expired') && (
                          <Badge variant="danger" size="sm">Просрочено</Badge>
                        )}
                        {athlete.flags.includes('tue_active') && (
                          <Badge variant="info" size="sm">TUE</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Обучение:</span> {getStatusBadge(athlete.education.status)}
                        <br />
                        <span className="text-xs">Дата: {athlete.education.date}</span>
                      </div>
                      <div>
                        <span className="font-medium">Последний тест:</span> {athlete.lastTest}
                      </div>
                    </div>
                    
                    {athlete.comments && (
                      <p className="text-xs text-gray-500 mt-2">{athlete.comments}</p>
                    )}
                    
                    <div className="flex items-center space-x-2 mt-3">
                      <Button variant="ghost" size="sm" onClick={() => handleAthleteClick(athlete)}>
                        <Eye className="w-3 h-3 mr-1" />
                        Детали
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-3 h-3 mr-1" />
                        Изменить
                      </Button>
                      {athlete.clearance === 'approved' && (
                        <Button variant="ghost" size="sm">
                          <Ban className="w-3 h-3 mr-1" />
                          Приостановить
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Testing Journal */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Журнал тестирования</h3>
                <Button variant="secondary" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Зарегистрировать тест
                </Button>
              </div>
              
              <div className="space-y-3">
                {testingData.map((test) => (
                  <div key={test.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{test.athlete}</h4>
                        <p className="text-sm text-gray-600">{test.date} • {test.organization}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(test.result)}
                        <Badge variant={test.type === 'in_competition' ? 'info' : 'default'} size="sm">
                          {test.type === 'in_competition' ? 'Соревн.' : 'Вне соревн.'}
                        </Badge>
                      </div>
                    </div>
                    
                    {test.notes && (
                      <p className="text-sm text-gray-600 mb-2">{test.notes}</p>
                    )}
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-3 h-3 mr-1" />
                        Детали
                      </Button>
                      {test.result === 'AAF' && (
                        <Button variant="ghost" size="sm">
                          <Flag className="w-3 h-3 mr-1" />
                          Эскалировать
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {selectedTab === 'safeguarding' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Журнал инцидентов</h3>
                <div className="flex items-center space-x-2">
                  <Button variant="secondary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Создать кейс
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                {incidentData.map((incident) => (
                  <div key={incident.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">#{incident.id}</h4>
                        <p className="text-sm text-gray-600">{incident.date} • {incident.location}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getSeverityBadge(incident.severity)}
                        {getStatusBadge(incident.status)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Категория:</span>
                        <br />
                        <Badge variant="default" size="sm">
                          {incident.category === 'harassment' ? 'Домогательства' :
                           incident.category === 'bullying' ? 'Буллинг' :
                           incident.category === 'safety_violation' ? 'Безопасность' :
                           incident.category}
                        </Badge>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Ответственный:</span>
                        <br />
                        <span className="text-gray-600">{incident.officer}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Дедлайн:</span>
                        <br />
                        <span className={`text-sm ${
                          new Date(incident.deadline) < new Date() ? 'text-red-600 font-medium' : 'text-gray-600'
                        }`}>
                          {incident.deadline}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{incident.description}</p>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleIncidentClick(incident)}>
                        <Eye className="w-3 h-3 mr-1" />
                        Открыть кейс
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-3 h-3 mr-1" />
                        Изменить статус
                      </Button>
                      {incident.status === 'investigating' && (
                        <Button variant="ghost" size="sm">
                          <Flag className="w-3 h-3 mr-1" />
                          Эскалировать
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {selectedTab === 'policies' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Политики и документы</h3>
                <Button variant="secondary" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Добавить документ
                </Button>
              </div>
              
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Реестр документов</h3>
                <p className="text-gray-600 mb-4">
                  Здесь будет реестр антидопинговых политик, кодексов поведения и процедур
                </p>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Создать первый документ
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {selectedTab === 'audit' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Журнал аудита</h3>
                <Button variant="secondary" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Экспорт логов
                </Button>
              </div>
              
              <div className="text-center py-12">
                <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Аудит и логи действий</h3>
                <p className="text-gray-600 mb-4">
                  Полный журнал всех действий пользователей и изменений в системе
                </p>
                <Button>
                  <Play className="w-4 h-4 mr-2" />
                  Начать аудит
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Modal Windows */}
      <AthleteDetailsModal
        isOpen={isAthleteModalOpen}
        onClose={handleCloseAthleteModal}
        athlete={selectedAthlete}
      />

      <IncidentDetailsModal
        isOpen={isIncidentModalOpen}
        onClose={handleCloseIncidentModal}
        incident={selectedIncident}
      />
    </div>
  );
};
