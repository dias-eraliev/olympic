// Функция для вычисления евклидова расстояния между дескрипторами
export function euclideanDistance(a: Float32Array, b: Float32Array): number {
  if (a.length !== b.length) {
    throw new Error('Descriptors must have the same length');
  }
  
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }
  
  return Math.sqrt(sum);
}

// Функция для нормализации дескриптора лица
export function normalizeDescriptor(descriptor: Float32Array): Float32Array {
  const magnitude = Math.sqrt(descriptor.reduce((sum, val) => sum + val * val, 0));
  return new Float32Array(descriptor.map(val => val / magnitude));
}

// Функция для сравнения дескрипторов с порогом
export function compareFaceDescriptors(
  descriptor1: Float32Array,
  descriptor2: Float32Array,
  threshold: number = 0.6
): { match: boolean; distance: number; confidence: number } {
  const distance = euclideanDistance(descriptor1, descriptor2);
  const match = distance < threshold;
  const confidence = match ? Math.max(0, (1 - distance / threshold) * 100) : 0;
  
  return { match, distance, confidence };
}
