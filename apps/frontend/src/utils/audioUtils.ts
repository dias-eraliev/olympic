// Утилиты для работы со звуками в AI-MOTION
export class AudioManager {
  private context: AudioContext | null = null;
  private isEnabled = true;

  constructor() {
    // Создаем AudioContext при первом использовании
    this.initializeAudioContext();
  }

  private initializeAudioContext() {
    try {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.context = new AudioContextClass();
    } catch (error) {
      console.warn('AudioContext не поддерживается:', error);
      this.isEnabled = false;
    }
  }

  // Включение/выключение звуков
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  // Проигрывание звукового сигнала с заданной частотой и длительностью
  private playTone(frequency: number, duration: number, volume: number = 0.3) {
    if (!this.isEnabled || !this.context) return;

    // Возобновляем контекст если он приостановлен
    if (this.context.state === 'suspended') {
      this.context.resume();
    }

    const oscillator = this.context.createOscillator();
    const gainNode = this.context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.context.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0, this.context.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, this.context.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + duration);

    oscillator.start(this.context.currentTime);
    oscillator.stop(this.context.currentTime + duration);
  }

  // Звук успешного повторения
  playRepetitionSound() {
    // Двойной "бип" - восходящий тон
    this.playTone(800, 0.1, 0.4);
    setTimeout(() => {
      this.playTone(1000, 0.15, 0.4);
    }, 120);
  }

  // Звук достижения (каждые 5 повторений)
  playAchievementSound() {
    // Трио восходящих тонов
    this.playTone(600, 0.15, 0.5);
    setTimeout(() => {
      this.playTone(800, 0.15, 0.5);
    }, 100);
    setTimeout(() => {
      this.playTone(1200, 0.25, 0.5);
    }, 200);
  }

  // Звук начала тренировки
  playStartSound() {
    // Восходящая арпеджио
    this.playTone(400, 0.2, 0.3);
    setTimeout(() => {
      this.playTone(600, 0.2, 0.3);
    }, 150);
    setTimeout(() => {
      this.playTone(800, 0.3, 0.3);
    }, 300);
  }

  // Звук окончания тренировки
  playEndSound() {
    // Нисходящая мелодия
    this.playTone(800, 0.2, 0.4);
    setTimeout(() => {
      this.playTone(600, 0.2, 0.4);
    }, 200);
    setTimeout(() => {
      this.playTone(400, 0.4, 0.4);
    }, 400);
  }

  // Звук ошибки/неправильной техники
  playErrorSound() {
    // Низкий предупреждающий тон
    this.playTone(200, 0.3, 0.2);
  }

  // Звук для планки (каждые 10 секунд)
  playPlankMilestoneSound() {
    // Короткий мотивирующий сигнал
    this.playTone(1000, 0.1, 0.3);
    setTimeout(() => {
      this.playTone(1200, 0.1, 0.3);
    }, 120);
  }

  // Звук рекорда
  playRecordSound() {
    // Праздничная мелодия
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    notes.forEach((note, index) => {
      setTimeout(() => {
        this.playTone(note, 0.3, 0.4);
      }, index * 150);
    });
  }

  // Мягкий звук коррекции техники
  playCorrectionSound() {
    // Мягкий напоминающий тон
    this.playTone(500, 0.2, 0.15);
  }

  // Очистка ресурсов
  dispose() {
    if (this.context && this.context.state !== 'closed') {
      this.context.close();
    }
  }
}

// Создаем единственный экземпляр для всего приложения
export const audioManager = new AudioManager();

// Типы звуковых событий
export type AudioEventType = 
  | 'repetition'      // Засчитано повторение
  | 'achievement'     // Достижение (каждые 5 повторений)
  | 'start'          // Начало тренировки
  | 'end'            // Конец тренировки
  | 'error'          // Ошибка в технике
  | 'plank_milestone' // Планка - каждые 10 секунд
  | 'record'         // Новый рекорд
  | 'correction';    // Мягкая коррекция

// Функция для проигрывания звука по типу события
export const playAudioEvent = (eventType: AudioEventType) => {
  switch (eventType) {
    case 'repetition':
      audioManager.playRepetitionSound();
      break;
    case 'achievement':
      audioManager.playAchievementSound();
      break;
    case 'start':
      audioManager.playStartSound();
      break;
    case 'end':
      audioManager.playEndSound();
      break;
    case 'error':
      audioManager.playErrorSound();
      break;
    case 'plank_milestone':
      audioManager.playPlankMilestoneSound();
      break;
    case 'record':
      audioManager.playRecordSound();
      break;
    case 'correction':
      audioManager.playCorrectionSound();
      break;
  }
};
