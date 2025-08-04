import type { PoseLandmark } from '../types/motion';

// MediaPipe Pose landmark indices
export const POSE_LANDMARKS = {
  NOSE: 0,
  LEFT_EYE_INNER: 1,
  LEFT_EYE: 2,
  LEFT_EYE_OUTER: 3,
  RIGHT_EYE_INNER: 4,
  RIGHT_EYE: 5,
  RIGHT_EYE_OUTER: 6,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  MOUTH_LEFT: 9,
  MOUTH_RIGHT: 10,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_PINKY: 17,
  RIGHT_PINKY: 18,
  LEFT_INDEX: 19,
  RIGHT_INDEX: 20,
  LEFT_THUMB: 21,
  RIGHT_THUMB: 22,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_HEEL: 29,
  RIGHT_HEEL: 30,
  LEFT_FOOT_INDEX: 31,
  RIGHT_FOOT_INDEX: 32
} as const;

/**
 * Calculate angle between three points
 */
export function calculateAngle(
  point1: PoseLandmark,
  point2: PoseLandmark,
  point3: PoseLandmark
): number {
  const radians = Math.atan2(point3.y - point2.y, point3.x - point2.x) -
                  Math.atan2(point1.y - point2.y, point1.x - point2.x);
  let angle = Math.abs(radians * 180.0 / Math.PI);
  
  if (angle > 180.0) {
    angle = 360 - angle;
  }
  
  return angle;
}

/**
 * Calculate distance between two points
 */
export function calculateDistance(point1: PoseLandmark, point2: PoseLandmark): number {
  return Math.sqrt(
    Math.pow(point2.x - point1.x, 2) + 
    Math.pow(point2.y - point1.y, 2) + 
    Math.pow(point2.z - point1.z, 2)
  );
}

/**
 * Check if landmark is visible
 */
export function isLandmarkVisible(landmark: PoseLandmark, threshold = 0.5): boolean {
  return landmark.visibility > threshold;
}

/**
 * Get shoulder angle (useful for push-ups, planks)
 */
export function getShoulderAngle(landmarks: PoseLandmark[], side: 'left' | 'right'): number {
  const shoulderIdx = side === 'left' ? POSE_LANDMARKS.LEFT_SHOULDER : POSE_LANDMARKS.RIGHT_SHOULDER;
  const elbowIdx = side === 'left' ? POSE_LANDMARKS.LEFT_ELBOW : POSE_LANDMARKS.RIGHT_ELBOW;
  const hipIdx = side === 'left' ? POSE_LANDMARKS.LEFT_HIP : POSE_LANDMARKS.RIGHT_HIP;
  
  return calculateAngle(landmarks[hipIdx], landmarks[shoulderIdx], landmarks[elbowIdx]);
}

/**
 * Get elbow angle (useful for push-ups, pull-ups)
 */
export function getElbowAngle(landmarks: PoseLandmark[], side: 'left' | 'right'): number {
  const shoulderIdx = side === 'left' ? POSE_LANDMARKS.LEFT_SHOULDER : POSE_LANDMARKS.RIGHT_SHOULDER;
  const elbowIdx = side === 'left' ? POSE_LANDMARKS.LEFT_ELBOW : POSE_LANDMARKS.RIGHT_ELBOW;
  const wristIdx = side === 'left' ? POSE_LANDMARKS.LEFT_WRIST : POSE_LANDMARKS.RIGHT_WRIST;
  
  return calculateAngle(landmarks[shoulderIdx], landmarks[elbowIdx], landmarks[wristIdx]);
}

/**
 * Get knee angle (useful for squats, lunges)
 */
export function getKneeAngle(landmarks: PoseLandmark[], side: 'left' | 'right'): number {
  const hipIdx = side === 'left' ? POSE_LANDMARKS.LEFT_HIP : POSE_LANDMARKS.RIGHT_HIP;
  const kneeIdx = side === 'left' ? POSE_LANDMARKS.LEFT_KNEE : POSE_LANDMARKS.RIGHT_KNEE;
  const ankleIdx = side === 'left' ? POSE_LANDMARKS.LEFT_ANKLE : POSE_LANDMARKS.RIGHT_ANKLE;
  
  return calculateAngle(landmarks[hipIdx], landmarks[kneeIdx], landmarks[ankleIdx]);
}

/**
 * Get hip angle (useful for squats, deadlifts)
 */
export function getHipAngle(landmarks: PoseLandmark[], side: 'left' | 'right'): number {
  const shoulderIdx = side === 'left' ? POSE_LANDMARKS.LEFT_SHOULDER : POSE_LANDMARKS.RIGHT_SHOULDER;
  const hipIdx = side === 'left' ? POSE_LANDMARKS.LEFT_HIP : POSE_LANDMARKS.RIGHT_HIP;
  const kneeIdx = side === 'left' ? POSE_LANDMARKS.LEFT_KNEE : POSE_LANDMARKS.RIGHT_KNEE;
  
  return calculateAngle(landmarks[shoulderIdx], landmarks[hipIdx], landmarks[kneeIdx]);
}

/**
 * Check if person is in plank position
 */
