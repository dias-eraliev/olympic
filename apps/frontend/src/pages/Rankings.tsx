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
  Medal, 
  Star, 
  User,
  Calendar,
  MapPin,
  Award,
  Users,
  Search,
  X,
  Eye,
  Download,
  Crown,
  Activity,
  Weight,
  Ruler,
  GraduationCap,
  Building
} from 'lucide-react';
import { mockAthletes } from '../data/mockData';
import type { Athlete } from '../types';

// Олимпийские виды спорта с категориями
const olympicSports = [
  { id: 'athletics', name: 'Легкая атлетика', category: 'Летние', color: '#F59E0B' },
  { id: 'swimming', name: 'Плавание', category: 'Летние', color: '#3B82F6' },
  { id: 'gymnastics', name: 'Гимнастика', category: 'Летние', color: '#8B5CF6' },
  { id: 'boxing', name: 'Бокс', category: 'Летние', color: '#EF4444' },
  { id: 'wrestling', name: 'Борьба', category: 'Летние', color: '#DC2626' },
  { id: 'judo', name: 'Дзюдо', category: 'Летние', color: '#059669' },
  { id: 'taekwondo', name: 'Таэквондо', category: 'Летние', color: '#7C3AED' },
  { id: 'weightlifting', name: 'Тяжелая атлетика', category: 'Летние', color: '#92400E' },
  { id: 'tennis', name: 'Теннис', category: 'Летние', color: '#16A34A' },
  { id: 'badminton', name: 'Бадминтон', category: 'Летние', color: '#CA8A04' },
  { id: 'volleyball', name: 'Волейбол', category: 'Летние', color: '#0891B2' },
  { id: 'basketball', name: 'Баскетбол', category: 'Летние', color: '#EA580C' },
  { id: 'football', name: 'Футбол', category: 'Летние', color: '#65A30D' },
  { id: 'handball', name: 'Гандбол', category: 'Летние', color: '#7C2D12' },
  { id: 'hockey', name: 'Хоккей', category: 'Зимние', color: '#1E40AF' },
  { id: 'cycling', name: 'Велоспорт', category: 'Летние', color: '#B45309' },
  { id: 'rowing', name: 'Гребля', category: 'Летние', color: '#166534' },
  { id: 'archery', name: 'Стрельба из лука', category: 'Летние', color: '#9333EA' },
  { id: 'shooting', name: 'Пулевая стрельба', category: 'Летние', color: '#374151' },
  { id: 'fencing', name: 'Фехтование', category: 'Летние', color: '#6B21A8' },
  { id: 'equestrian', name: 'Конный спорт', category: 'Летние', color: '#92400E' },
  { id: 'triathlon', name: 'Триатлон', category: 'Летние', color: '#059669' },
  { id: 'modern_pentathlon', name: 'Современное пятиборье', category: 'Летние', color: '#7C2D12' },
  { id: 'sailing', name: 'Парусный спорт', category: 'Летние', color: '#0369A1' },
  { id: 'canoe', name: 'Гребля на байдарках', category: 'Летние', color: '#15803D' }
];

// Возрастные категории
const ageCategories = [
  { id: 'u12', name: 'До 12 лет', minAge: 8, maxAge: 12 },
  { id: 'u14', name: 'До 14 лет', minAge: 12, maxAge: 14 },
  { id: 'u16', name: 'До 16 лет', minAge: 14, maxAge: 16 },
  { id: 'u18', name: 'До 18 лет', minAge: 16, maxAge: 18 },
  { id: 'junior', name: 'Юниоры', minAge: 18, maxAge: 23 },
  { id: 'senior', name: 'Взрослые', minAge: 23, maxAge: 40 }
];

