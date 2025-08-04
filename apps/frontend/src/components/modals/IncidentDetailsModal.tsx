import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, User, MapPin, Calendar, Flag, Clock, UserCheck } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface IncidentDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  incident: {
    id: string;
    date: string;
    category: string;
    participants: string;
    location: string;
    officer: string;
    status: string;
    severity: string;
    deadline: string;
    description: string;
  } | null;
}

export const IncidentDetailsModal: React.FC<IncidentDetailsModalProps> = ({
  isOpen,
  onClose,
  incident
}) => {
  if (!incident) return null;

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
      case 'resolved':
        return <Badge variant="success" size="sm">Закрыт</Badge>;
      case 'investigating':
        return <Badge variant="warning" size="sm">Расследование</Badge>;
      case 'in_progress':
        return <Badge variant="info" size="sm">В работе</Badge>;
      case 'escalated':
        return <Badge variant="danger" size="sm">Эскалирован</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'harassment':
        return 'Домогательства';
      case 'bullying':
        return 'Буллинг';
      case 'safety_violation':
        return 'Нарушение безопасности';
      case 'discrimination':
        return 'Дискриминация';
      case 'violence':
        return 'Насилие';
      default:
        return category;
    }
  };

  const isOverdue = new Date(incident.deadline) < new Date();

  const timeline = [
    {
      date: incident.date,
      action: 'Инцидент зарегистрирован',
      user: 'Система',
      status: 'completed'
    },
    {
      date: incident.date,
      action: `Назначен ответственный: ${incident.officer}`,
      user: 'Администратор',
      status: 'completed'
    },
    {
      date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      action: 'Начато расследование',
      user: incident.officer,
      status: incident.status === 'investigating' ? 'current' : 'completed'
    }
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
            className="relative w-full max-w-3xl mx-4 bg-white rounded-lg shadow-xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  incident.severity === 'high' ? 'bg-red-100' :
                  incident.severity === 'medium' ? 'bg-yellow-100' :
                  'bg-blue-100'
                }`}>
                  <AlertTriangle className={`w-6 h-6 ${
                    incident.severity === 'high' ? 'text-red-600' :
                    incident.severity === 'medium' ? 'text-yellow-600' :
                    'text-blue-600'
                  }`} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Инцидент #{incident.id}</h2>
                  <p className="text-sm text-gray-600">{getCategoryName(incident.category)}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Status Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="mb-2">{getSeverityBadge(incident.severity)}</div>
                    <p className="text-sm text-gray-600">Степень тяжести</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="mb-2">{getStatusBadge(incident.status)}</div>
                    <p className="text-sm text-gray-600">Текущий статус</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="mb-2">
                      <span className={`text-lg font-semibold ${isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
                        {incident.deadline}
                      </span>
                      {isOverdue && (
                        <div className="text-xs text-red-600 mt-1">Просрочен</div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">Дедлайн</p>
                  </CardContent>
                </Card>
              </div>

              {/* Incident Details */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Детали инцидента</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <div>
                        <span className="text-sm text-gray-600">Дата регистрации:</span>
                        <p className="font-medium">{incident.date}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <div>
                        <span className="text-sm text-gray-600">Место:</span>
                        <p className="font-medium">{incident.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <User className="w-4 h-4 text-gray-500" />
                      <div>
                        <span className="text-sm text-gray-600">Участники:</span>
                        <p className="font-medium">{incident.participants}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <UserCheck className="w-4 h-4 text-gray-500" />
                      <div>
                        <span className="text-sm text-gray-600">Ответственный:</span>
                        <p className="font-medium">{incident.officer}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Описание</h3>
                  <p className="text-gray-700 leading-relaxed">{incident.description}</p>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Хронология событий</h3>
                  <div className="space-y-4">
                    {timeline.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className={`w-3 h-3 rounded-full mt-2 ${
                          item.status === 'completed' ? 'bg-green-500' :
                          item.status === 'current' ? 'bg-blue-500' :
                          'bg-gray-300'
                        }`} />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{item.action}</p>
                          <p className="text-sm text-gray-600">{item.user} • {item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Actions Log */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Предпринятые действия</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-900">Проведено интервью</p>
                      <p className="text-xs text-blue-700 mt-1">Опрошены все участники инцидента • {incident.officer}</p>
                    </div>
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <p className="text-sm font-medium text-yellow-900">Запрошены дополнительные материалы</p>
                      <p className="text-xs text-yellow-700 mt-1">Видеозаписи с камер наблюдения • {incident.officer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" onClick={onClose}>
                  Закрыть
                </Button>
              </div>
              
              <div className="flex items-center space-x-3">
                {incident.status === 'investigating' && (
                  <>
                    <Button variant="secondary">
                      <Clock className="w-4 h-4 mr-2" />
                      Изменить статус
                    </Button>
                    <Button variant="danger">
                      <Flag className="w-4 h-4 mr-2" />
                      Эскалировать
                    </Button>
                  </>
                )}
                {incident.status === 'in_progress' && (
                  <Button variant="secondary">
                    <UserCheck className="w-4 h-4 mr-2" />
                    Закрыть кейс
                  </Button>
                )}
                <Button>
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Добавить заметку
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
