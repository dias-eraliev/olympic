import { useEffect, useRef, useState } from 'react';
import { Pose } from '@mediapipe/pose';
import { Camera } from '@mediapipe/camera_utils';
import type { PoseLandmark, ExerciseType } from '../types/motion';
import { getElbowAngle, getKneeAngle, getHipAngle, getShoulderAngle } from '../utils/poseUtils';

interface UseMediaPipeOptions {
  onResults: (landmarks: PoseLandmark[]) => void;
  selectedExercise?: ExerciseType;
  modelComplexity?: 0 | 1 | 2;
  smoothLandmarks?: boolean;
  minDetectionConfidence?: number;
  minTrackingConfidence?: number;
}

export const useMediaPipe = ({
  onResults,
  selectedExercise,
  modelComplexity = 1,
  smoothLandmarks = true,
  minDetectionConfidence = 0.5,
  minTrackingConfidence = 0.5,
}: UseMediaPipeOptions) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const poseRef = useRef<Pose | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  // Инициализация MediaPipe Pose
  useEffect(() => {
    const initializeMediaPipe = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Создаем экземпляр Pose
        const pose = new Pose({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
          }
        });

        // Настройка параметров
        await pose.setOptions({
          modelComplexity,
          smoothLandmarks,
          enableSegmentation: false,
          smoothSegmentation: true,
          minDetectionConfidence,
          minTrackingConfidence,
        });

        // Обработчик результатов
        pose.onResults((results) => {
          if (results.poseLandmarks && results.poseLandmarks.length > 0) {
            // Преобразуем MediaPipe landmarks в наш формат
            const landmarks: PoseLandmark[] = results.poseLandmarks.map((landmark) => ({
              x: landmark.x,
              y: landmark.y,
              z: landmark.z || 0,
              visibility: landmark.visibility || 1,
            }));

            onResults(landmarks);
            
            // Рисуем скелет на canvas
            drawSkeleton(results);
          }
        });

        poseRef.current = pose;
        setIsLoading(false);
      } catch (err) {
        console.error('Ошибка инициализации MediaPipe:', err);
        setError('Не удалось загрузить MediaPipe');
        setIsLoading(false);
      }
    };

    initializeMediaPipe();

    return () => {
      if (poseRef.current) {
        poseRef.current.close();
      }
      if (cameraRef.current) {
        cameraRef.current.stop();
      }
    };
  }, [modelComplexity, smoothLandmarks, minDetectionConfidence, minTrackingConfidence]);

  // Рисование скелета на canvas
  const drawSkeleton = (results: { poseLandmarks?: { x: number; y: number; visibility?: number }[] }) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Установка размеров canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Очищаем canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();

    // Зеркальное отражение для соответствия видео
    ctx.scale(-1, 1);
    ctx.translate(-canvas.width, 0);

    if (results.poseLandmarks) {
      // Рисуем соединения (кости)
      drawConnections(ctx, results.poseLandmarks, canvas.width, canvas.height);
      
      // Рисуем ключевые точки
      drawLandmarks(ctx, results.poseLandmarks, canvas.width, canvas.height);
      
      // Рисуем углы суставов для выбранного упражнения
      if (selectedExercise) {
        drawAngles(ctx, results.poseLandmarks, canvas.width, canvas.height);
      }
    }

    ctx.restore();
  };

  // Рисование соединений между точками
  const drawConnections = (
    ctx: CanvasRenderingContext2D, 
    landmarks: { x: number; y: number; visibility?: number }[], 
    width: number, 
    height: number
  ) => {
    // MediaPipe POSE_CONNECTIONS
    const connections = [
      [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], // Левая рука
      [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], // Правая рука
      [11, 23], [12, 24], [23, 24], // Торс
      [23, 25], [25, 27], [27, 29], [27, 31], // Левая нога
      [24, 26], [26, 28], [28, 30], [28, 32], // Правая нога
    ];

    ctx.strokeStyle = '#00FF00';
    ctx.lineWidth = 2;

    connections.forEach(([start, end]) => {
      const startPoint = landmarks[start];
      const endPoint = landmarks[end];

      if (startPoint && endPoint && 
          (startPoint.visibility ?? 1) > 0.5 && (endPoint.visibility ?? 1) > 0.5) {
        ctx.beginPath();
        ctx.moveTo(startPoint.x * width, startPoint.y * height);
        ctx.lineTo(endPoint.x * width, endPoint.y * height);
        ctx.stroke();
      }
    });
  };

  // Рисование ключевых точек
  const drawLandmarks = (
    ctx: CanvasRenderingContext2D, 
    landmarks: { x: number; y: number; visibility?: number }[], 
    width: number, 
    height: number
  ) => {
    landmarks.forEach((landmark, index) => {
      const visibility = landmark.visibility ?? 1;
      if (visibility > 0.5) {
        const x = landmark.x * width;
        const y = landmark.y * height;

        // Цвет в зависимости от типа точки
        let color = '#FF0000'; // По умолчанию красный
        
        if ([11, 12, 13, 14, 15, 16].includes(index)) {
          color = '#00FF00'; // Зеленый для рук
        } else if ([23, 24, 25, 26, 27, 28].includes(index)) {
          color = '#0000FF'; // Синий для ног
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();

        // Подпись точки для отладки
        if (visibility > 0.8) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '10px Arial';
          ctx.fillText(index.toString(), x + 5, y - 5);
        }
      }
    });
  };

  // Рисование углов суставов
  const drawAngles = (
    ctx: CanvasRenderingContext2D,
    landmarks: { x: number; y: number; visibility?: number }[],
    width: number,
    height: number
  ) => {
    // Преобразуем landmarks в формат PoseLandmark для функций расчета углов
    const poseLandmarks: PoseLandmark[] = landmarks.map(landmark => ({
      x: landmark.x,
      y: landmark.y,
      z: 0,
      visibility: landmark.visibility ?? 1
    }));

    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFF00'; // Желтый цвет для углов
    ctx.strokeStyle = '#000000'; // Черная обводка для читаемости
    ctx.lineWidth = 3;

    const drawAngleText = (x: number, y: number, angle: number, label: string) => {
      const displayX = x * width;
      const displayY = y * height;
      
      // Черная обводка
      ctx.strokeText(`${label}: ${Math.round(angle)}°`, displayX, displayY - 10);
      // Желтый текст
      ctx.fillText(`${label}: ${Math.round(angle)}°`, displayX, displayY - 10);
    };

    if (selectedExercise === 'pushups') {
      // Углы локтей для отжиманий
      try {
        const leftElbowAngle = getElbowAngle(poseLandmarks, 'left');
        const rightElbowAngle = getElbowAngle(poseLandmarks, 'right');
        
        // Отображаем углы рядом с локтями
        const leftElbow = landmarks[13]; // LEFT_ELBOW
        const rightElbow = landmarks[14]; // RIGHT_ELBOW
        
        if (leftElbow && (leftElbow.visibility ?? 1) > 0.5) {
          drawAngleText(leftElbow.x, leftElbow.y, leftElbowAngle, 'ЛЛ');
        }
        
        if (rightElbow && (rightElbow.visibility ?? 1) > 0.5) {
          drawAngleText(rightElbow.x, rightElbow.y, rightElbowAngle, 'ПЛ');
        }
      } catch (error) {
        console.warn('Ошибка расчета углов локтей:', error);
      }
    }

    if (selectedExercise === 'squats') {
      // Углы коленей для приседаний
      try {
        const leftKneeAngle = getKneeAngle(poseLandmarks, 'left');
        const rightKneeAngle = getKneeAngle(poseLandmarks, 'right');
        
        // Отображаем углы рядом с коленями
        const leftKnee = landmarks[25]; // LEFT_KNEE
        const rightKnee = landmarks[26]; // RIGHT_KNEE
        
        if (leftKnee && (leftKnee.visibility ?? 1) > 0.5) {
          drawAngleText(leftKnee.x, leftKnee.y, leftKneeAngle, 'ЛК');
        }
        
        if (rightKnee && (rightKnee.visibility ?? 1) > 0.5) {
          drawAngleText(rightKnee.x, rightKnee.y, rightKneeAngle, 'ПК');
        }
      } catch (error) {
        console.warn('Ошибка расчета углов коленей:', error);
      }
    }

    if (selectedExercise === 'plank') {
      // Углы плеч и бедер для планки
      try {
        const leftShoulderAngle = getShoulderAngle(poseLandmarks, 'left');
        const rightShoulderAngle = getShoulderAngle(poseLandmarks, 'right');
        const leftHipAngle = getHipAngle(poseLandmarks, 'left');
        const rightHipAngle = getHipAngle(poseLandmarks, 'right');
        
        // Отображаем углы
        const leftShoulder = landmarks[11]; // LEFT_SHOULDER
        const rightShoulder = landmarks[12]; // RIGHT_SHOULDER
        const leftHip = landmarks[23]; // LEFT_HIP
        const rightHip = landmarks[24]; // RIGHT_HIP
        
        if (leftShoulder && (leftShoulder.visibility ?? 1) > 0.5) {
          drawAngleText(leftShoulder.x, leftShoulder.y, leftShoulderAngle, 'ЛП');
        }
        
        if (rightShoulder && (rightShoulder.visibility ?? 1) > 0.5) {
          drawAngleText(rightShoulder.x, rightShoulder.y, rightShoulderAngle, 'ПП');
        }
        
        if (leftHip && (leftHip.visibility ?? 1) > 0.5) {
          drawAngleText(leftHip.x, leftHip.y, leftHipAngle, 'ЛБ');
        }
        
        if (rightHip && (rightHip.visibility ?? 1) > 0.5) {
          drawAngleText(rightHip.x, rightHip.y, rightHipAngle, 'ПБ');
        }
      } catch (error) {
        console.warn('Ошибка расчета углов для планки:', error);
      }
    }
  };

  // Запуск детекции
  const startDetection = async () => {
    if (!videoRef.current || !poseRef.current || isDetecting) return;

    try {
      setIsDetecting(true);
      setError(null);

      // Инициализация камеры
      const camera = new Camera(videoRef.current, {
        onFrame: async () => {
          if (poseRef.current && videoRef.current) {
            await poseRef.current.send({ image: videoRef.current });
          }
        },
        width: 640,
        height: 480,
      });

      cameraRef.current = camera;
      await camera.start();
    } catch (err) {
      console.error('Ошибка запуска камеры:', err);
      setError('Не удалось запустить камеру');
      setIsDetecting(false);
    }
  };

  // Остановка детекции
  const stopDetection = () => {
    if (cameraRef.current) {
      cameraRef.current.stop();
      cameraRef.current = null;
    }
    setIsDetecting(false);

    // Очищаем canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  return {
    videoRef,
    canvasRef,
    isLoading,
    error,
    isDetecting,
    startDetection,
    stopDetection,
  };
};
