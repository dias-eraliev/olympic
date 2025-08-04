import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import {
  Bot,
  Send,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Target,
  MessageSquare,
  Minimize2,
  Maximize2,
  X
} from 'lucide-react';

interface AIInsight {
  id: string;
  type: 'success' | 'warning' | 'info' | 'critical';
  title: string;
  message: string;
  confidence: number;
  actionable: boolean;
  metrics?: { label: string; value: string | number }[];
  recommendation?: string;
  timestamp: Date;
}

interface AIAgentProps {
  insights: AIInsight[];
  onSendMessage?: (message: string) => void;
}

const mockInsights: AIInsight[] = [
  {
    id: '1',
    type: 'critical',
    title: 'Критическое снижение охвата в Медеуском районе',
    message: 'За последний месяц охват спортсменов снизился на 23%. Выявлено недофинансирование пунктов замера.',
    confidence: 95,
    actionable: true,
    metrics: [
      { label: 'Снижение охвата', value: '23%' },
      { label: 'Пункты закрыты', value: 3 },
      { label: 'Потеряно талантов', value: 47 }
    ],
    recommendation: 'Срочно выделить дополнительное финансирование на 2.5 млн тенге для восстановления работы пунктов замера',
    timestamp: new Date()
  },
  {
    id: '2',
    type: 'success',
    title: 'Алматинский район показывает рост',
    message: 'Эффективность выявления талантов выросла на 34% благодаря новым методикам тестирования.',
    confidence: 87,
    actionable: true,
    metrics: [
      { label: 'Рост эффективности', value: '34%' },
      { label: 'Новые таланты', value: 127 },
      { label: 'Средний TS', value: 8.4 }
    ],
    recommendation: 'Масштабировать успешные методики на другие районы',
    timestamp: new Date()
  },
  {
    id: '3',
    type: 'warning',
    title: 'Дисбаланс по видам спорта',
    message: 'В легкой атлетике переизбыток кандидатов (73%), в то время как в плавании недостаток (15%).',
    confidence: 78,
    actionable: true,
    metrics: [
      { label: 'Легкая атлетика', value: '73%' },
      { label: 'Плавание', value: '15%' },
      { label: 'Дефицит тренеров', value: 12 }
    ],
    recommendation: 'Перераспределить ресурсы и привлечь тренеров по плаванию',
    timestamp: new Date()
  },
  {
    id: '4',
    type: 'info',
    title: 'Оптимальное время для отбора в сборные',
    message: 'Анализ показывает, что оптимальное время для формирования юношеских сборных - 15 марта.',
    confidence: 91,
    actionable: true,
    metrics: [
      { label: 'Готовых спортсменов', value: 234 },
      { label: 'Оптимальная дата', value: '15 марта' }
    ],
    recommendation: 'Запланировать сборы и отборочные мероприятия на указанный период',
    timestamp: new Date()
  }
];

export const AIAgent: React.FC<AIAgentProps> = ({ insights = mockInsights, onSendMessage }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(true);
  const [message, setMessage] = React.useState('');
  const [chatHistory, setChatHistory] = React.useState<{ user: string; ai: string; timestamp: Date }[]>([]);

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'info': return <Lightbulb className="w-5 h-5 text-blue-500" />;
    }
  };

  const getInsightColor = (type: AIInsight['type']) => {
    switch (type) {
      case 'critical': return 'border-red-200 bg-red-50';
      case 'warning': return 'border-yellow-200 bg-yellow-50';
      case 'success': return 'border-green-200 bg-green-50';
      case 'info': return 'border-blue-200 bg-blue-50';
    }
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = message.trim();
    setMessage('');

    // Mock AI response
    const aiResponses = [
      'Анализирую данные... Рекомендую обратить внимание на Медеуский район - там критическая ситуация.',
      'По моим расчетам, увеличение финансирования на 15% повысит охват на 28%.',
      'Обнаружил корреляцию между количеством тренеров и успешностью выявления талантов (r=0.84).',
      'Прогнозирую рост числа талантов на 12% при внедрении новых методик тестирования.',
      'Рекомендую пересмотреть распределение ресурсов между видами спорта для оптимизации результатов.'
    ];

    const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];

    setChatHistory(prev => [...prev, {
      user: userMessage,
      ai: randomResponse,
      timestamp: new Date()
    }]);

    onSendMessage?.(userMessage);
  };

  if (!isVisible) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-4 right-4 z-50"
      >
        <Button
          onClick={() => setIsVisible(true)}
          className="rounded-full w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
        >
          <Bot className="w-6 h-6 text-white" />
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={`fixed bottom-4 right-4 z-50 ${isExpanded ? 'w-96' : 'w-80'}`}
    >
      <Card className="shadow-2xl border-0 bg-white">
        <CardContent className="p-0">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">ИИ Аналитик</h3>
                  <p className="text-xs opacity-90">Помощник по спортивной аналитике</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsVisible(false)}
                  className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className={`${isExpanded ? 'h-96' : 'h-80'} overflow-y-auto`}>
            {/* Status Bar */}
            <div className="p-3 bg-gray-50 border-b">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-600">Анализ активен</span>
                </div>
                <Badge variant="info" size="sm">
                  {insights.length} инсайтов
                </Badge>
              </div>
            </div>

            {/* Insights */}
            <div className="p-4 space-y-3">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                Ключевые инсайты
              </h4>
              
              {insights.slice(0, isExpanded ? insights.length : 3).map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-3 rounded-lg border-l-4 ${getInsightColor(insight.type)}`}
                >
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-900 text-sm">{insight.title}</h5>
                      <p className="text-xs text-gray-600 mt-1">{insight.message}</p>
                      
                      {insight.metrics && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {insight.metrics.map((metric, idx) => (
                            <div key={idx} className="text-xs">
                              <span className="text-gray-500">{metric.label}:</span>
                              <span className="font-semibold ml-1">{metric.value}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {insight.recommendation && (
                        <div className="mt-2 p-2 bg-white bg-opacity-70 rounded text-xs">
                          <strong>Рекомендация:</strong> {insight.recommendation}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Target className="w-3 h-3" />
                          <span>Уверенность: {insight.confidence}%</span>
                        </div>
                        {insight.actionable && (
                          <Badge variant="success" size="sm">Требует действий</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {!isExpanded && insights.length > 3 && (
                <button
                  onClick={() => setIsExpanded(true)}
                  className="w-full text-center text-sm text-blue-600 hover:text-blue-800 py-2"
                >
                  Показать еще {insights.length - 3} инсайтов...
                </button>
              )}
            </div>

            {/* Chat History */}
            {chatHistory.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                <h4 className="font-semibold text-gray-900 text-sm mb-3 flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Диалог с ИИ
                </h4>
                <div className="space-y-3 max-h-32 overflow-y-auto">
                  {chatHistory.slice(-3).map((chat, index) => (
                    <div key={index} className="space-y-2">
                      <div className="text-xs bg-blue-100 p-2 rounded-lg ml-4">
                        <span className="font-medium">Вы:</span> {chat.user}
                      </div>
                      <div className="text-xs bg-white p-2 rounded-lg mr-4">
                        <span className="font-medium">ИИ:</span> {chat.ai}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Задайте вопрос по аналитике..."
                className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Button
                onClick={handleSendMessage}
                size="sm"
                disabled={!message.trim()}
                className="px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
              <span>Powered by Olympic AI</span>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>Обновлено: сейчас</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
