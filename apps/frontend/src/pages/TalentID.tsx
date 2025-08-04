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
  Users, 
  Star, 
  TrendingUp, 
  Play,
  Calendar,
  MapPin,
  Award,
  Eye,
  UserCheck,
  UserX,
  Clock,
  Video,
  FileVideo,
  Target,
  Zap,
  Activity,
  Plus,
  Search,
  X,
  CheckCircle,
  AlertCircle,
  XCircle,
  UserPlus,
  Download,
  Upload
} from 'lucide-react';
import { mockTalentCandidates, mockDistricts } from '../data/mockData';
import type { TalentCandidate } from '../types';

// Mock данные для видео-анализа
const mockVideoAnalysis = {
  speedTest: { score: 8.5, details: 'Хорошая техника стартового разгона' },
  jumpTest: { score: 9.2, details: 'Отличная взрывная сила ног' },
  coordinationTest: { score: 7.8, details: 'Требует доработка равновесия' },
  flexibilityTest: { score: 6.5, details: 'Низкая гибкость, нужна растяжка' }
};

const mockTalentDays = [
  { id: '1', date: new Date('2024-08-15'), location: 'СК "Жайык"', participants: 24, status: 'upcoming' },
  { id: '2', date: new Date('2024-08-22'), location: 'ДЮСШ №1', participants: 18, status: 'upcoming' },
  { id: '3', date: new Date('2024-07-25'), location: 'Центр тестирования №1', participants: 32, status: 'completed' }
];

const mockScoreHistory = [
  { name: 'Июнь', value: 85.2 },
  { name: 'Июль', value: 87.8 },
  { name: 'Авг', value: 89.5 }
];

