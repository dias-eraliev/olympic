import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFaceRecognition } from '../hooks/useFaceRecognition';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Eye, EyeOff, User, Lock, Camera, Scan, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginFormData {
  username: string;
  password: string;
}

export const Login: React.FC = () => {
  const { login, loginWithFace, registerFace } = useAuth();
  const {
    isLoaded,
    isDetecting,
    error: faceError,
    confidence,
    videoRef,
    canvasRef,
    startDetection,
    stopDetection,
    captureDescriptor,
  } = useFaceRecognition();

  const [formData, setFormData] = useState<LoginFormData>({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loginMode, setLoginMode] = useState<'form' | 'face'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    // Очистка при смене режима
    if (loginMode === 'form' && isDetecting) {
      stopDetection();
    }
    setError(null);
    setSuccess(null);
  }, [loginMode, isDetecting, stopDetection]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const success = await login(formData);
      if (!success) {
        setError('Неверный логин или пароль');
      }
    } catch {
      setError('Ошибка входа в систему');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartFaceLogin = async () => {
    if (!isLoaded) {
      setError('Модели распознавания лица еще загружаются...');
      return;
    }

    setError(null);
    setSuccess(null);
    await startDetection();
  };

  const handleFaceLogin = async () => {
    if (!isDetecting) {
      setError('Камера не активна');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const descriptor = await captureDescriptor();
      if (!descriptor) {
        setError('Не удалось распознать лицо. Убедитесь, что ваше лицо хорошо видно в камере');
        setIsLoading(false);
        return;
      }

      const result = await loginWithFace(descriptor);
      if (result.success && result.user) {
        setSuccess(`Добро пожаловать, ${result.user.username}! Уверенность: ${result.confidence?.toFixed(1)}%`);
        stopDetection();
      } else {
        setError(result.error || 'Лицо не распознано');
      }
    } catch {
      setError('Ошибка при распознавании лица');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterFace = async () => {
    if (!formData.username) {
      setError('Сначала введите логин');
      return;
    }

    if (!isDetecting) {
      setError('Камера не активна');
      return;
    }

    setIsRegistering(true);
    setError(null);

    try {
      const descriptor = await captureDescriptor();
      if (!descriptor) {
        setError('Не удалось захватить дескриптор лица');
        setIsRegistering(false);
        return;
      }

      // Найдем ID пользователя по логину
      const userId = formData.username === 'admin' ? '1' : 
                    formData.username === 'manager' ? '2' : 
                    formData.username === 'operator' ? '3' : null;

      if (!userId) {
        setError('Пользователь не найден');
        setIsRegistering(false);
        return;
      }

      const success = await registerFace(userId, descriptor);
      if (success) {
        setSuccess('Лицо успешно зарегистрировано! Теперь вы можете войти через Face ID');
        stopDetection();
        setLoginMode('face');
      } else {
        setError('Ошибка регистрации лица');
      }
    } catch {
      setError('Ошибка при регистрации лица');
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Олимпийская Администрация
              </h1>
              <p className="text-gray-600">Войдите в систему</p>
            </div>

            {/* Переключатель режимов */}
            <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
              <button
                onClick={() => setLoginMode('form')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  loginMode === 'form'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <User className="w-4 h-4 inline mr-2" />
                Логин/Пароль
              </button>
              <button
                onClick={() => setLoginMode('face')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  loginMode === 'face'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Scan className="w-4 h-4 inline mr-2" />
                Face ID
              </button>
            </div>

            <AnimatePresence mode="wait">
              {loginMode === 'form' ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Логин
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="username"
                          value={formData.username}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="admin, manager, или operator"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Пароль
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="••••••••"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                    >
                      {isLoading ? 'Вход...' : 'Войти'}
                    </Button>
                  </form>

                  <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600 mb-2">
                      Демо-аккаунты:
                    </p>
                    <div className="text-xs text-gray-500 space-y-1">
                      <div>admin / admin123</div>
                      <div>manager / manager123</div>
                      <div>operator / operator123</div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="face"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-4">
                      {!isLoaded
                        ? 'Загружаются модели распознавания лица...'
                        : 'Используйте камеру для входа через Face ID'}
                    </p>
                  </div>

                  {!isDetecting ? (
                    <div className="text-center">
                      <div className="w-48 h-36 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Camera className="w-12 h-12 text-gray-400" />
                      </div>
                      <Button
                        onClick={handleStartFaceLogin}
                        disabled={!isLoaded}
                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Включить камеру
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="relative">
                        <video
                          ref={videoRef}
                          className="w-full h-48 bg-black rounded-lg object-cover"
                          autoPlay
                          muted
                          playsInline
                        />
                        <canvas
                          ref={canvasRef}
                          className="absolute top-0 left-0 w-full h-full"
                        />
                        {confidence > 0 && (
                          <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            Уверенность: {confidence.toFixed(1)}%
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={handleFaceLogin}
                          disabled={isLoading || confidence < 70}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                        >
                          <Scan className="w-4 h-4 mr-2" />
                          {isLoading ? 'Распознавание...' : 'Войти'}
                        </Button>
                        <Button
                          onClick={stopDetection}
                          variant="secondary"
                          className="px-4"
                        >
                          Стоп
                        </Button>
                      </div>

                      {/* Регистрация Face ID */}
                      <div className="border-t pt-4">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                            placeholder="Введите логин для регистрации"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                          />
                          <Button
                            onClick={handleRegisterFace}
                            disabled={isRegistering || !formData.username || confidence < 70}
                            variant="secondary"
                            size="sm"
                          >
                            <UserCheck className="w-4 h-4 mr-1" />
                            {isRegistering ? 'Регистрация...' : 'Зарегистрировать'}
                          </Button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Сначала войдите обычным способом, затем зарегистрируйте лицо
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Сообщения об ошибках и успехе */}
            <AnimatePresence>
              {(error || faceError) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <p className="text-sm text-red-600">{error || faceError}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <p className="text-sm text-green-600">{success}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
