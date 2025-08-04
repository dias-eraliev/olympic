import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Camera, Play, Pause, RotateCcw, Trophy, TrendingUp, Clock } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import type { ExerciseType, ExerciseDetectionResult, PoseLandmark } from '../types/motion';
import { PushUpDetector, SquatDetector, PlankDetector, StarJumpDetector } from '../utils/exerciseDetectors';
import { useMediaPipe } from '../hooks/useMediaPipe';
import { playAudioEvent } from '../utils/audioUtils';

const exercises = [
  {
    id: 'pushups' as ExerciseType,
    name: 'Отжимания',
    description: 'Классические отжимания от пола',
    icon: '💪',
    difficulty: 'intermediate'
  },
  {
    id: 'squats' as ExerciseType,
    name: 'Приседания',
    description: 'Глубокие приседания',
    icon: '🦵',
    difficulty: 'beginner'
  },
  {
    id: 'plank' as ExerciseType,
    name: 'Планка',
    description: 'Статическое упражнение на время',
    icon: '⏱️',
    difficulty: 'intermediate'
  },
  {
    id: 'jumping_jacks' as ExerciseType,
    name: 'Star Jumps',
    description: 'Прыжки "звездочкой"',
    icon: '⭐',
    difficulty: 'beginner'
  }
];