// Весовые категории для единоборств
const weightCategories = {
  boxing: {
    male: [
      { id: 'flyweight', name: 'Наилегчайший', maxWeight: 51 },
      { id: 'bantamweight', name: 'Легчайший', maxWeight: 54 },
      { id: 'featherweight', name: 'Легкий', maxWeight: 57 },
      { id: 'lightweight', name: 'Полулегкий', maxWeight: 60 },
      { id: 'welterweight', name: 'Полусредний', maxWeight: 64 },
      { id: 'middleweight', name: 'Средний', maxWeight: 69 },
      { id: 'lightheavy', name: 'Полутяжелый', maxWeight: 75 },
      { id: 'heavyweight', name: 'Тяжелый', maxWeight: 81 },
      { id: 'superheavy', name: 'Супертяжелый', maxWeight: 91 },
      { id: 'unlimited', name: 'Свыше 91кг', maxWeight: 999 }
    ],
    female: [
      { id: 'flyweight', name: 'Наилегчайший', maxWeight: 48 },
      { id: 'bantamweight', name: 'Легчайший', maxWeight: 51 },
      { id: 'featherweight', name: 'Легкий', maxWeight: 54 },
      { id: 'lightweight', name: 'Полулегкий', maxWeight: 57 },
      { id: 'welterweight', name: 'Полусредний', maxWeight: 60 },
      { id: 'middleweight', name: 'Средний', maxWeight: 64 },
      { id: 'lightheavy', name: 'Полутяжелый', maxWeight: 69 },
      { id: 'heavyweight', name: 'Тяжелый', maxWeight: 75 }
    ]
  }
};

// Функция для получения возраста спортсмена
const getAge = (birthDate: Date): number => {
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1;
  }
  return age;
};

// Функция для определения возрастной категории
const getAgeCategory = (age: number) => {
  return ageCategories.find(cat => age >= cat.minAge && age <= cat.maxAge) || ageCategories[0];
};

// Функция для определения весовой категории
const getWeightCategory = (sport: string, gender: 'male' | 'female', weight?: number) => {
  if (!weight || !weightCategories[sport as keyof typeof weightCategories]) return null;
  
  const categories = weightCategories[sport as keyof typeof weightCategories][gender];
  return categories.find(cat => weight <= cat.maxWeight) || categories[categories.length - 1];
};

// Функция для получения названия вида спорта
const getSportName = (sportId: string) => {
  return olympicSports.find(s => s.id === sportId)?.name || sportId;
};

// Компонент карточки спортсмена в рейтинге
interface RankingCardProps {
  athlete: Athlete;
  rank: number;
  onViewProfile: (athlete: Athlete) => void;
  index: number;
}

