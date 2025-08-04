import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { 
  Users, 
  School, 
  Building2, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Calendar,
  Plus
} from 'lucide-react';
import { mockKPIs, mockDistricts, mockCompetitions } from '../data/mockData';

interface KPICardProps {
  title: string;
  value: string | number;
  target?: string | number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  icon: React.ElementType;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, target, unit, trend, icon: Icon }) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <div className="flex items-baseline mt-2">
              <p className="text-2xl font-semibold text-gray-900">
                {value.toLocaleString('ru-RU')}
              </p>
              <span className="ml-1 text-sm text-gray-500">{unit}</span>
            </div>
            {target && (
              <p className="text-xs text-gray-500 mt-1">
                Цель: {target} {unit}
              </p>
            )}
          </div>
          <div className="flex flex-col items-end">
            <Icon className="w-8 h-8 text-gray-400" />
            <div className={`flex items-center mt-2 ${getTrendColor()}`}>
              {getTrendIcon()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const Dashboard: React.FC = () => {
  const totalSchools = mockDistricts.reduce((sum, district) => sum + district.schoolsCount, 0);
  const totalClubs = mockDistricts.reduce((sum, district) => sum + district.clubsCount, 0);
  const totalMeasurementPoints = mockDistricts.reduce((sum, district) => sum + district.measurementPoints, 0);

  const upcomingCompetitions = mockCompetitions.filter(comp => 
    new Date(comp.startDate) > new Date()
  ).slice(0, 3);

  const issues = mockDistricts.flatMap(district => 
    district.issues.map(issue => ({ district: district.name, issue }))
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Дашборд региона</h1>
          <p className="text-gray-600 mt-1">Западно-Казахстанская область</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Calendar className="w-4 h-4 mr-2" />
            Календарь
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Создать Talent Day
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Школы в системе"
          value={totalSchools}
          unit="шт."
          trend="stable"
          icon={School}
        />
        <KPICard
          title="Активные спортсмены"
          value={mockKPIs[0].value}
          target={mockKPIs[0].target}
          unit={mockKPIs[0].unit}
          trend={mockKPIs[0].trend}
          icon={Users}
        />
        <KPICard
          title="Клубы/ДЮСШ"
          value={totalClubs}
          unit="шт."
          trend="up"
          icon={Building2}
        />
        <KPICard
          title="Пункты замера"
          value={totalMeasurementPoints}
          unit="шт."
          trend="stable"
          icon={Activity}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Talent ID Funnel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Воронка Talent ID</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-blue-900">Зарегистрированы</p>
                  <p className="text-sm text-blue-700">Подали анкеты</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-900">1,247</p>
                  <p className="text-sm text-blue-700">100%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-green-900">Базовые тесты</p>
                  <p className="text-sm text-green-700">Прошли физическое тестирование</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-900">892</p>
                  <p className="text-sm text-green-700">71.5%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-yellow-900">Видеотесты</p>
                  <p className="text-sm text-yellow-700">Загружены видео</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-900">634</p>
                  <p className="text-sm text-yellow-700">50.8%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="font-medium text-purple-900">Очный просмотр</p>
                  <p className="text-sm text-purple-700">Приглашены на Talent Days</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-900">287</p>
                  <p className="text-sm text-purple-700">23.0%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg">
                <div>
                  <p className="font-medium text-indigo-900">Зачислены</p>
                  <p className="text-sm text-indigo-700">Приняты в клубы</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-indigo-900">156</p>
                  <p className="text-sm text-indigo-700">12.5%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Measurement Points Status */}
        <Card>
          <CardHeader>
            <CardTitle>Пункты замера</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Средняя загрузка</span>
                <span className="font-semibold">81.3%</span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Центр тестирования №1</span>
                    <span className="text-green-600">87.5%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '87.5%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>СК "Жайык"</span>
                    <span className="text-yellow-600">75.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">SLA соответствие</p>
                <div className="flex items-center">
                  <Badge variant="success" size="sm">94.2%</Badge>
                  <span className="text-xs text-gray-500 ml-2">Цель: 95%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Competitions */}
        <Card>
          <CardHeader>
            <CardTitle>Ближайшие соревнования</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingCompetitions.map(competition => (
                <div key={competition.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{competition.name}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(competition.startDate).toLocaleDateString('ru-RU')} • {competition.venue}
                    </p>
                  </div>
                  <Badge variant="info" size="sm">{competition.level}</Badge>
                </div>
              ))}
              
              <Button variant="ghost" size="sm" className="w-full">
                Показать все соревнования
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Risk Zone */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
              Зона риска
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {issues.map((item, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-yellow-900">{item.district}</p>
                    <p className="text-sm text-yellow-700">{item.issue}</p>
                  </div>
                </div>
              ))}
              
              <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-red-900">Критический SLA</p>
                  <p className="text-sm text-red-700">Пункт №3 в Аксае: 89.2% (ниже 90%)</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
