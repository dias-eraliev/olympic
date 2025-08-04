import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Calendar, Award, Heart, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';

interface AthleteDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  athlete: {
    id: string;
    name: string;
    club: string;
    level: string;
    education: { status: string; date: string; score: number };
    clearance: string;
    lastTest: string;
    flags: string[];
    comments: string;
  } | null;
}

export const AthleteDetailsModal: React.FC<AthleteDetailsModalProps> = ({
  isOpen,
  onClose,
  athlete
}) => {
  if (!athlete) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <Badge variant="success" size="sm">Завершено</Badge>;
      case 'in_progress':
        return <Badge variant="warning" size="sm">В процессе</Badge>;
      case 'pending':
        return <Badge variant="info" size="sm">Ожидает</Badge>;
      case 'expired':
      case 'suspended':
        return <Badge variant="danger" size="sm">Просрочено</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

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
            className="relative w-full max-w-2xl mx-4 bg-white rounded-lg shadow-xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{athlete.name}</h2>
                  <p className="text-sm text-gray-600">{athlete.club} • {athlete.level}</p>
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
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Общий статус</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-600">Допуск к соревнованиям:</span>
                      <div className="mt-1">{getStatusBadge(athlete.clearance)}</div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Статус обучения:</span>
                      <div className="mt-1">{getStatusBadge(athlete.education.status)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Education Details */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Антидопинговое образование</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Дата прохождения:</span>
                      <span className="text-sm font-medium">{athlete.education.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Результат теста:</span>
                      <span className="text-sm font-medium">{athlete.education.score}/100</span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Прогресс:</span>
                        <span className="text-sm font-medium">{athlete.education.score}%</span>
                      </div>
                      <ProgressBar 
                        value={athlete.education.score} 
                        max={100} 
                        color={athlete.education.score >= 80 ? 'green' : 'yellow'} 
                        size="sm" 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testing History */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">История тестирования</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Последний тест:</span>
                      <span className="text-sm font-medium">{athlete.lastTest}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">Все тесты отрицательные</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Flags and Comments */}
              {(athlete.flags.length > 1 || athlete.comments) && (
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Дополнительная информация</h3>
                    
                    {athlete.flags.includes('education_expired') && (
                      <div className="flex items-center space-x-2 mb-3 p-3 bg-red-50 rounded-lg">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-red-700">Требуется переобучение</span>
                      </div>
                    )}
                    
                    {athlete.flags.includes('tue_active') && (
                      <div className="flex items-center space-x-2 mb-3 p-3 bg-blue-50 rounded-lg">
                        <Heart className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-blue-700">Активное терапевтическое исключение</span>
                      </div>
                    )}
                    
                    {athlete.comments && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-700">{athlete.comments}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <Button variant="ghost" onClick={onClose}>
                Закрыть
              </Button>
              {athlete.education.status === 'expired' && (
                <Button variant="secondary">
                  <Calendar className="w-4 h-4 mr-2" />
                  Назначить переобучение
                </Button>
              )}
              {athlete.clearance === 'approved' && (
                <Button variant="danger">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Приостановить допуск
                </Button>
              )}
              <Button>
                <Award className="w-4 h-4 mr-2" />
                Редактировать
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