const RankingCard: React.FC<RankingCardProps> = ({ athlete, rank, onViewProfile, index }) => {
  const age = getAge(athlete.dateOfBirth);
  const ageCategory = getAgeCategory(age);
  const sport = athlete.sports[0];
  const weightCategory = getWeightCategory(sport, athlete.gender, athlete.weight);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Medal className="w-5 h-5 text-orange-600" />;
      default: return <span className="font-semibold text-gray-600">#{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3: return 'bg-gradient-to-r from-orange-400 to-orange-600';
      default: return 'bg-gradient-to-r from-blue-500 to-blue-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      <Card className="relative overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer">
        {/* Rank Badge */}
        <div className={`absolute top-0 left-0 w-16 h-16 ${getRankColor(rank)} rounded-br-3xl flex items-center justify-center`}>
          {getRankIcon(rank)}
        </div>
        
        <CardContent className="p-6 pl-20">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {athlete.firstName} {athlete.lastName}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary">
                  {getSportName(sport)}
                </Badge>
                <Badge variant="default">
                  {ageCategory.name} ({age} лет)
                </Badge>
                {weightCategory && (
                  <Badge variant="secondary">
                    {weightCategory.name} ({athlete.weight}кг)
                  </Badge>
                )}
              </div>

              <div className="space-y-1 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Building className="w-4 h-4 mr-2" />
                  {athlete.club || 'Без клуба'}
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {athlete.district}
                </div>
                {athlete.personalBest && (
                  <div className="flex items-center">
                    <Trophy className="w-4 h-4 mr-2" />
                    {athlete.personalBest}
                  </div>
                )}
              </div>

              {/* Scores */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{athlete.scores.ts.toFixed(1)}</div>
                  <div className="text-xs text-gray-500">TS</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{athlete.scores.sas.toFixed(1)}</div>
                  <div className="text-xs text-gray-500">SAS</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{athlete.scores.pgi.toFixed(1)}</div>
                  <div className="text-xs text-gray-500">PGI</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-2">
              <Badge variant={rank <= 3 ? 'destructive' : rank <= 10 ? 'secondary' : 'default'}>
                {rank <= 3 ? 'Медаль' : rank <= 10 ? 'Топ-10' : 'Участник'}
              </Badge>
              
              <Button variant="ghost" size="sm" onClick={() => onViewProfile(athlete)}>
                <Eye className="w-4 h-4 mr-2" />
                Профиль
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Модальное окно личного дела спортсмена
const AthleteProfileModal: React.FC<{
  athlete: Athlete | null;
  onClose: () => void;
}> = ({ athlete, onClose }) => {
  if (!athlete) return null;

  const age = getAge(athlete.dateOfBirth);
  const ageCategory = getAgeCategory(age);
  const sport = athlete.sports[0];
  const weightCategory = getWeightCategory(sport, athlete.gender, athlete.weight);

  // Mock данные для графиков прогресса
  const progressData = [
    { name: 'Янв', value: athlete.scores.ts - 5 },
    { name: 'Фев', value: athlete.scores.ts - 3 },
    { name: 'Мар', value: athlete.scores.ts - 1 },
    { name: 'Апр', value: athlete.scores.ts + 1 },
    { name: 'Май', value: athlete.scores.ts + 2 },
    { name: 'Июн', value: athlete.scores.ts },
  ];

  const testResults = [
    { test: 'Бег 30м', result: '4.2 сек', norm: '4.5 сек', status: 'excellent' },
    { test: 'Прыжок в длину', result: '2.1 м', norm: '1.9 м', status: 'excellent' },
    { test: 'Подтягивания', result: '12 раз', norm: '8 раз', status: 'good' },
    { test: 'Гибкость', result: '+15 см', norm: '+10 см', status: 'excellent' },
    { test: 'Координация', result: '8.5 сек', norm: '9.0 сек', status: 'good' }
  ];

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
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {athlete.firstName.charAt(0)}{athlete.lastName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-3xl font-semibold text-gray-900">
                    {athlete.firstName} {athlete.lastName}
                  </h2>
                  <div className="flex items-center space-x-4 mt-1">
                    <Badge variant="info">
                      {getSportName(sport)}
                    </Badge>
                    <Badge variant="default">
                      {ageCategory.name} ({age} лет)
                    </Badge>
                    {weightCategory && (
                      <Badge variant="info">
                        {weightCategory.name}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Основная информация */}
              <div className="lg:col-span-1">
                <Card className="mb-6">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Основная информация</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-3 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-600">Дата рождения</div>
                          <div className="font-medium">{athlete.dateOfBirth.toLocaleDateString('ru-RU')}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-3 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-600">Пол</div>
                          <div className="font-medium">{athlete.gender === 'male' ? 'Мужской' : 'Женский'}</div>
                        </div>
                      </div>

                      {athlete.height && (
                        <div className="flex items-center">
                          <Ruler className="w-4 h-4 mr-3 text-gray-400" />
                          <div>
                            <div className="text-sm text-gray-600">Рост</div>
                            <div className="font-medium">{athlete.height} см</div>
                          </div>
                        </div>
                      )}

                      {athlete.weight && (
                        <div className="flex items-center">
                          <Weight className="w-4 h-4 mr-3 text-gray-400" />
                          <div>
                            <div className="text-sm text-gray-600">Вес</div>
                            <div className="font-medium">{athlete.weight} кг</div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center">
                        <GraduationCap className="w-4 h-4 mr-3 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-600">Школа</div>
                          <div className="font-medium">{athlete.school}</div>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-3 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-600">Клуб</div>
                          <div className="font-medium">{athlete.club || 'Не указан'}</div>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-3 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-600">Район</div>
                          <div className="font-medium">{athlete.district}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Достижения */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Достижения</h3>
                    <div className="space-y-3">
                      {athlete.personalBest && (
                        <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
                          <Trophy className="w-5 h-5 text-yellow-600 mr-3" />
                          <div>
                            <div className="font-medium text-yellow-900">Лучший результат</div>
                            <div className="text-sm text-yellow-700">{athlete.personalBest}</div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                        <Star className="w-5 h-5 text-blue-600 mr-3" />
                        <div>
                          <div className="font-medium text-blue-900">Статус</div>
                          <div className="text-sm text-blue-700">
                            {athlete.status === 'active' ? 'Активный спортсмен' : athlete.status}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center p-3 bg-green-50 rounded-lg">
                        <Award className="w-5 h-5 text-green-600 mr-3" />
                        <div>
                          <div className="font-medium text-green-900">Уровень подготовки</div>
                          <div className="text-sm text-green-700">
                            {athlete.scores.ts >= 90 ? 'Высокий' : 
                             athlete.scores.ts >= 80 ? 'Средний' : 'Начальный'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Графики и результаты */}
              <div className="lg:col-span-2 space-y-6">
                {/* Скоринги */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">{athlete.scores.ts.toFixed(1)}</div>
                      <div className="text-sm text-gray-600 mb-2">Talent Score</div>
                      <ProgressBar 
                        value={athlete.scores.ts} 
                        max={100} 
                        color="blue" 
                        size="sm" 
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">{athlete.scores.sas.toFixed(1)}</div>
                      <div className="text-sm text-gray-600 mb-2">Sport Affinity</div>
                      <ProgressBar 
                        value={athlete.scores.sas} 
                        max={100} 
                        color="green" 
                        size="sm" 
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">{athlete.scores.pgi.toFixed(1)}</div>
                      <div className="text-sm text-gray-600 mb-2">Growth Potential</div>
                      <ProgressBar 
                        value={athlete.scores.pgi} 
                        max={100} 
                        color="purple" 
                        size="sm" 
                      />
                    </CardContent>
                  </Card>
                </div>

                {/* График прогресса */}
                <Card>
                  <CardContent className="p-6">
                    <LineChart
                      data={progressData}
                      title="Динамика Talent Score (6 месяцев)"
                      color="#3B82F6"
                      height={300}
                    />
                  </CardContent>
                </Card>

                {/* Результаты тестов */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Результаты тестирования</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4">Тест</th>
                            <th className="text-left py-3 px-4">Результат</th>
                            <th className="text-left py-3 px-4">Норма</th>
                            <th className="text-left py-3 px-4">Оценка</th>
                          </tr>
                        </thead>
                        <tbody>
                          {testResults.map((test, index) => (
                            <tr key={index} className="border-b border-gray-100">
                              <td className="py-3 px-4 font-medium">{test.test}</td>
                              <td className="py-3 px-4">{test.result}</td>
                              <td className="py-3 px-4 text-gray-600">{test.norm}</td>
                              <td className="py-3 px-4">
                                <Badge 
                                  variant={test.status === 'excellent' ? 'success' : 'warning'}
                                  size="sm"
                                >
                                  {test.status === 'excellent' ? 'Отлично' : 'Хорошо'}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
              <Button variant="secondary" onClick={onClose}>
                Закрыть
              </Button>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Скачать профиль
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const Rankings: React.FC = () => {
  const [selectedSport, setSelectedSport] = React.useState<string>('all');
  const [selectedGender, setSelectedGender] = React.useState<string>('all');
  const [selectedAge, setSelectedAge] = React.useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = React.useState<string>('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedAthlete, setSelectedAthlete] = React.useState<Athlete | null>(null);
  const [showProfile, setShowProfile] = React.useState(false);

  // Фильтрация и сортировка спортсменов
  const filteredAthletes = React.useMemo(() => {
    const filtered = mockAthletes.filter(athlete => {
      const age = getAge(athlete.dateOfBirth);
      const ageCategory = getAgeCategory(age);
      
      const matchesSearch = 
        athlete.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        athlete.lastName.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSport = selectedSport === 'all' || athlete.sports.includes(selectedSport);
      const matchesGender = selectedGender === 'all' || athlete.gender === selectedGender;
      const matchesAge = selectedAge === 'all' || ageCategory.id === selectedAge;
      const matchesDistrict = selectedDistrict === 'all' || athlete.district === selectedDistrict;

      return matchesSearch && matchesSport && matchesGender && matchesAge && matchesDistrict;
    });

    // Сортировка по TS баллам (по убыванию)
    return filtered.sort((a, b) => b.scores.ts - a.scores.ts);
  }, [selectedSport, selectedGender, selectedAge, selectedDistrict, searchTerm]);

  // Статистика
  const totalAthletes = mockAthletes.length;
  const topPerformers = filteredAthletes.filter(a => a.scores.ts >= 90).length;
  const uniqueSports = [...new Set(mockAthletes.flatMap(a => a.sports))].length;
  const averageTS = filteredAthletes.reduce((sum, a) => sum + a.scores.ts, 0) / filteredAthletes.length || 0;

  // Данные для графиков
  const sportDistribution = olympicSports.map(sport => ({
    name: sport.name,
    value: mockAthletes.filter(a => a.sports.includes(sport.id)).length,
    color: sport.color
  })).filter(s => s.value > 0);

  const genderDistribution = [
    { name: 'Мужчины', value: mockAthletes.filter(a => a.gender === 'male').length },
    { name: 'Женщины', value: mockAthletes.filter(a => a.gender === 'female').length }
  ];

  const ageDistribution = ageCategories.map(cat => ({
    name: cat.name,
    value: mockAthletes.filter(a => {
      const age = getAge(a.dateOfBirth);
      return age >= cat.minAge && age <= cat.maxAge;
    }).length
  })).filter(a => a.value > 0);

  // Уникальные районы
  const districts = [...new Set(mockAthletes.map(a => a.district))];

  const handleViewProfile = (athlete: Athlete) => {
    setSelectedAthlete(athlete);
    setShowProfile(true);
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
          <h1 className="text-3xl font-semibold text-gray-900">Рейтинги спортсменов</h1>
          <p className="text-gray-600 mt-1">Единый рейтинг по всем олимпийским видам спорта</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Экспорт рейтинга
          </Button>
          <Button>
            <Users className="w-4 h-4 mr-2" />
            Отбор в сборные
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
              <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {totalAthletes}
              </motion.p>
              <p className="text-sm text-gray-600">Всего спортсменов</p>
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
              <Crown className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {topPerformers}
              </motion.p>
              <p className="text-sm text-gray-600">Топ-таланты (TS≥90)</p>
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
              <Trophy className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {uniqueSports}
              </motion.p>
              <p className="text-sm text-gray-600">Видов спорта</p>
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
              <Activity className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl font-semibold text-gray-900"
              >
                {averageTS.toFixed(1)}
              </motion.p>
              <p className="text-sm text-gray-600">Средний TS</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <DonutChart
                data={sportDistribution.slice(0, 8)}
                title="Топ-8 видов спорта"
                centerText="видов"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <BarChart
                data={genderDistribution}
                title="Распределение по полу"
                color="#8B5CF6"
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
                data={ageDistribution}
                title="Возрастные категории"
                color="#F59E0B"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по имени спортсмена..."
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
                {olympicSports.map(sport => (
                  <option key={sport.id} value={sport.id}>{sport.name}</option>
                ))}
              </select>

              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все полы</option>
                <option value="male">Мужчины</option>
                <option value="female">Женщины</option>
              </select>

              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все возраста</option>
                {ageCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Все районы</option>
                {districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Athletes List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Рейтинг спортсменов ({filteredAthletes.length})
          </h2>
        </div>

        <div className="space-y-4">
          {filteredAthletes.map((athlete, index) => (
            <RankingCard
              key={athlete.id}
              athlete={athlete}
              rank={index + 1}
              onViewProfile={handleViewProfile}
              index={index}
            />
          ))}
        </div>

        {filteredAthletes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center py-12"
          >
            <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Спортсмены не найдены</h3>
            <p className="text-gray-600">Попробуйте изменить параметры фильтрации</p>
          </motion.div>
        )}
      </motion.div>

      {/* Profile Modal */}
      {showProfile && (
        <AthleteProfileModal
          athlete={selectedAthlete}
          onClose={() => {
            setShowProfile(false);
            setSelectedAthlete(null);
          }}
        />
      )}
    </div>
  );
};
