import type { PoseLandmark, ExerciseDetectionResult } from '../types/motion';
import { 
  getElbowAngle, 
  getKneeAngle,
  isPlankPosition,
  isStarJumpStarPosition,
  isStarJumpStartPosition,
  getAnkleDistance,
  getWristHeight,
  POSE_LANDMARKS,
  areRequiredLandmarksVisible 
} from './poseUtils';
import { playAudioEvent } from './audioUtils';

interface ExerciseState {
  phase: 'up' | 'down' | 'transition';
  repetitionCount: number;
  lastPhaseChange: number;
  isValidForm: boolean;
}

class PushUpDetector {
  private state: ExerciseState = {
    phase: 'up',
    repetitionCount: 0,
    lastPhaseChange: Date.now(),
    isValidForm: false
  };

  private readonly ELBOW_ANGLE_UP = 140; // Extended arms (более щадящий)
  private readonly ELBOW_ANGLE_DOWN = 110; // Bent arms (более щадящий)

  detect(landmarks: PoseLandmark[]): ExerciseDetectionResult {
    const requiredLandmarks = [
      POSE_LANDMARKS.LEFT_SHOULDER,
      POSE_LANDMARKS.RIGHT_SHOULDER,
      POSE_LANDMARKS.LEFT_ELBOW,
      POSE_LANDMARKS.RIGHT_ELBOW,
      POSE_LANDMARKS.LEFT_WRIST,
      POSE_LANDMARKS.RIGHT_WRIST,
      POSE_LANDMARKS.LEFT_HIP,
      POSE_LANDMARKS.RIGHT_HIP
    ];

    if (!areRequiredLandmarksVisible(landmarks, requiredLandmarks)) {
      return {
        isValidPosition: false,
        repetitionCount: this.state.repetitionCount,
        formAccuracy: 0,
        feedback: ['Убедитесь, что вы полностью видны в кадре'],
        phase: this.state.phase
      };
    }

    const leftElbowAngle = getElbowAngle(landmarks, 'left');
    const rightElbowAngle = getElbowAngle(landmarks, 'right');
    const avgElbowAngle = (leftElbowAngle + rightElbowAngle) / 2;

    const isInPlank = isPlankPosition(landmarks);
    const feedback: string[] = [];
    let formAccuracy = 0;

    // Check if in plank position
    if (!isInPlank) {
      feedback.push('Держите тело прямо, как планка');
      formAccuracy = 0.3;
    } else {
      formAccuracy = 0.7;
    }

    // Determine current phase
    let currentPhase: 'up' | 'down' | 'transition' = 'transition';
    
    if (avgElbowAngle > this.ELBOW_ANGLE_UP) {
      currentPhase = 'up';
      if (isInPlank) {
        formAccuracy = Math.max(formAccuracy, 0.9);
      }
    } else if (avgElbowAngle < this.ELBOW_ANGLE_DOWN) {
      currentPhase = 'down';
      feedback.push('Отлично! Опускайтесь ниже');
      if (isInPlank) {
        formAccuracy = Math.max(formAccuracy, 0.8);
      }
    }

    // Check for repetition completion
    const now = Date.now();
    if (this.state.phase === 'down' && currentPhase === 'up' && 
        now - this.state.lastPhaseChange > 500) { // Prevent rapid counting
      this.state.repetitionCount++;
      this.state.lastPhaseChange = now;
      feedback.push(`Отжимание ${this.state.repetitionCount} засчитано!`);
      
      // Звуковое уведомление
      if (this.state.repetitionCount % 5 === 0) {
        playAudioEvent('achievement'); // Каждые 5 повторений
      } else {
        playAudioEvent('repetition'); // Обычное повторение
      }
    }

    // Update state
    if (currentPhase !== 'transition' && currentPhase !== this.state.phase) {
      this.state.phase = currentPhase;
      this.state.lastPhaseChange = now;
    }

    // Additional form feedback
    if (Math.abs(leftElbowAngle - rightElbowAngle) > 20) {
      feedback.push('Держите руки симметрично');
      formAccuracy *= 0.8;
    }

    return {
      isValidPosition: isInPlank,
      repetitionCount: this.state.repetitionCount,
      formAccuracy: Math.round(formAccuracy * 100),
      feedback,
      phase: this.state.phase
    };
  }

  reset(): void {
    this.state = {
      phase: 'up',
      repetitionCount: 0,
      lastPhaseChange: Date.now(),
      isValidForm: false
    };
  }
}

class SquatDetector {
  private state: ExerciseState = {
    phase: 'up',
    repetitionCount: 0,
    lastPhaseChange: Date.now(),
    isValidForm: false
  };

  private readonly KNEE_ANGLE_UP = 140; // Standing position (более щадящий)
  private readonly KNEE_ANGLE_DOWN = 120; // Squat position (более щадящий)

