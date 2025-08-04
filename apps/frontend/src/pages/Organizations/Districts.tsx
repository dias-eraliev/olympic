import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { 
  MapPin, 
  Users, 
  Building2, 
  Activity, 
  Mail, 
  Phone, 
  AlertTriangle,
  Plus,
  Search,
  Filter
} from 'lucide-react';
import { mockDistricts } from '../../data/mockData';
import type { District } from '../../types';

interface DistrictCardProps {
  district: District;
  onViewDetails: (district: District) => void;
}

const DistrictCard: React.FC<DistrictCardProps> = ({ district, onViewDetails }) => {
  const getKPIStatus = (coverage: number) => {
    if (coverage >= 75) return 'success';
    if (coverage >= 60) return 'warning';
    return 'danger';
  };

  return (
    <Card hover>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{district.name}</h3>
            <p className="text-sm text-gray-600">{district.responsiblePerson}</p>
          </div>
          <Badge variant={getKPIStatus(district.kpiCoverage)} size="sm">
            {district.kpiCoverage}% охват
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Building2 className="w-4 h-4 text-gray-400 mr-1" />
              <span className="text-sm font-medium text-gray-600">Школы</span>
            </div>
            <p className="text-xl font-semibold text-gray-900">{district.schoolsCount}</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users className="w-4 h-4 text-gray-400 mr-1" />
              <span className="text-sm font-medium text-gray-600">Клубы</span>
            </div>
            <p className="text-xl font-semibold text-gray-900">{district.clubsCount}</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Activity className="w-4 h-4 text-gray-400 mr-1" />
              <span className="text-sm font-medium text-gray-600">Пункты</span>
            </div>
            <p className="text-xl font-semibold text-gray-900">{district.measurementPoints}</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="w-4 h-4 mr-2" />
            {district.email}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-2" />
            {district.phone}
          </div>
        </div>

        {district.issues.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center text-sm text-yellow-600 mb-2">
              <AlertTriangle className="w-4 h-4 mr-1" />
              Проблемы ({district.issues.length})
            </div>
            <div className="space-y-1">
              {district.issues.slice(0, 2).map((issue, index) => (
                <p key={index} className="text-xs text-gray-600 bg-yellow-50 p-2 rounded">
                  {issue}
                </p>
              ))}
              {district.issues.length > 2 && (
                <p className="text-xs text-gray-500">
                  +{district.issues.length - 2} еще...
                </p>
              )}
            </div>
          </div>
        )}

        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full"
          onClick={() => onViewDetails(district)}
        >
          Подробнее
        </Button>
      </CardContent>
    </Card>
  );
};

export const Districts: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedDistrict, setSelectedDistrict] = React.useState<District | null>(null);

  const filteredDistricts = mockDistricts.filter(district =>
    district.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    district.responsiblePerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalStats = {
    schools: mockDistricts.reduce((sum, d) => sum + d.schoolsCount, 0),
    clubs: mockDistricts.reduce((sum, d) => sum + d.clubsCount, 0),
    measurementPoints: mockDistricts.reduce((sum, d) => sum + d.measurementPoints, 0),
    avgCoverage: mockDistricts.reduce((sum, d) => sum + d.kpiCoverage, 0) / mockDistricts.length
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Районы</h1>
          <p className="text-gray-600 mt-1">Управление районами Западно-Казахстанской области</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Фильтры
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Добавить район
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Building2 className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{totalStats.schools}</p>
            <p className="text-sm text-gray-600">Всего школ</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{totalStats.clubs}</p>
            <p className="text-sm text-gray-600">Всего клубов</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <Activity className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{totalStats.measurementPoints}</p>
            <p className="text-sm text-gray-600">Пунктов замера</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <MapPin className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{totalStats.avgCoverage.toFixed(1)}%</p>
            <p className="text-sm text-gray-600">Средний охват</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по названию района или ответственному..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="secondary" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Фильтры
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Districts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDistricts.map(district => (
          <DistrictCard
            key={district.id}
            district={district}
            onViewDetails={setSelectedDistrict}
          />
        ))}
      </div>

      {/* District Details Modal/Panel - Placeholder */}
      {selectedDistrict && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold">Район {selectedDistrict.name}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDistrict(null)}
                >
                  ✕
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Ответственный</h3>
                  <p className="text-gray-600">{selectedDistrict.responsiblePerson}</p>
                  <p className="text-sm text-gray-500">{selectedDistrict.email}</p>
                  <p className="text-sm text-gray-500">{selectedDistrict.phone}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Статистика</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Школы</p>
                      <p className="text-lg font-semibold">{selectedDistrict.schoolsCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Клубы</p>
                      <p className="text-lg font-semibold">{selectedDistrict.clubsCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Пункты замера</p>
                      <p className="text-lg font-semibold">{selectedDistrict.measurementPoints}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">KPI охват</p>
                      <p className="text-lg font-semibold">{selectedDistrict.kpiCoverage}%</p>
                    </div>
                  </div>
                </div>
                
                {selectedDistrict.issues.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Проблемы</h3>
                    <div className="space-y-2">
                      {selectedDistrict.issues.map((issue, index) => (
                        <div key={index} className="p-3 bg-yellow-50 rounded-lg">
                          <p className="text-sm text-yellow-800">{issue}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
                <Button variant="secondary" onClick={() => setSelectedDistrict(null)}>
                  Закрыть
                </Button>
                <Button>
                  Редактировать
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
