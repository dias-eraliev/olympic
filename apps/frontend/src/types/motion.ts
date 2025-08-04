export interface PoseLandmark {
  x: number;
  y: number;
  z: number;
  visibility: number;
}

export interface Pose {
  landmarks: PoseLandmark[];
  worldLandmarks: PoseLandmark[];
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  targetMuscles: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
}

export interface WorkoutSession {
  id: string;
  exerciseId: string;
  startTime: Date;
  endTime?: Date;
  repetitions: number;
  correctForm: number; // percentage
  averageSpeed: number; // reps per minute
  totalDuration: number; // seconds
  calories?: number;
}

export interface ExerciseDetectionResult {
  isValidPosition: boolean;
  repetitionCount: number;
  formAccuracy: number; // 0-100
  feedback: string[];
  phase: 'up' | 'down' | 'hold' | 'transition';
}

export interface MotionAnalytics {
  totalWorkouts: number;
  totalRepetitions: number;
  averageFormAccuracy: number;
  favoriteExercise: string;
  weeklyProgress: {
    date: string;
    repetitions: number;
    accuracy: number;
  }[];
}

export type ExerciseType = 
  | 'pushups'
  | 'squats'
  | 'plank'
  | 'pullups'
  | 'lunges'
  | 'jumping_jacks'
  | 'burpees';

export interface CameraConfig {
  width: number;
  height: number;
  facingMode: 'user' | 'environment';
}

export interface PoseDetectionConfig {
  modelComplexity: 0 | 1 | 2;
  smoothLandmarks: boolean;
  enableSegmentation: boolean;
  minDetectionConfidence: number;
  minTrackingConfidence: number;
}