export const AIMotion: React.FC = () => {
  const [selectedExercise, setSelectedExercise] = useState<ExerciseType>('pushups');
  const [currentResult, setCurrentResult] = useState<ExerciseDetectionResult>({
    isValidPosition: false,
    repetitionCount: 0,
    formAccuracy: 0,
    feedback: [],
    phase: 'up'
  });
  const [workoutStartTime, setWorkoutStartTime] = useState<Date | null>(null);
  const [workoutDuration, setWorkoutDuration] = useState(0);

  const detectorRef = useRef<PushUpDetector | SquatDetector | PlankDetector | StarJumpDetector | null>(null);

  // Обработчик результатов MediaPipe
  const handlePoseResults = useCallback((landmarks: PoseLandmark[]) => {
    if (detectorRef.current) {
      const result = detectorRef.current.detect(landmarks);
      setCurrentResult(result);
    }
  }, []);

  // Инициализация MediaPipe
  const {
    videoRef,
    canvasRef,
    isLoading,
    error,
    isDetecting,
    startDetection,
    stopDetection,
  } = useMediaPipe({
    onResults: handlePoseResults,
    selectedExercise,
    modelComplexity: 1,
    smoothLandmarks: true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5,
  });

  // Инициализация детектора упражнений
  useEffect(() => {
    switch (selectedExercise) {
      case 'pushups':
        detectorRef.current = new PushUpDetector();
        break;
      case 'squats':
        detectorRef.current = new SquatDetector();
        break;
      case 'plank':
        detectorRef.current = new PlankDetector();
        break;
      case 'jumping_jacks':
        detectorRef.current = new StarJumpDetector();
        break;
      default:
        detectorRef.current = new PushUpDetector();
    }
  }, [selectedExercise]);

  // Таймер для подсчета времени тренировки
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isDetecting && workoutStartTime) {
      interval = setInterval(() => {
        setWorkoutDuration(Math.floor((Date.now() - workoutStartTime.getTime()) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isDetecting, workoutStartTime]);

  // Начать/остановить отслеживание
  const toggleTracking = async () => {
    if (!isDetecting) {
      setWorkoutStartTime(new Date());
      detectorRef.current?.reset();
      playAudioEvent('start'); // Звук начала тренировки
      await startDetection();
    } else {
      stopDetection();
      playAudioEvent('end'); // Звук окончания тренировки
      setWorkoutStartTime(null);
      setWorkoutDuration(0);
    }
  };

  // Сброс счетчиков
  const resetCounters = () => {
    detectorRef.current?.reset();
    setCurrentResult({
      isValidPosition: false,
      repetitionCount: 0,
      formAccuracy: 0,
      feedback: [],
      phase: 'up'
    });
    setWorkoutDuration(0);
    setWorkoutStartTime(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const selectedExerciseData = exercises.find(ex => ex.id === selectedExercise);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI-MOTION: Умный тренер
        </h1>
        <p className="text-gray-600">
          Отслеживание движений с помощью искусственного интеллекта
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Выбор упражнения */}
        <div className="lg:col-span-1">
          <Card className="p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
              Выберите упражнение
            </h2>
            <div className="space-y-3">
              {exercises.map((exercise) => (
                <button
                  key={exercise.id}
                  onClick={() => setSelectedExercise(exercise.id)}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedExercise === exercise.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center mb-1">
                        <span className="text-2xl mr-2">{exercise.icon}</span>
                        <span className="font-medium">{exercise.name}</span>
                      </div>
                      <p className="text-sm text-gray-600">{exercise.description}</p>
                    </div>
                    <Badge 
                      variant={exercise.difficulty === 'beginner' ? 'secondary' : 'default'}
                    >
                      {exercise.difficulty}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Статистика тренировки */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              Статистика
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Повторения:</span>
                <span className="text-2xl font-bold text-blue-600">
                  {selectedExercise === 'plank' ? `${currentResult.repetitionCount}с` : currentResult.repetitionCount}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Качество техники:</span>
                <span className={`text-lg font-semibold ${
                  currentResult.formAccuracy > 80 ? 'text-green-600' :
                  currentResult.formAccuracy > 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {currentResult.formAccuracy}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Время:</span>
                <span className="text-lg font-medium flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {formatTime(workoutDuration)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Фаза:</span>
                <Badge variant={currentResult.phase === 'up' ? 'secondary' : 'default'}>
                  {currentResult.phase === 'up' ? 'Вверх' : 
                   currentResult.phase === 'down' ? 'Вниз' : 
                   currentResult.phase === 'hold' ? 'Удержание' : 'Переход'}
                </Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Видео и управление */}
        <div className="lg:col-span-2">
          <Card className="p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold flex items-center">
                <Camera className="w-5 h-5 mr-2 text-blue-500" />
                {selectedExerciseData?.name || 'Видеокамера'}
              </h2>
              <div className="flex space-x-3">
                <button
                  onClick={resetCounters}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Сброс
                </button>
                <button
                  onClick={toggleTracking}
                  className={`px-6 py-2 rounded-lg transition-colors flex items-center ${
                    isDetecting 
                      ? 'bg-red-500 text-white hover:bg-red-600' 
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {isDetecting ? (
                    <>
                      <Pause className="w-4 h-4 mr-2" />
                      Стоп
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Старт
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Видео область */}
            <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }} // Зеркальное отражение
              />
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full"
                style={{ transform: 'scaleX(-1)' }}
              />
              
              {/* Статус */}
              <div className="absolute top-4 left-4 flex space-x-2">
                {!isLoading && !error && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Камера готова
                  </Badge>
                )}
                {isDetecting && (
                  <Badge variant="default" className="bg-red-100 text-red-800">
                    Отслеживание активно
                  </Badge>
                )}
                {error && (
                  <Badge variant="default" className="bg-red-100 text-red-800">
                    Ошибка камеры
                  </Badge>
                )}
              </div>

              {/* Индикатор валидной позиции */}
              {isDetecting && (
                <div className={`absolute top-4 right-4 w-4 h-4 rounded-full ${
                  currentResult.isValidPosition ? 'bg-green-500' : 'bg-red-500'
                }`} />
              )}

              {/* Счетчик по центру */}
              {isDetecting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold text-white drop-shadow-lg">
                    {selectedExercise === 'plank' 
                      ? `${currentResult.repetitionCount}с`
                      : currentResult.repetitionCount
                    }
                  </div>
                </div>
              )}

              {!isDetecting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Camera className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">
                      {isLoading ? 'Загрузка MediaPipe...' : 'Нажмите "Старт" для активации камеры'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Обратная связь */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Обратная связь</h3>
            <div className="space-y-2">
              {currentResult.feedback.length > 0 ? (
                currentResult.feedback.map((message, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg ${
                      message.includes('засчитан') || message.includes('Отлично') 
                        ? 'bg-green-100 text-green-800 border border-green-200'
                        : message.includes('Убедитесь') || message.includes('Держите')
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        : 'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}
                  >
                    {message}
                  </div>
                ))
              ) : (
                <div className="text-gray-500 text-center py-8">
                  Начните тренировку для получения обратной связи
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