interface CandidateCardProps {
  candidate: TalentCandidate;
  onViewVideo: (candidate: TalentCandidate) => void;
  onViewProfile: (candidate: TalentCandidate) => void;
  onApprove: (candidate: TalentCandidate) => void;
  onReject: (candidate: TalentCandidate) => void;
  index: number;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ 
  candidate, 
  onViewVideo, 
  onViewProfile, 
  onApprove, 
  onReject, 
  index 
}) => {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'enrolled': return 'success';
      case 'invited': return 'info';
      case 'testing': return 'warning';
      case 'rejected': return 'danger';
      case 'new': return 'default';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'enrolled': return 'Зачислен';
      case 'invited': return 'Приглашен';
      case 'testing': return 'Тестирование';
      case 'rejected': return 'Отклонен';
      case 'new': return 'Новый';
      default: return status;
    }
  };

  const getVideoStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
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
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {candidate.athlete.firstName} {candidate.athlete.lastName}
              </h3>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {candidate.athlete.district} • {calculateAge(candidate.athlete.dateOfBirth)} лет
              </div>
              <p className="text-sm text-gray-600">{candidate.athlete.school}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={getStatusVariant(candidate.status)} size="sm">
                {getStatusText(candidate.status)}
              </Badge>
            </div>
          </div>

          {/* Scores Grid */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Target className="w-4 h-4 text-purple-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">TS</span>
              </div>
              <p className={`text-lg font-semibold ${getScoreColor(candidate.scores.ts)}`}>
                {candidate.scores.ts.toFixed(1)}
              </p>
            </div>
            
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Zap className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">SAS</span>
              </div>
              <p className={`text-lg font-semibold ${getScoreColor(candidate.scores.sas)}`}>
                {candidate.scores.sas.toFixed(1)}
              </p>
            </div>

            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs font-medium text-gray-600">PGI</span>
              </div>
              <p className={`text-lg font-semibold ${getScoreColor(candidate.scores.pgi)}`}>
                {candidate.scores.pgi.toFixed(1)}
              </p>
            </div>
          </div>

          {/* Video Status */}
          {candidate.videoUrl && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FileVideo className="w-4 h-4 text-gray-500 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Видео-тест</span>
                </div>
                <div className="flex items-center space-x-2">
                  {getVideoStatusIcon(candidate.videoStatus)}
                  <span className="text-xs text-gray-600">
                    {candidate.videoStatus === 'approved' ? 'Одобрено' :
                     candidate.videoStatus === 'rejected' ? 'Отклонено' : 'На проверке'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Recommended Sports */}
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Рекомендуемые виды спорта:</p>
            <div className="flex flex-wrap gap-1">
              {candidate.recommendedSports.slice(0, 3).map((sport, idx) => (
                <Badge key={idx} variant="info" size="sm">
                  {sport === 'boxing' ? 'Бокс' :
                   sport === 'wrestling' ? 'Борьба' :
                   sport === 'athletics' ? 'Легкая атлетика' :
                   sport === 'swimming' ? 'Плавание' :
                   sport === 'football' ? 'Футбол' :
                   sport === 'basketball' ? 'Баскетбол' :
                   sport === 'volleyball' ? 'Волейбол' :
                   sport === 'tennis' ? 'Теннис' :
                   sport === 'gymnastics' ? 'Гимнастика' :
                   sport}
                </Badge>
              ))}
              {candidate.recommendedSports.length > 3 && (
                <Badge variant="default" size="sm">
                  +{candidate.recommendedSports.length - 3}
                </Badge>
              )}
            </div>
          </div>

          {/* Talent Day Status */}
          {candidate.talentDayInvited && (
            <div className="mb-4 p-2 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 text-blue-500 mr-2" />
                <span className="text-sm text-blue-700 font-medium">Приглашен на Talent Day</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-2">
            {candidate.videoUrl && (
              <Button variant="ghost" size="sm" onClick={() => onViewVideo(candidate)} className="flex-1">
                <Video className="w-4 h-4 mr-2" />
                Видео
              </Button>
            )}
            <Button variant="secondary" size="sm" onClick={() => onViewProfile(candidate)}>
              <Eye className="w-4 h-4 mr-2" />
              Профиль
            </Button>
            {candidate.status === 'testing' && (
              <>
                <Button variant="primary" size="sm" onClick={() => onApprove(candidate)}>
                  <UserCheck className="w-4 h-4" />
                </Button>
                <Button variant="danger" size="sm" onClick={() => onReject(candidate)}>
                  <UserX className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Video Modal Component
const VideoModal: React.FC<{
  candidate: TalentCandidate | null;
  onClose: () => void;
}> = ({ candidate, onClose }) => {
  if (!candidate) return null;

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
                <h2 className="text-2xl font-semibold text-gray-900">Видео-анализ</h2>
                <p className="text-gray-600">{candidate.athlete.firstName} {candidate.athlete.lastName}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Video Player */}
              <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video">
                <div className="h-full flex items-center justify-center text-white">
                  <div className="text-center">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg mb-2">Видео-тест</p>
                    <p className="text-sm opacity-75">Дата: {candidate.testDate.toLocaleDateString('ru-RU')}</p>
                  </div>
                </div>
              </div>

              {/* Video Analysis */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Автоматический анализ</h3>
                
                {Object.entries(mockVideoAnalysis).map(([key, analysis]) => (
                  <div key={key} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">
                        {key === 'speedTest' ? 'Тест скорости' :
                         key === 'jumpTest' ? 'Тест прыжка' :
                         key === 'coordinationTest' ? 'Тест координации' :
                         'Тест гибкости'}
                      </h4>
                      <Badge 
                        variant={analysis.score >= 8 ? 'success' : analysis.score >= 6 ? 'warning' : 'danger'}
                        size="sm"
                      >
                        {analysis.score}/10
                      </Badge>
                    </div>
                    <ProgressBar
                      value={analysis.score * 10}
                      max={100}
                      color={analysis.score >= 8 ? 'green' : analysis.score >= 6 ? 'yellow' : 'red'}
                      size="sm"
                    />
                    <p className="text-sm text-gray-600 mt-2">{analysis.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button variant="danger">
                <UserX className="w-4 h-4 mr-2" />
                Отклонить
              </Button>
              <Button variant="primary">
                <UserCheck className="w-4 h-4 mr-2" />
                Одобрить
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// Profile Modal Component
const ProfileModal: React.FC<{
  candidate: TalentCandidate | null;
  onClose: () => void;
}> = ({ candidate, onClose }) => {
  if (!candidate) return null;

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
                <h2 className="text-2xl font-semibold text-gray-900">
                  {candidate.athlete.firstName} {candidate.athlete.lastName}
                </h2>
                <p className="text-gray-600">Детальный профиль кандидата</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Score History Chart */}
              <Card>
                <CardContent className="p-6">
                  <LineChart
                    data={mockScoreHistory}
                    title="Динамика скорингов"
                    color="#8B5CF6"
                    height={250}
                  />
                </CardContent>
              </Card>

              {/* Athlete Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Информация о спортсмене</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Возраст:</span>
                      <span className="font-medium">{new Date().getFullYear() - candidate.athlete.dateOfBirth.getFullYear()} лет</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Пол:</span>
                      <span className="font-medium">{candidate.athlete.gender === 'male' ? 'Мужской' : 'Женский'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Школа:</span>
                      <span className="font-medium">{candidate.athlete.school}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Район:</span>
                      <span className="font-medium">{candidate.athlete.district}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Дата тестирования:</span>
                      <span className="font-medium">{candidate.testDate.toLocaleDateString('ru-RU')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recommended Sports */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Рекомендуемые виды спорта</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {candidate.recommendedSports.map((sport, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg text-center">
                      <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                      <h4 className="font-medium text-gray-900">
                        {sport === 'boxing' ? 'Бокс' :
                         sport === 'wrestling' ? 'Борьба' :
                         sport === 'athletics' ? 'Легкая атлетика' :
                         sport === 'swimming' ? 'Плавание' :
                         sport === 'football' ? 'Футбол' :
                         sport === 'basketball' ? 'Баскетбол' :
                         sport === 'volleyball' ? 'Волейбол' :
                         sport === 'tennis' ? 'Теннис' :
                         sport === 'gymnastics' ? 'Гимнастика' :
                         sport}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Соответствие: {(candidate.scores.sas + Math.random() * 10).toFixed(1)}%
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
                <UserPlus className="w-4 h-4 mr-2" />
                Пригласить на Talent Day
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const TalentID: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedDistrict, setSelectedDistrict] = React.useState<string>('all');
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all');
  const [selectedCandidate, setSelectedCandidate] = React.useState<TalentCandidate | null>(null);
  const [showVideo, setShowVideo] = React.useState(false);
  const [showProfile, setShowProfile] = React.useState(false);

  const filteredCandidates = mockTalentCandidates.filter(candidate => {
    const matchesSearch = candidate.athlete.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.athlete.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.athlete.school.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = selectedDistrict === 'all' || candidate.athlete.district === selectedDistrict;
    const matchesStatus = selectedStatus === 'all' || candidate.status === selectedStatus;
    return matchesSearch && matchesDistrict && matchesStatus;
  });

  // Statistics
  const totalCandidates = mockTalentCandidates.length;
  const newCandidates = mockTalentCandidates.filter(c => c.status === 'new').length;
  const testingCandidates = mockTalentCandidates.filter(c => c.status === 'testing').length;
  const enrolledCandidates = mockTalentCandidates.filter(c => c.status === 'enrolled').length;
  const avgTS = mockTalentCandidates.reduce((sum, c) => sum + c.scores.ts, 0) / totalCandidates;

  // Chart data
  const statusData = [
    { name: 'Новые', value: mockTalentCandidates.filter(c => c.status === 'new').length, color: '#6B7280' },
    { name: 'Тестирование', value: mockTalentCandidates.filter(c => c.status === 'testing').length, color: '#F59E0B' },
    { name: 'Приглашены', value: mockTalentCandidates.filter(c => c.status === 'invited').length, color: '#3B82F6' },
    { name: 'Зачислены', value: mockTalentCandidates.filter(c => c.status === 'enrolled').length, color: '#10B981' },
    { name: 'Отклонены', value: mockTalentCandidates.filter(c => c.status === 'rejected').length, color: '#EF4444' }
  ];

  const districtData = mockDistricts.map(district => ({
    name: district.name,
    value: mockTalentCandidates.filter(c => c.athlete.district === district.name).length
  }));

  const handleViewVideo = (candidate: TalentCandidate) => {
    setSelectedCandidate(candidate);
    setShowVideo(true);
  };

  const handleViewProfile = (candidate: TalentCandidate) => {
    setSelectedCandidate(candidate);
    setShowProfile(true);
  };

  const handleApprove = (candidate: TalentCandidate) => {
    // В реальном приложении здесь бы был API-вызов
    console.log('Approved:', candidate.athlete.firstName, candidate.athlete.lastName);
  };

  const handleReject = (candidate: TalentCandidate) => {
    // В реальном приложении здесь бы был API-вызов
    console.log('Rejected:', candidate.athlete.firstName, candidate.athlete.lastName);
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
          <h1 className="text-3xl font-semibold text-gray-900">Talent ID (Отбор талантов)</h1>
          <p className="text-gray-600 mt-1">Система идентификации и отбора спортивных талантов</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="secondary">
            <Upload className="w-4 h-4 mr-2" />
            Импорт
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Добавить кандидата
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {totalCandidates}
              </motion.p>
              <p className="text-sm text-gray-600">Всего кандидатов</p>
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
              <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {newCandidates}
              </motion.p>
              <p className="text-sm text-gray-600">Новые</p>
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
              <Activity className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {testingCandidates}
              </motion.p>
              <p className="text-sm text-gray-600">На тестировании</p>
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
              <UserCheck className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {enrolledCandidates}
              </motion.p>
              <p className="text-sm text-gray-600">Зачислено</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {avgTS.toFixed(1)}
              </motion.p>
              <p className="text-sm text-gray-600">Средний TS</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <DonutChart
                data={statusData}
                title="Статус кандидатов"
                centerText="кандидатов"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <BarChart
                data={districtData}
                title="Кандидаты по районам"
                color="#8B5CF6"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Talent Days */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Talent Days</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockTalentDays.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className={`p-4 rounded-lg border-2 ${
                    event.status === 'upcoming' ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={event.status === 'upcoming' ? 'info' : 'default'} size="sm">
                      {event.status === 'upcoming' ? 'Предстоящий' : 'Завершен'}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {event.participants} участников
                    </span>
                  </div>
                  <h4 className="font-medium text-gray-900 mb-1">{event.location}</h4>
                  <p className="text-sm text-gray-600">
                    {event.date.toLocaleDateString('ru-RU', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по имени, фамилии или школе..."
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
                  <option key={district.id} value={district.name}>{district.name}</option>
                ))}
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все статусы</option>
                <option value="new">Новые</option>
                <option value="testing">Тестирование</option>
                <option value="invited">Приглашены</option>
                <option value="enrolled">Зачислены</option>
                <option value="rejected">Отклонены</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Candidates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCandidates.map((candidate, index) => (
          <CandidateCard
            key={candidate.athleteId}
            candidate={candidate}
            onViewVideo={handleViewVideo}
            onViewProfile={handleViewProfile}
            onApprove={handleApprove}
            onReject={handleReject}
            index={index}
          />
        ))}
      </div>

      {filteredCandidates.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-12"
        >
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Кандидаты не найдены</h3>
          <p className="text-gray-600">Попробуйте изменить параметры поиска</p>
        </motion.div>
      )}

      {/* Modals */}
      {showVideo && (
        <VideoModal
          candidate={selectedCandidate}
          onClose={() => {
            setShowVideo(false);
            setSelectedCandidate(null);
          }}
        />
      )}

      {showProfile && (
        <ProfileModal
          candidate={selectedCandidate}
          onClose={() => {
            setShowProfile(false);
            setSelectedCandidate(null);
          }}
        />
      )}
    </div>
  );
};