export function isPlankPosition(landmarks: PoseLandmark[]): boolean {
  const leftShoulder = landmarks[POSE_LANDMARKS.LEFT_SHOULDER];
  const rightShoulder = landmarks[POSE_LANDMARKS.RIGHT_SHOULDER];
  const leftHip = landmarks[POSE_LANDMARKS.LEFT_HIP];
  const rightHip = landmarks[POSE_LANDMARKS.RIGHT_HIP];
  const leftAnkle = landmarks[POSE_LANDMARKS.LEFT_ANKLE];
  const rightAnkle = landmarks[POSE_LANDMARKS.RIGHT_ANKLE];
  
  // Check if body is relatively straight (shoulders, hips, ankles aligned)
  const shoulderMidpoint = {
    x: (leftShoulder.x + rightShoulder.x) / 2,
    y: (leftShoulder.y + rightShoulder.y) / 2,
    z: (leftShoulder.z + rightShoulder.z) / 2,
    visibility: Math.min(leftShoulder.visibility, rightShoulder.visibility)
  };
  
  const hipMidpoint = {
    x: (leftHip.x + rightHip.x) / 2,
    y: (leftHip.y + rightHip.y) / 2,
    z: (leftHip.z + rightHip.z) / 2,
    visibility: Math.min(leftHip.visibility, rightHip.visibility)
  };
  
  const ankleMidpoint = {
    x: (leftAnkle.x + rightAnkle.x) / 2,
    y: (leftAnkle.y + rightAnkle.y) / 2,
    z: (leftAnkle.z + rightAnkle.z) / 2,
    visibility: Math.min(leftAnkle.visibility, rightAnkle.visibility)
  };
  
  // Calculate the angle of the body line
  const bodyAngle = calculateAngle(ankleMidpoint, hipMidpoint, shoulderMidpoint);
  
  // Body should be relatively straight (более щадящий диапазон)
  return bodyAngle > 140 && bodyAngle < 220;
}

/**
 * Normalize coordinates to screen dimensions
 */
export function normalizeCoordinates(
  landmark: PoseLandmark,
  width: number,
  height: number
): { x: number; y: number } {
  return {
    x: landmark.x * width,
    y: landmark.y * height
  };
}

/**
 * Check if all required landmarks are visible
 */
export function areRequiredLandmarksVisible(
  landmarks: PoseLandmark[],
  requiredIndices: number[],
  threshold = 0.5
): boolean {
  return requiredIndices.every(index => 
    landmarks[index] && isLandmarkVisible(landmarks[index], threshold)
  );
}

/**
 * Get distance between ankles (for star jumps detection)
 */
export function getAnkleDistance(landmarks: PoseLandmark[]): number {
  const leftAnkle = landmarks[POSE_LANDMARKS.LEFT_ANKLE];
  const rightAnkle = landmarks[POSE_LANDMARKS.RIGHT_ANKLE];
  return calculateDistance(leftAnkle, rightAnkle);
}

/**
 * Get wrist height relative to shoulders (for star jumps detection)
 */
export function getWristHeight(landmarks: PoseLandmark[], side: 'left' | 'right'): number {
  const shoulderIdx = side === 'left' ? POSE_LANDMARKS.LEFT_SHOULDER : POSE_LANDMARKS.RIGHT_SHOULDER;
  const wristIdx = side === 'left' ? POSE_LANDMARKS.LEFT_WRIST : POSE_LANDMARKS.RIGHT_WRIST;
  
  const shoulder = landmarks[shoulderIdx];
  const wrist = landmarks[wristIdx];
  
  // Возвращаем разность по Y (отрицательная = рука выше плеча)
  return shoulder.y - wrist.y;
}

/**
 * Check if person is in star jump "star" position
 */
export function isStarJumpStarPosition(landmarks: PoseLandmark[]): boolean {
  try {
    // Проверяем расстояние между лодыжками (ноги разведены)
    const ankleDistance = getAnkleDistance(landmarks);
    
    // Проверяем высоту рук (подняты над плечами)
    const leftWristHeight = getWristHeight(landmarks, 'left');
    const rightWristHeight = getWristHeight(landmarks, 'right');
    
    // Пороговые значения (более щадящие)
    const minAnkleDistance = 0.2; // Минимальное расстояние между лодыжками (было 0.3)
    const minWristHeight = 0.05;  // Минимальная высота рук над плечами (было 0.1)
    
    const legsSpread = ankleDistance > minAnkleDistance;
    const armsRaised = leftWristHeight > minWristHeight && rightWristHeight > minWristHeight;
    
    return legsSpread && armsRaised;
  } catch (error) {
    console.warn('Ошибка в isStarJumpStarPosition:', error);
    return false;
  }
}

/**
 * Check if person is in star jump "start" position (neutral stance)
 */
export function isStarJumpStartPosition(landmarks: PoseLandmark[]): boolean {
  try {
    // Проверяем расстояние между лодыжками (ноги вместе)
    const ankleDistance = getAnkleDistance(landmarks);
    
    // Проверяем высоту рук (опущены)
    const leftWristHeight = getWristHeight(landmarks, 'left');
    const rightWristHeight = getWristHeight(landmarks, 'right');
    
    // Пороговые значения (более щадящие)
    const maxAnkleDistance = 0.2; // Максимальное расстояние между лодыжками (было 0.15)
    const maxWristHeight = 0.0;   // Максимальная высота рук (было -0.05)
    
    const legsTogether = ankleDistance < maxAnkleDistance;
    const armsDown = leftWristHeight < maxWristHeight && rightWristHeight < maxWristHeight;
    
    return legsTogether && armsDown;
  } catch (error) {
    console.warn('Ошибка в isStarJumpStartPosition:', error);
    return false;
  }
}