  detect(landmarks: PoseLandmark[]): ExerciseDetectionResult {
    const requiredLandmarks = [
      POSE_LANDMARKS.LEFT_HIP,
      POSE_LANDMARKS.RIGHT_HIP,
      POSE_LANDMARKS.LEFT_KNEE,
      POSE_LANDMARKS.RIGHT_KNEE,
      POSE_LANDMARKS.LEFT_ANKLE,
      POSE_LANDMARKS.RIGHT_ANKLE
    ];

    if (!areRequiredLandmarksVisible(landmarks, requiredLandmarks)) {
      return {
        isValidPosition: false,
        repetitionCount: this.state.repetitionCount,
        formAccuracy: 0,
        feedback: ['Убедитесь, что ваши ноги видны в кадре'],
        phase: this.state.phase
      };
    }

    const leftKneeAngle = getKneeAngle(landmarks, 'left');
    const rightKneeAngle = getKneeAngle(landmarks, 'right');
    const avgKneeAngle = (leftKneeAngle + rightKneeAngle) / 2;

    const feedback: string[] = [];
    let formAccuracy = 0.5;

    // Determine current phase
    let currentPhase: 'up' | 'down' | 'transition' = 'transition';
    
    if (avgKneeAngle > this.KNEE_ANGLE_UP) {
      currentPhase = 'up';
      formAccuracy = 0.8;
    } else if (avgKneeAngle < this.KNEE_ANGLE_DOWN) {
      currentPhase = 'down';
      feedback.push('Отлично! Глубокий присед');
      formAccuracy = 0.9;
    }

    // Check for repetition completion
    const now = Date.now();
    if (this.state.phase === 'down' && currentPhase === 'up' && 
        now - this.state.lastPhaseChange > 800) {
      this.state.repetitionCount++;
      this.state.lastPhaseChange = now;
      feedback.push(`Присед ${this.state.repetitionCount} засчитан!`);
      
      // Звуковое уведомление
      if (this.state.repetitionCount % 5 === 0) {
        playAudioEvent('achievement'); // Каждые 5 повторений
      } else {
        playAudioEvent('repetition'); // Обычное повторение
      }
    }

    // Update state
    if (currentPhase !== 'transition' && currentPhase !== this.state.phase) {
      this.state.phase = currentPhase;
      this.state.lastPhaseChange = now;
    }

    // Form feedback
    if (Math.abs(leftKneeAngle - rightKneeAngle) > 15) {
      feedback.push('Приседайте симметрично');
      formAccuracy *= 0.8;
    }

    return {
      isValidPosition: true,
      repetitionCount: this.state.repetitionCount,
      formAccuracy: Math.round(formAccuracy * 100),
      feedback,
      phase: this.state.phase
    };
  }

  reset(): void {
    this.state = {
      phase: 'up',
      repetitionCount: 0,
      lastPhaseChange: Date.now(),
      isValidForm: false
    };
  }
}

class PlankDetector {
  private startTime: number | null = null;
  private currentDuration = 0;
  private lastMilestone = 0;

  detect(landmarks: PoseLandmark[]): ExerciseDetectionResult {
    const requiredLandmarks = [
      POSE_LANDMARKS.LEFT_SHOULDER,
      POSE_LANDMARKS.RIGHT_SHOULDER,
      POSE_LANDMARKS.LEFT_HIP,
      POSE_LANDMARKS.RIGHT_HIP,
      POSE_LANDMARKS.LEFT_ANKLE,
      POSE_LANDMARKS.RIGHT_ANKLE
    ];

    if (!areRequiredLandmarksVisible(landmarks, requiredLandmarks)) {
      return {
        isValidPosition: false,
        repetitionCount: 0,
        formAccuracy: 0,
        feedback: ['Убедитесь, что вы полностью видны в кадре'],
        phase: 'hold'
      };
    }

    const isInPlank = isPlankPosition(landmarks);
    const feedback: string[] = [];
    let formAccuracy = 0;

    if (isInPlank) {
      if (this.startTime === null) {
        this.startTime = Date.now();
        this.lastMilestone = 0;
        feedback.push('Планка началась! Держите позицию');
      }
      
      this.currentDuration = Math.floor((Date.now() - this.startTime!) / 1000);
      formAccuracy = 90;
      feedback.push(`Время: ${this.currentDuration}с`);
      
      // Звуковые уведомления каждые 10 секунд
      if (this.currentDuration > 0 && this.currentDuration % 10 === 0 && this.currentDuration > this.lastMilestone) {
        this.lastMilestone = this.currentDuration;
        playAudioEvent('plank_milestone');
        feedback.push(`${this.currentDuration} секунд! Продолжайте!`);
      }
      
      if (this.currentDuration > 10) {
        feedback.push('Отлично! Продолжайте!');
      }
    } else {
      if (this.startTime !== null) {
        feedback.push(`Планка завершена! Время: ${this.currentDuration}с`);
        
        // Звук завершения планки
        if (this.currentDuration >= 30) {
          playAudioEvent('achievement'); // Хороший результат
        } else if (this.currentDuration >= 10) {
          playAudioEvent('repetition'); // Обычный результат
        }
      } else {
        feedback.push('Примите позицию планки');
      }
      formAccuracy = 30;
      this.startTime = null;
      this.lastMilestone = 0;
    }

    return {
      isValidPosition: isInPlank,
      repetitionCount: this.currentDuration,
      formAccuracy,
      feedback,
      phase: 'hold'
    };
  }

