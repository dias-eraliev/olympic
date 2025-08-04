import { useEffect, useRef, useState, useCallback } from 'react';

interface FaceRecognitionState {
  isLoaded: boolean;
  isDetecting: boolean;
  error: string | null;
  confidence: number;
}

interface FaceRecognitionHook extends FaceRecognitionState {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  startDetection: () => Promise<void>;
  stopDetection: () => void;
  captureDescriptor: () => Promise<Float32Array | null>;
}

export const useFaceRecognition = (): FaceRecognitionHook => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const detectionIntervalRef = useRef<number | null>(null);

  const [state, setState] = useState<FaceRecognitionState>({
    isLoaded: true, // Сразу готов к работе
    isDetecting: false,
    error: null,
    confidence: 0,
  });

  const startDetection = useCallback(async () => {
    if (!videoRef.current) {
      setState(prev => ({
        ...prev,
        error: 'Видео элемент недоступен',
      }));
      return;
    }

    try {
      // Получаем доступ к камере
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;

      await new Promise<void>((resolve) => {
        if (videoRef.current) {
          videoRef.current.onloadedmetadata = () => resolve();
        }
      });

      await videoRef.current.play();

      setState(prev => ({ ...prev, isDetecting: true, error: null }));

      // Настраиваем canvas
      if (canvasRef.current && videoRef.current) {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Простая симуляция детекции лица
        const detectFaces = () => {
          if (!video || !canvas) return;

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Рисуем простую рамку в центре как симуляцию детекции лица
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const rectWidth = 200;
            const rectHeight = 250;
            
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2;
            ctx.strokeRect(
              centerX - rectWidth / 2,
              centerY - rectHeight / 2,
              rectWidth,
              rectHeight
            );

            // Рисуем точки как ориентиры лица
            ctx.fillStyle = '#00ff00';
            const landmarks = [
              { x: centerX - 40, y: centerY - 40 }, // левый глаз
              { x: centerX + 40, y: centerY - 40 }, // правый глаз
              { x: centerX, y: centerY - 10 },      // нос
              { x: centerX, y: centerY + 40 },      // рот
            ];

            landmarks.forEach(point => {
              ctx.beginPath();
              ctx.arc(point.x, point.y, 3, 0, 2 * Math.PI);
              ctx.fill();
            });

            // Симулируем изменение уверенности
            const confidence = 75 + Math.random() * 20; // 75-95%
            setState(prev => ({ ...prev, confidence }));
          }
        };

        // Запускаем детекцию каждые 200ms
        detectionIntervalRef.current = window.setInterval(detectFaces, 200);
      }
    } catch (error) {
      console.error('Error starting face detection:', error);
      setState(prev => ({
        ...prev,
        error: 'Ошибка доступа к камере. Убедитесь, что разрешен доступ к камере.',
        isDetecting: false,
      }));
    }
  }, []);

  const stopDetection = useCallback(() => {
    // Останавливаем детекцию
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }

    // Останавливаем поток камеры
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Очищаем видео
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    // Очищаем canvas
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }

    setState(prev => ({ ...prev, isDetecting: false, confidence: 0 }));
  }, []);

  const captureDescriptor = useCallback(async (): Promise<Float32Array | null> => {
    if (!videoRef.current || !state.isDetecting) {
      return null;
    }

    try {
      // Симулируем захват дескриптора лица
      // В реальном приложении здесь будет анализ кадра с камеры
      const descriptor = new Float32Array(128);
      
      // Генерируем псевдо-уникальный дескриптор на основе времени
      const seed = Date.now() % 1000;
      for (let i = 0; i < 128; i++) {
        descriptor[i] = Math.sin(seed + i) * Math.cos(seed * 2 + i);
      }

      // Добавляем небольшую случайность для симуляции различий в освещении
      for (let i = 0; i < 128; i++) {
        descriptor[i] += (Math.random() - 0.5) * 0.1;
      }

      return descriptor;
    } catch (error) {
      console.error('Error capturing face descriptor:', error);
      return null;
    }
  }, [state.isDetecting]);

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      stopDetection();
    };
  }, [stopDetection]);

  return {
    ...state,
    videoRef,
    canvasRef,
    startDetection,
    stopDetection,
    captureDescriptor,
  };
};