  reset(): void {
    this.startTime = null;
    this.currentDuration = 0;
    this.lastMilestone = 0;
  }
}

class StarJumpDetector {
  private state: ExerciseState = {
    phase: 'up', // 'up' = start position, 'down' = star position
    repetitionCount: 0,
    lastPhaseChange: Date.now(),
    isValidForm: false
  };

  detect(landmarks: PoseLandmark[]): ExerciseDetectionResult {
    const requiredLandmarks = [
      POSE_LANDMARKS.LEFT_SHOULDER,
      POSE_LANDMARKS.RIGHT_SHOULDER,
      POSE_LANDMARKS.LEFT_WRIST,
      POSE_LANDMARKS.RIGHT_WRIST,
      POSE_LANDMARKS.LEFT_ANKLE,
      POSE_LANDMARKS.RIGHT_ANKLE
    ];

    if (!areRequiredLandmarksVisible(landmarks, requiredLandmarks)) {
      return {
        isValidPosition: false,
        repetitionCount: this.state.repetitionCount,
        formAccuracy: 0,
        feedback: ['Убедитесь, что вы полностью видны в кадре'],
        phase: this.state.phase
      };
    }

    const isInStartPosition = isStarJumpStartPosition(landmarks);
    const isInStarPosition = isStarJumpStarPosition(landmarks);
    
    const feedback: string[] = [];
    let formAccuracy = 0;

    // Determine current phase
    let currentPhase: 'up' | 'down' | 'transition' = 'transition';
    
    if (isInStartPosition) {
      currentPhase = 'up';
      formAccuracy = 0.8;
      feedback.push('Исходная позиция');
    } else if (isInStarPosition) {
      currentPhase = 'down';
      formAccuracy = 0.9;
      feedback.push('Отлично! Звездочка!');
    } else {
      // В переходном состоянии
      formAccuracy = 0.5;
      
      // Даем советы по улучшению техники
      const ankleDistance = getAnkleDistance(landmarks);
      const leftWristHeight = getWristHeight(landmarks, 'left');
      const rightWristHeight = getWristHeight(landmarks, 'right');
      
      if (ankleDistance < 0.2) {
        feedback.push('Разводите ноги шире!');
      }
      if (leftWristHeight < 0.05 || rightWristHeight < 0.05) {
        feedback.push('Поднимайте руки выше!');
      }
    }

    // Check for repetition completion
    const now = Date.now();
    if (this.state.phase === 'down' && currentPhase === 'up' && 
        now - this.state.lastPhaseChange > 300) { // Быстрее чем другие упражнения
      this.state.repetitionCount++;
      this.state.lastPhaseChange = now;
      feedback.push(`Прыжок ${this.state.repetitionCount} засчитан!`);
      
      // Звуковое уведомление
      if (this.state.repetitionCount % 10 === 0) {
        playAudioEvent('achievement'); // Каждые 10 повторений
      } else {
        playAudioEvent('repetition'); // Обычное повторение
      }
    }

    // Update state
    if (currentPhase !== 'transition' && currentPhase !== this.state.phase) {
      this.state.phase = currentPhase;
      this.state.lastPhaseChange = now;
    }

    // Additional form feedback
    const leftWristHeight = getWristHeight(landmarks, 'left');
    const rightWristHeight = getWristHeight(landmarks, 'right');
    
    // Проверка симметрии
    if (Math.abs(leftWristHeight - rightWristHeight) > 0.1) {
      feedback.push('Поднимайте руки симметрично');
      formAccuracy *= 0.9;
    }

    // Мотивирующие сообщения
    if (this.state.repetitionCount > 0) {
      if (this.state.repetitionCount % 20 === 0) {
        feedback.push('Отличный темп! Продолжайте!');
      } else if (this.state.repetitionCount % 50 === 0) {
        feedback.push('Невероятно! Вы супер!');
      }
    }

    const isValidPosition = isInStartPosition || isInStarPosition;

    return {
      isValidPosition,
      repetitionCount: this.state.repetitionCount,
      formAccuracy: Math.round(formAccuracy * 100),
      feedback,
      phase: this.state.phase
    };
  }

  reset(): void {
    this.state = {
      phase: 'up',
      repetitionCount: 0,
      lastPhaseChange: Date.now(),
      isValidForm: false
    };
  }
}

export { PushUpDetector, SquatDetector, PlankDetector, StarJumpDetector };
