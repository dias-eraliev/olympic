import type { 
  District, 
  Club, 
  MeasurementPoint, 
  Athlete, 
  Competition, 
  TalentCandidate, 
  KPI, 
  User,
  AuditEvent,
  Integration
} from '../types';

// Моковые данные для Западно-Казахстанской области
export const mockDistricts: District[] = [
  {
    id: '1',
    name: 'Уральск',
    responsiblePerson: 'Нурсултан Абдуллаев',
    email: 'n.abdullaev@uralsk.gov.kz',
    phone: '+7 (7112) 50-45-67',
    schoolsCount: 45,
    clubsCount: 12,
    measurementPoints: 8,
    kpiCoverage: 78.5,
    issues: ['Недостаток оборудования в 2 пунктах', 'Просрочены медосмотры у 15 спортсменов'],
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Аксай',
    responsiblePerson: 'Айгуль Смагулова',
    email: 'a.smagulova@aksay.gov.kz',
    phone: '+7 (7132) 41-23-45',
    schoolsCount: 18,
    clubsCount: 5,
    measurementPoints: 3,
    kpiCoverage: 65.2,
    issues: ['Требуется дополнительный тренер по легкой атлетике'],
    createdAt: new Date('2024-01-15')
  },
  {
    id: '3',
    name: 'Теректы',
    responsiblePerson: 'Ербол Казыбаев',
    email: 'e.kazybaev@terekty.gov.kz',
    phone: '+7 (7143) 32-14-56',
    schoolsCount: 12,
    clubsCount: 3,
    measurementPoints: 2,
    kpiCoverage: 58.7,
    issues: [],
    createdAt: new Date('2024-01-15')
  }
];

export const mockClubs: Club[] = [
  {
    id: '1',
    name: 'ДЮСШ №1 им. Б. Момышулы',
    districtId: '1',
    address: 'г. Уральск, ул. Достык, 124',
    sports: [
      {
        id: 'boxing',
        name: 'Бокс',
        category: 'Единоборства',
        ageGroups: [],
        standards: []
      },
      {
        id: 'wrestling',
        name: 'Вольная борьба',
        category: 'Единоборства',
        ageGroups: [],
        standards: []
      }
    ],
    onboardingStatus: 'completed',
    groupsCount: 8,
    coachesCount: 4,
    enrollmentQuota: 120,
    currentEnrollment: 98,
    createdAt: new Date('2024-01-20')
  },
  {
    id: '2',
    name: 'Легкоатлетический клуб "Жас Барыс"',
    districtId: '1',
    address: 'г. Уральск, пр. Н. Назарбаева, 89',
    sports: [
      {
        id: 'athletics',
        name: 'Легкая атлетика',
        category: 'Циклические виды',
        ageGroups: [],
        standards: []
      }
    ],
    onboardingStatus: 'in_progress',
    groupsCount: 6,
    coachesCount: 3,
    enrollmentQuota: 80,
    currentEnrollment: 72,
    createdAt: new Date('2024-02-05')
  },
  {
    id: '3',
    name: 'Плавательный клуб "Дельфин"',
    districtId: '1',
    address: 'г. Уральск, ул. Курмангазы, 45',
    sports: [
      {
        id: 'swimming',
        name: 'Плавание',
        category: 'Водные виды',
        ageGroups: [],
        standards: []
      }
    ],
    onboardingStatus: 'completed',
    groupsCount: 5,
    coachesCount: 2,
    enrollmentQuota: 60,
    currentEnrollment: 55,
    createdAt: new Date('2024-01-30')
  }
];

export const mockMeasurementPoints: MeasurementPoint[] = [
  // Уральск
  {
    id: '1',
    name: 'Центр тестирования №1',
    address: 'г. Уральск, ул. Абая, 156',
    districtId: '1',
    equipment: [
      { id: 'eq1', name: 'Хронометр электронный', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-15') },
      { id: 'eq2', name: 'Динамометр кистевой', type: 'strength', status: 'working', lastMaintenance: new Date('2024-07-10') },
      { id: 'eq3', name: 'Ростомер медицинский', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-12') }
    ],
    dailySlots: 32,
    utilization: 87.5,
    sla: 95.2,
    responsiblePerson: 'Марат Жусупов',
    schedule: [
      { dayOfWeek: 1, startTime: '09:00', endTime: '18:00', slotsPerHour: 4 },
      { dayOfWeek: 2, startTime: '09:00', endTime: '18:00', slotsPerHour: 4 },
      { dayOfWeek: 3, startTime: '09:00', endTime: '18:00', slotsPerHour: 4 },
      { dayOfWeek: 4, startTime: '09:00', endTime: '18:00', slotsPerHour: 4 },
      { dayOfWeek: 5, startTime: '09:00', endTime: '17:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '2',
    name: 'Спортивный комплекс "Жайык"',
    address: 'г. Уральск, пр. Абылхайыр хана, 78',
    districtId: '1',
    equipment: [
      { id: 'eq4', name: 'Беговая дорожка с фотофинишем', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-20') },
      { id: 'eq5', name: 'Тензометрическая платформа', type: 'strength', status: 'working', lastMaintenance: new Date('2024-07-18') }
    ],
    dailySlots: 24,
    utilization: 75.0,
    sla: 92.8,
    responsiblePerson: 'Асель Турганова',
    schedule: [
      { dayOfWeek: 1, startTime: '10:00', endTime: '17:00', slotsPerHour: 3 },
      { dayOfWeek: 2, startTime: '10:00', endTime: '17:00', slotsPerHour: 3 },
      { dayOfWeek: 3, startTime: '10:00', endTime: '17:00', slotsPerHour: 3 }
    ],
    status: 'active'
  },
  {
    id: '3',
    name: 'ДЮСШ им. Б. Момышулы',
    address: 'г. Уральск, ул. Достык, 124',
    districtId: '1',
    equipment: [
      { id: 'eq6', name: 'Весы электронные', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-25') },
      { id: 'eq7', name: 'Гониометр электронный', type: 'flexibility', status: 'maintenance', lastMaintenance: new Date('2024-06-15') }
    ],
    dailySlots: 20,
    utilization: 65.0,
    sla: 88.3,
    responsiblePerson: 'Ермек Нурланов',
    schedule: [
      { dayOfWeek: 1, startTime: '14:00', endTime: '19:00', slotsPerHour: 4 },
      { dayOfWeek: 3, startTime: '14:00', endTime: '19:00', slotsPerHour: 4 },
      { dayOfWeek: 5, startTime: '14:00', endTime: '19:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '4',
    name: 'Легкоатлетический манеж',
    address: 'г. Уральск, ул. Курмангазы, 89',
    districtId: '1',
    equipment: [
      { id: 'eq8', name: 'Стартовые колодки с датчиками', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-22') },
      { id: 'eq9', name: 'Измеритель прыжка в длину', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-20') }
    ],
    dailySlots: 28,
    utilization: 78.6,
    sla: 91.7,
    responsiblePerson: 'Гульнара Омарова',
    schedule: [
      { dayOfWeek: 2, startTime: '08:00', endTime: '16:00', slotsPerHour: 4 },
      { dayOfWeek: 4, startTime: '08:00', endTime: '16:00', slotsPerHour: 4 },
      { dayOfWeek: 6, startTime: '09:00', endTime: '15:00', slotsPerHour: 3 }
    ],
    status: 'active'
  },
  {
    id: '5',
    name: 'Бассейн "Нептун"',
    address: 'г. Уральск, ул. Молдагуловой, 45',
    districtId: '1',
    equipment: [
      { id: 'eq10', name: 'Секундомер для плавания', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-28') },
      { id: 'eq11', name: 'Подводная камера', type: 'video', status: 'working', lastMaintenance: new Date('2024-07-15') }
    ],
    dailySlots: 16,
    utilization: 93.8,
    sla: 97.1,
    responsiblePerson: 'Данияр Есенов',
    schedule: [
      { dayOfWeek: 1, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 3, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 5, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '6',
    name: 'Дворец единоборств',
    address: 'г. Уральск, пр. Достык, 201',
    districtId: '1',
    equipment: [
      { id: 'eq12', name: 'Боксерская груша с датчиками', type: 'strength', status: 'working', lastMaintenance: new Date('2024-07-30') },
      { id: 'eq13', name: 'Татами с весами', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-25') }
    ],
    dailySlots: 36,
    utilization: 69.4,
    sla: 89.2,
    responsiblePerson: 'Амир Касымов',
    schedule: [
      { dayOfWeek: 1, startTime: '10:00', endTime: '19:00', slotsPerHour: 4 },
      { dayOfWeek: 2, startTime: '10:00', endTime: '19:00', slotsPerHour: 4 },
      { dayOfWeek: 3, startTime: '10:00', endTime: '19:00', slotsPerHour: 4 },
      { dayOfWeek: 4, startTime: '10:00', endTime: '19:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '7',
    name: 'Теннисный центр "Ace"',
    address: 'г. Уральск, ул. Евразия, 67',
    districtId: '1',
    equipment: [
      { id: 'eq14', name: 'Радар скорости мяча', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-26') },
      { id: 'eq15', name: 'Анализатор техники удара', type: 'video', status: 'working', lastMaintenance: new Date('2024-07-20') }
    ],
    dailySlots: 12,
    utilization: 83.3,
    sla: 94.6,
    responsiblePerson: 'Лаура Жанибекова',
    schedule: [
      { dayOfWeek: 6, startTime: '10:00', endTime: '16:00', slotsPerHour: 2 },
      { dayOfWeek: 7, startTime: '10:00', endTime: '16:00', slotsPerHour: 2 }
    ],
    status: 'active'
  },
  {
    id: '8',
    name: 'Гимнастический зал "Грация"',
    address: 'г. Уральск, ул. Сарайшык, 33',
    districtId: '1',
    equipment: [
      { id: 'eq16', name: 'Гимнастический мостик с датчиками', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-29') },
      { id: 'eq17', name: 'Система видеоанализа', type: 'video', status: 'working', lastMaintenance: new Date('2024-07-22') }
    ],
    dailySlots: 18,
    utilization: 72.2,
    sla: 91.8,
    responsiblePerson: 'Айжан Сулейменова',
    schedule: [
      { dayOfWeek: 2, startTime: '15:00', endTime: '21:00', slotsPerHour: 3 },
      { dayOfWeek: 4, startTime: '15:00', endTime: '21:00', slotsPerHour: 3 }
    ],
    status: 'active'
  },

  // Аксай
  {
    id: '9',
    name: 'Центр спорта Аксай',
    address: 'г. Аксай, ул. Абая, 12',
    districtId: '2',
    equipment: [
      { id: 'eq18', name: 'Универсальный тренажер', type: 'strength', status: 'working', lastMaintenance: new Date('2024-07-24') },
      { id: 'eq19', name: 'Электронные весы', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-21') }
    ],
    dailySlots: 24,
    utilization: 62.5,
    sla: 87.9,
    responsiblePerson: 'Нурлан Бектуров',
    schedule: [
      { dayOfWeek: 1, startTime: '09:00', endTime: '17:00', slotsPerHour: 3 },
      { dayOfWeek: 3, startTime: '09:00', endTime: '17:00', slotsPerHour: 3 },
      { dayOfWeek: 5, startTime: '09:00', endTime: '17:00', slotsPerHour: 3 }
    ],
    status: 'active'
  },
  {
    id: '10',
    name: 'ДЮСШ Аксай',
    address: 'г. Аксай, ул. Жастар, 45',
    districtId: '2',
    equipment: [
      { id: 'eq20', name: 'Беговая дорожка', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-27') },
      { id: 'eq21', name: 'Тест на гибкость', type: 'flexibility', status: 'maintenance', lastMaintenance: new Date('2024-06-20') }
    ],
    dailySlots: 20,
    utilization: 70.0,
    sla: 89.5,
    responsiblePerson: 'Сауле Абишева',
    schedule: [
      { dayOfWeek: 2, startTime: '14:00', endTime: '18:00', slotsPerHour: 5 },
      { dayOfWeek: 4, startTime: '14:00', endTime: '18:00', slotsPerHour: 5 }
    ],
    status: 'active'
  },
  {
    id: '11',
    name: 'Стадион "Ак жол"',
    address: 'г. Аксай, ул. Стадионная, 1',
    districtId: '2',
    equipment: [
      { id: 'eq22', name: 'Фотофиниш система', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-23') },
      { id: 'eq23', name: 'Электронный стартер', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-19') }
    ],
    dailySlots: 32,
    utilization: 59.4,
    sla: 86.3,
    responsiblePerson: 'Болат Рахимов',
    schedule: [
      { dayOfWeek: 6, startTime: '08:00', endTime: '16:00', slotsPerHour: 4 },
      { dayOfWeek: 7, startTime: '08:00', endTime: '16:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '12',
    name: 'Футбольное поле "Барыс"',
    address: 'г. Аксай, ул. Спортивная, 8',
    districtId: '2',
    equipment: [
      { id: 'eq24', name: 'GPS трекеры', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-31') },
      { id: 'eq25', name: 'Измеритель скорости бега', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-26') }
    ],
    dailySlots: 16,
    utilization: 81.3,
    sla: 93.2,
    responsiblePerson: 'Ерлан Садыков',
    schedule: [
      { dayOfWeek: 3, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 5, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '13',
    name: 'Волейбольный зал',
    address: 'г. Аксай, ул. Молодежная, 23',
    districtId: '2',
    equipment: [
      { id: 'eq26', name: 'Измеритель высоты прыжка', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-28') },
      { id: 'eq27', name: 'Радар скорости мяча', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-25') }
    ],
    dailySlots: 14,
    utilization: 64.3,
    sla: 88.7,
    responsiblePerson: 'Алма Нурахметова',
    schedule: [
      { dayOfWeek: 1, startTime: '18:00', endTime: '21:00', slotsPerHour: 2 },
      { dayOfWeek: 4, startTime: '18:00', endTime: '21:00', slotsPerHour: 2 }
    ],
    status: 'active'
  },

  // Теректы
  {
    id: '14',
    name: 'Спорткомплекс Теректы',
    address: 'п. Теректы, ул. Центральная, 15',
    districtId: '3',
    equipment: [
      { id: 'eq28', name: 'Многофункциональный тренажер', type: 'strength', status: 'working', lastMaintenance: new Date('2024-07-30') },
      { id: 'eq29', name: 'Ростомер', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-27') }
    ],
    dailySlots: 18,
    utilization: 55.6,
    sla: 84.2,
    responsiblePerson: 'Жанат Омаров',
    schedule: [
      { dayOfWeek: 2, startTime: '15:00', endTime: '18:00', slotsPerHour: 6 },
      { dayOfWeek: 4, startTime: '15:00', endTime: '18:00', slotsPerHour: 6 }
    ],
    status: 'active'
  },
  {
    id: '15',
    name: 'Школьный спортзал №1',
    address: 'п. Теректы, ул. Школьная, 3',
    districtId: '3',
    equipment: [
      { id: 'eq30', name: 'Секундомер электронный', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-26') },
      { id: 'eq31', name: 'Весы напольные', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-24') }
    ],
    dailySlots: 12,
    utilization: 66.7,
    sla: 90.8,
    responsiblePerson: 'Мария Петрова',
    schedule: [
      { dayOfWeek: 1, startTime: '14:00', endTime: '17:00', slotsPerHour: 4 },
      { dayOfWeek: 3, startTime: '14:00', endTime: '17:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },

  // Дополнительные пункты для общего количества 25
  {
    id: '16',
    name: 'Фитнес-центр "Олимп"',
    address: 'г. Уральск, ул. Желтоксан, 88',
    districtId: '1',
    equipment: [
      { id: 'eq32', name: 'Кардиомонитор', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-31') },
      { id: 'eq33', name: 'Тренажер для силовых тестов', type: 'strength', status: 'working', lastMaintenance: new Date('2024-07-29') }
    ],
    dailySlots: 40,
    utilization: 85.0,
    sla: 96.3,
    responsiblePerson: 'Ренат Калиев',
    schedule: [
      { dayOfWeek: 1, startTime: '07:00', endTime: '22:00', slotsPerHour: 3 },
      { dayOfWeek: 2, startTime: '07:00', endTime: '22:00', slotsPerHour: 3 },
      { dayOfWeek: 3, startTime: '07:00', endTime: '22:00', slotsPerHour: 3 },
      { dayOfWeek: 4, startTime: '07:00', endTime: '22:00', slotsPerHour: 3 },
      { dayOfWeek: 5, startTime: '07:00', endTime: '22:00', slotsPerHour: 3 }
    ],
    status: 'active'
  },
  {
    id: '17',
    name: 'Центр водных видов спорта',
    address: 'г. Уральск, ул. Набережная, 12',
    districtId: '1',
    equipment: [
      { id: 'eq34', name: 'Хронометр для плавания Pro', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-28') },
      { id: 'eq35', name: 'Подводная видеосистема', type: 'video', status: 'working', lastMaintenance: new Date('2024-07-25') }
    ],
    dailySlots: 22,
    utilization: 90.9,
    sla: 98.1,
    responsiblePerson: 'Айгерим Токтарова',
    schedule: [
      { dayOfWeek: 1, startTime: '06:00', endTime: '22:00', slotsPerHour: 2 },
      { dayOfWeek: 2, startTime: '06:00', endTime: '22:00', slotsPerHour: 2 },
      { dayOfWeek: 3, startTime: '06:00', endTime: '22:00', slotsPerHour: 2 }
    ],
    status: 'active'
  },
  {
    id: '18',
    name: 'Лыжная база "Снежинка"',
    address: 'г. Уральск, ул. Лесная, 45',
    districtId: '1',
    equipment: [
      { id: 'eq36', name: 'GPS для лыжных гонок', type: 'timing', status: 'maintenance', lastMaintenance: new Date('2024-06-15') },
      { id: 'eq37', name: 'Биатлонный тир электронный', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-20') }
    ],
    dailySlots: 8,
    utilization: 25.0,
    sla: 75.0,
    responsiblePerson: 'Владимир Козлов',
    schedule: [
      { dayOfWeek: 6, startTime: '10:00', endTime: '14:00', slotsPerHour: 2 },
      { dayOfWeek: 7, startTime: '10:00', endTime: '14:00', slotsPerHour: 2 }
    ],
    status: 'seasonal'
  },
  {
    id: '19',
    name: 'Центр скалолазания',
    address: 'г. Уральск, ул. Альпинистов, 7',
    districtId: '1',
    equipment: [
      { id: 'eq38', name: 'Система страховки с датчиками', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-30') },
      { id: 'eq39', name: 'Таймер для боулдеринга', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-27') }
    ],
    dailySlots: 16,
    utilization: 75.0,
    sla: 92.5,
    responsiblePerson: 'Андрей Климов',
    schedule: [
      { dayOfWeek: 3, startTime: '16:00', endTime: '21:00', slotsPerHour: 3 },
      { dayOfWeek: 5, startTime: '16:00', endTime: '21:00', slotsPerHour: 3 },
      { dayOfWeek: 7, startTime: '10:00', endTime: '16:00', slotsPerHour: 3 }
    ],
    status: 'active'
  },
  {
    id: '20',
    name: 'Велотрек "Казахстан"',
    address: 'г. Уральск, ул. Велосипедная, 22',
    districtId: '1',
    equipment: [
      { id: 'eq40', name: 'Велокомпьютер профессиональный', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-29') },
      { id: 'eq41', name: 'Измеритель мощности педалирования', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-26') }
    ],
    dailySlots: 20,
    utilization: 80.0,
    sla: 94.0,
    responsiblePerson: 'Серик Байгутов',
    schedule: [
      { dayOfWeek: 2, startTime: '08:00', endTime: '18:00', slotsPerHour: 2 },
      { dayOfWeek: 4, startTime: '08:00', endTime: '18:00', slotsPerHour: 2 },
      { dayOfWeek: 6, startTime: '08:00', endTime: '18:00', slotsPerHour: 2 }
    ],
    status: 'active'
  },
  {
    id: '21',
    name: 'Конноспортивный клуб',
    address: 'г. Аксай, ул. Конная, 15',
    districtId: '2',
    equipment: [
      { id: 'eq42', name: 'GPS-трекер для конкура', type: 'timing', status: 'working', lastMaintenance: new Date('2024-07-25') },
      { id: 'eq43', name: 'Весы для всадников', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-23') }
    ],
    dailySlots: 10,
    utilization: 60.0,
    sla: 85.0,
    responsiblePerson: 'Галина Федорова',
    schedule: [
      { dayOfWeek: 6, startTime: '09:00', endTime: '17:00', slotsPerHour: 1 },
      { dayOfWeek: 7, startTime: '09:00', endTime: '17:00', slotsPerHour: 1 }
    ],
    status: 'active'
  },
  {
    id: '22',
    name: 'Стрелковый тир "Меткий"',
    address: 'г. Аксай, ул. Стрелковая, 3',
    districtId: '2',
    equipment: [
      { id: 'eq44', name: 'Электронная мишень', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-31') },
      { id: 'eq45', name: 'Лазерный тренажер', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-28') }
    ],
    dailySlots: 14,
    utilization: 71.4,
    sla: 90.7,
    responsiblePerson: 'Игорь Смирнов',
    schedule: [
      { dayOfWeek: 3, startTime: '15:00', endTime: '20:00', slotsPerHour: 2 },
      { dayOfWeek: 5, startTime: '15:00', endTime: '20:00', slotsPerHour: 2 },
      { dayOfWeek: 7, startTime: '10:00', endTime: '15:00', slotsPerHour: 2 }
    ],
    status: 'active'
  },
  {
    id: '23',
    name: 'Зал тяжелой атлетики',
    address: 'п. Теректы, ул. Силовая, 8',
    districtId: '3',
    equipment: [
      { id: 'eq46', name: 'Помост тяжелоатлетический', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-30') },
      { id: 'eq47', name: 'Весы для штанги', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-27') }
    ],
    dailySlots: 16,
    utilization: 62.5,
    sla: 87.5,
    responsiblePerson: 'Нуржан Алмасов',
    schedule: [
      { dayOfWeek: 1, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 3, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 5, startTime: '16:00', endTime: '20:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '24',
    name: 'Танцевальная студия "Ритм"',
    address: 'п. Теректы, ул. Культурная, 12',
    districtId: '3',
    equipment: [
      { id: 'eq48', name: 'Зеркальная стена с камерой', type: 'video', status: 'working', lastMaintenance: new Date('2024-07-29') },
      { id: 'eq49', name: 'Аудиосистема с микшером', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-26') }
    ],
    dailySlots: 12,
    utilization: 58.3,
    sla: 83.3,
    responsiblePerson: 'Анна Королева',
    schedule: [
      { dayOfWeek: 2, startTime: '17:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 4, startTime: '17:00', endTime: '20:00', slotsPerHour: 4 },
      { dayOfWeek: 6, startTime: '10:00', endTime: '13:00', slotsPerHour: 4 }
    ],
    status: 'active'
  },
  {
    id: '25',
    name: 'Мобильный пункт тестирования',
    address: 'Передвижной (различные локации)',
    districtId: '1',
    equipment: [
      { id: 'eq50', name: 'Портативный комплект тестов', type: 'measurement', status: 'working', lastMaintenance: new Date('2024-07-31') },
      { id: 'eq51', name: 'Мобильная видеостанция', type: 'video', status: 'working', lastMaintenance: new Date('2024-07-30') },
      { id: 'eq52', name: 'Генератор автономный', type: 'other', status: 'working', lastMaintenance: new Date('2024-07-28') }
    ],
    dailySlots: 8,
    utilization: 37.5,
    sla: 93.8,
    responsiblePerson: 'Мобильная бригада',
    schedule: [
      { dayOfWeek: 6, startTime: '09:00', endTime: '17:00', slotsPerHour: 1 }
    ],
    status: 'active'
  }
];

export const mockAthletes: Athlete[] = [
  // Бокс
  {
    id: '1',
    firstName: 'Арман',
    lastName: 'Серикбаев',
    dateOfBirth: new Date('2010-03-15'),
    gender: 'male',
    school: 'СШ №15 им. Абая',
    district: 'Уральск',
    club: 'ДЮСШ №1 им. Б. Момышулы',
    status: 'active',
    scores: { ts: 87.5, sas: 92.3, pgi: 78.9 },
    sports: ['boxing'],
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-07-30'),
    weight: 65,
    height: 175,
    personalBest: '1-е место Чемпионат ЗКО 2024'
  },
  {
    id: '2',
    firstName: 'Айдар',
    lastName: 'Нурланов',
    dateOfBirth: new Date('2009-05-12'),
    gender: 'male',
    school: 'СШ №22',
    district: 'Уральск',
    club: 'ДЮСШ №1 им. Б. Момышулы',
    status: 'active',
    scores: { ts: 84.2, sas: 89.1, pgi: 86.7 },
    sports: ['boxing'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-07-29'),
    weight: 70,
    height: 178,
    personalBest: '2-е место Первенство области 2024'
  },
  {
    id: '3',
    firstName: 'Алия',
    lastName: 'Жусупова',
    dateOfBirth: new Date('2011-09-03'),
    gender: 'female',
    school: 'Гимназия №8',
    district: 'Уральск',
    club: 'ДЮСШ №1 им. Б. Момышулы',
    status: 'active',
    scores: { ts: 89.3, sas: 91.8, pgi: 88.4 },
    sports: ['boxing'],
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-07-31'),
    weight: 54,
    height: 165,
    personalBest: '1-е место Юниорское первенство 2024'
  },

  // Легкая атлетика
  {
    id: '4',
    firstName: 'Амина',
    lastName: 'Касымова',
    dateOfBirth: new Date('2011-07-22'),
    gender: 'female',
    school: 'Гимназия №12',
    district: 'Уральск',
    club: 'Легкоатлетический клуб "Жас Барыс"',
    status: 'active',
    scores: { ts: 91.2, sas: 88.7, pgi: 94.1 },
    sports: ['athletics'],
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-07-28'),
    weight: 48,
    height: 162,
    personalBest: 'Бег 100м - 12.45с (рекорд области)'
  },
  {
    id: '5',
    firstName: 'Дамир',
    lastName: 'Абдуллаев',
    dateOfBirth: new Date('2010-01-18'),
    gender: 'male',
    school: 'СШ №14',
    district: 'Уральск',
    club: 'Легкоатлетический клуб "Жас Барыс"',
    status: 'active',
    scores: { ts: 93.7, sas: 95.2, pgi: 91.8 },
    sports: ['athletics'],
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-07-30'),
    weight: 62,
    height: 180,
    personalBest: 'Прыжок в длину - 7.45м'
  },

  // Плавание
  {
    id: '6',
    firstName: 'Даулет',
    lastName: 'Ниязбеков',
    dateOfBirth: new Date('2009-11-08'),
    gender: 'male',
    school: 'СШ №8',
    district: 'Уральск',
    club: 'Плавательный клуб "Дельфин"',
    status: 'active',
    scores: { ts: 85.8, sas: 95.4, pgi: 82.3 },
    sports: ['swimming'],
    createdAt: new Date('2024-01-30'),
    updatedAt: new Date('2024-07-25'),
    weight: 68,
    height: 176,
    personalBest: '100м вольный стиль - 52.34с'
  },
  {
    id: '7',
    firstName: 'Аружан',
    lastName: 'Токтарова',
    dateOfBirth: new Date('2012-04-15'),
    gender: 'female',
    school: 'СШ №19',
    district: 'Уральск',
    club: 'Плавательный клуб "Дельфин"',
    status: 'active',
    scores: { ts: 88.9, sas: 92.6, pgi: 89.7 },
    sports: ['swimming'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-07-29'),
    weight: 45,
    height: 158,
    personalBest: '200м комплекс - 2:18.67'
  },

  // Футбол
  {
    id: '8',
    firstName: 'Максат',
    lastName: 'Жолдасов',
    dateOfBirth: new Date('2011-04-18'),
    gender: 'male',
    school: 'Гимназия №5',
    district: 'Аксай',
    club: 'ФК "Жас Таланты"',
    status: 'active',
    scores: { ts: 93.1, sas: 89.6, pgi: 91.8 },
    sports: ['football'],
    createdAt: new Date('2024-07-10'),
    updatedAt: new Date('2024-07-30'),
    weight: 55,
    height: 170,
    personalBest: '15 голов в сезоне 2024'
  },

  // Теннис
  {
    id: '9',
    firstName: 'Жанель',
    lastName: 'Ибраева',
    dateOfBirth: new Date('2009-12-03'),
    gender: 'female',
    school: 'СШ №22',
    district: 'Уральск',
    club: 'Теннисный центр "Ace"',
    status: 'active',
    scores: { ts: 86.7, sas: 94.2, pgi: 83.5 },
    sports: ['tennis'],
    createdAt: new Date('2024-07-18'),
    updatedAt: new Date('2024-07-29'),
    weight: 52,
    height: 168,
    personalBest: 'Финалист Кубка ЗКО 2024'
  },

  // Гимнастика
  {
    id: '10',
    firstName: 'Айым',
    lastName: 'Калиева',
    dateOfBirth: new Date('2011-08-14'),
    gender: 'female',
    school: 'Гимназия №3',
    district: 'Аксай',
    club: 'Гимнастический клуб "Грация"',
    status: 'active',
    scores: { ts: 90.5, sas: 92.8, pgi: 89.1 },
    sports: ['gymnastics'],
    createdAt: new Date('2024-07-20'),
    updatedAt: new Date('2024-07-31'),
    weight: 42,
    height: 155,
    personalBest: 'Многоборье - 87.450 баллов'
  },

  // Борьба
  {
    id: '11',
    firstName: 'Темирлан',
    lastName: 'Сагындыков',
    dateOfBirth: new Date('2010-01-25'),
    gender: 'male',
    school: 'СШ №14',
    district: 'Теректы',
    club: 'Борцовский клуб "Барыс"',
    status: 'active',
    scores: { ts: 88.9, sas: 87.3, pgi: 92.4 },
    sports: ['wrestling'],
    createdAt: new Date('2024-07-12'),
    updatedAt: new Date('2024-07-28'),
    weight: 66,
    height: 174,
    personalBest: 'Чемпион области 2024 (до 66кг)'
  },

  // Волейбол
  {
    id: '12',
    firstName: 'Айгерим',
    lastName: 'Нурахметова',
    dateOfBirth: new Date('2010-06-20'),
    gender: 'female',
    school: 'СШ №11',
    district: 'Аксай',
    club: 'ВК "Жас Жұлдыз"',
    status: 'active',
    scores: { ts: 85.4, sas: 88.9, pgi: 87.2 },
    sports: ['volleyball'],
    createdAt: new Date('2024-05-15'),
    updatedAt: new Date('2024-07-26'),
    weight: 58,
    height: 178,
    personalBest: 'Капитан сборной области'
  },

  // Баскетбол
  {
    id: '13',
    firstName: 'Ерлан',
    lastName: 'Садыков',
    dateOfBirth: new Date('2009-03-07'),
    gender: 'male',
    school: 'СШ №17',
    district: 'Уральск',
    club: 'БК "Алтын Орда"',
    status: 'active',
    scores: { ts: 87.8, sas: 90.5, pgi: 85.9 },
    sports: ['basketball'],
    createdAt: new Date('2024-04-10'),
    updatedAt: new Date('2024-07-27'),
    weight: 72,
    height: 190,
    personalBest: '28 очков за игру'
  },

  // Тяжелая атлетика
  {
    id: '14',
    firstName: 'Нуржан',
    lastName: 'Алмасов',
    dateOfBirth: new Date('2008-10-12'),
    gender: 'male',
    school: 'СШ №9',
    district: 'Теректы',
    club: 'Тяжелоатлетический клуб',
    status: 'active',
    scores: { ts: 92.3, sas: 94.7, pgi: 88.6 },
    sports: ['weightlifting'],
    createdAt: new Date('2024-06-05'),
    updatedAt: new Date('2024-07-25'),
    weight: 85,
    height: 182,
    personalBest: 'Рывок 110кг, Толчок 135кг'
  },

  // Дзюдо
  {
    id: '15',
    firstName: 'Асем',
    lastName: 'Байгутова',
    dateOfBirth: new Date('2011-02-28'),
    gender: 'female',
    school: 'Гимназия №7',
    district: 'Уральск',
    club: 'Клуб дзюдо "Самурай"',
    status: 'active',
    scores: { ts: 86.2, sas: 89.8, pgi: 90.3 },
    sports: ['judo'],
    createdAt: new Date('2024-03-20'),
    updatedAt: new Date('2024-07-30'),
    weight: 57,
    height: 164,
    personalBest: 'Бронза Чемпионата РК 2024'
  },

  // Велоспорт
  {
    id: '16',
    firstName: 'Серик',
    lastName: 'Байгутов',
    dateOfBirth: new Date('2010-11-14'),
    gender: 'male',
    school: 'СШ №21',
    district: 'Уральск',
    club: 'Велоклуб "Казахстан"',
    status: 'active',
    scores: { ts: 89.1, sas: 91.4, pgi: 87.8 },
    sports: ['cycling'],
    createdAt: new Date('2024-05-08'),
    updatedAt: new Date('2024-07-24'),
    weight: 63,
    height: 177,
    personalBest: 'Шоссе 40км - 58:32'
  },

  // Стрельба из лука
  {
    id: '17',
    firstName: 'Игорь',
    lastName: 'Смирнов',
    dateOfBirth: new Date('2009-07-09'),
    gender: 'male',
    school: 'СШ №13',
    district: 'Аксай',
    club: 'Стрелковый клуб "Меткий"',
    status: 'active',
    scores: { ts: 88.6, sas: 93.2, pgi: 86.4 },
    sports: ['archery'],
    createdAt: new Date('2024-04-22'),
    updatedAt: new Date('2024-07-23'),
    weight: 59,
    height: 172,
    personalBest: '720 очков (мировой стандарт)'
  },

  // Фехтование
  {
    id: '18',
    firstName: 'Анна',
    lastName: 'Королева',
    dateOfBirth: new Date('2010-12-01'),
    gender: 'female',
    school: 'Гимназия №4',
    district: 'Уральск',
    club: 'Клуб фехтования "Рапира"',
    status: 'active',
    scores: { ts: 87.9, sas: 90.6, pgi: 89.2 },
    sports: ['fencing'],
    createdAt: new Date('2024-06-12'),
    updatedAt: new Date('2024-07-22'),
    weight: 53,
    height: 167,
    personalBest: 'Финалист Кубка РК 2024'
  },

  // Конный спорт
  {
    id: '19',
    firstName: 'Галина',
    lastName: 'Федорова',
    dateOfBirth: new Date('2009-04-16'),
    gender: 'female',
    school: 'СШ №18',
    district: 'Аксай',
    club: 'Конноспортивный клуб',
    status: 'active',
    scores: { ts: 84.7, sas: 87.5, pgi: 88.9 },
    sports: ['equestrian'],
    createdAt: new Date('2024-05-25'),
    updatedAt: new Date('2024-07-21'),
    weight: 49,
    height: 163,
    personalBest: 'Конкур - 3-е место РК 2024'
  },

  // Гребля
  {
    id: '20',
    firstName: 'Владимир',
    lastName: 'Козлов',
    dateOfBirth: new Date('2008-09-22'),
    gender: 'male',
    school: 'СШ №20',
    district: 'Уральск',
    club: 'Гребной клуб "Жайык"',
    status: 'active',
    scores: { ts: 90.8, sas: 89.3, pgi: 92.1 },
    sports: ['rowing'],
    createdAt: new Date('2024-04-18'),
    updatedAt: new Date('2024-07-20'),
    weight: 78,
    height: 185,
    personalBest: '2000м одиночка - 7:12.45'
  },

  // Современное пятиборье
  {
    id: '21',
    firstName: 'Андрей',
    lastName: 'Климов',
    dateOfBirth: new Date('2010-08-05'),
    gender: 'male',
    school: 'Гимназия №6',
    district: 'Уральск',
    club: 'Клуб пятиборья "Пентатлон"',
    status: 'active',
    scores: { ts: 91.5, sas: 88.7, pgi: 90.8 },
    sports: ['modern_pentathlon'],
    createdAt: new Date('2024-07-01'),
    updatedAt: new Date('2024-07-19'),
    weight: 65,
    height: 175,
    personalBest: '1450 очков (общий зачет)'
  },

  // Таэквондо
  {
    id: '22',
    firstName: 'Мария',
    lastName: 'Петрова',
    dateOfBirth: new Date('2011-11-30'),
    gender: 'female',
    school: 'СШ №16',
    district: 'Теректы',
    club: 'Клуб таэквондо "Тигр"',
    status: 'active',
    scores: { ts: 88.3, sas: 91.1, pgi: 86.7 },
    sports: ['taekwondo'],
    createdAt: new Date('2024-06-20'),
    updatedAt: new Date('2024-07-18'),
    weight: 51,
    height: 160,
    personalBest: 'Серебро Первенства РК 2024'
  },

  // Триатлон
  {
    id: '23',
    firstName: 'Ренат',
    lastName: 'Калиев',
    dateOfBirth: new Date('2009-05-17'),
    gender: 'male',
    school: 'СШ №12',
    district: 'Уральск',
    club: 'Триатлон клуб "Железный"',
    status: 'active',
    scores: { ts: 94.2, sas: 92.8, pgi: 93.6 },
    sports: ['triathlon'],
    createdAt: new Date('2024-05-30'),
    updatedAt: new Date('2024-07-17'),
    weight: 67,
    height: 179,
    personalBest: 'Спринт триатлон - 1:02:45'
  },

  // Бадминтон
  {
    id: '24',
    firstName: 'Айгерим',
    lastName: 'Токтарова',
    dateOfBirth: new Date('2012-01-08'),
    gender: 'female',
    school: 'Гимназия №9',
    district: 'Уральск',
    club: 'Бадминтон клуб "Воланчик"',
    status: 'active',
    scores: { ts: 85.9, sas: 89.4, pgi: 87.6 },
    sports: ['badminton'],
    createdAt: new Date('2024-06-15'),
    updatedAt: new Date('2024-07-16'),
    weight: 46,
    height: 161,
    personalBest: 'Чемпион области 2024'
  },

  // Хоккей
  {
    id: '25',
    firstName: 'Данияр',
    lastName: 'Есенов',
    dateOfBirth: new Date('2010-02-14'),
    gender: 'male',
    school: 'СШ №10',
    district: 'Уральск',
    club: 'ХК "Ак Барыс"',
    status: 'active',
    scores: { ts: 89.7, sas: 87.9, pgi: 91.3 },
    sports: ['hockey'],
    createdAt: new Date('2024-07-05'),
    updatedAt: new Date('2024-07-15'),
    weight: 70,
    height: 183,
    personalBest: '25 очков в сезоне 2024'
  }
];

export const mockCompetitions: Competition[] = [
  {
    id: '1',
    name: 'Первенство ЗКО по боксу среди юниоров',
    sportId: 'boxing',
    level: 'region',
    startDate: new Date('2024-08-15'),
    endDate: new Date('2024-08-17'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-08-10'),
    status: 'open',
    participants: 45,
    maxParticipants: 64,
    venue: 'Дворец спорта, г. Уральск',
    categories: []
  },
  {
    id: '2',
    name: 'Открытое первенство по плаванию "Кубок Жайыка"',
    sportId: 'swimming',
    level: 'city',
    startDate: new Date('2024-09-05'),
    endDate: new Date('2024-09-07'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-08-25'),
    status: 'open',
    participants: 28,
    maxParticipants: 40,
    venue: 'Плавательный бассейн "Нептун"',
    categories: []
  },
  {
    id: '3',
    name: 'Чемпионат области по легкой атлетике',
    sportId: 'athletics',
    level: 'region',
    startDate: new Date('2024-08-08'),
    endDate: new Date('2024-08-10'),
    registrationOpen: false,
    registrationDeadline: new Date('2024-08-01'),
    status: 'live',
    participants: 78,
    maxParticipants: 80,
    venue: 'Центральный стадион, г. Уральск',
    categories: []
  },
  {
    id: '4',
    name: 'Первенство по футболу "Золотая осень"',
    sportId: 'football',
    level: 'city',
    startDate: new Date('2024-09-12'),
    endDate: new Date('2024-09-15'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-09-05'),
    status: 'open',
    participants: 16,
    maxParticipants: 16,
    venue: 'Стадион "Ак жол", г. Аксай',
    categories: []
  },
  {
    id: '5',
    name: 'Турнир по теннису "Летний кубок"',
    sportId: 'tennis',
    level: 'city',
    startDate: new Date('2024-08-20'),
    endDate: new Date('2024-08-22'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-08-15'),
    status: 'open',
    participants: 24,
    maxParticipants: 32,
    venue: 'Теннисный центр "Ace"',
    categories: []
  },
  {
    id: '6',
    name: 'Чемпионат по гимнастике',
    sportId: 'gymnastics',
    level: 'region',
    startDate: new Date('2024-07-28'),
    endDate: new Date('2024-07-30'),
    registrationOpen: false,
    registrationDeadline: new Date('2024-07-20'),
    status: 'completed',
    participants: 35,
    maxParticipants: 40,
    venue: 'Гимнастический зал "Грация"',
    categories: []
  },
  {
    id: '7',
    name: 'Первенство по волейболу',
    sportId: 'volleyball',
    level: 'city',
    startDate: new Date('2024-08-25'),
    endDate: new Date('2024-08-27'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-08-20'),
    status: 'open',
    participants: 12,
    maxParticipants: 16,
    venue: 'Волейбольный зал, г. Аксай',
    categories: []
  },
  {
    id: '8',
    name: 'Кубок по единоборствам',
    sportId: 'wrestling',
    level: 'region',
    startDate: new Date('2024-09-18'),
    endDate: new Date('2024-09-20'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-09-10'),
    status: 'open',
    participants: 42,
    maxParticipants: 50,
    venue: 'Дворец единоборств, г. Уральск',
    categories: []
  },
  {
    id: '9',
    name: 'Первенство по баскетболу "Юные таланты"',
    sportId: 'basketball',
    level: 'city',
    startDate: new Date('2024-10-02'),
    endDate: new Date('2024-10-05'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-09-25'),
    status: 'open',
    participants: 8,
    maxParticipants: 12,
    venue: 'Спортивный комплекс "Жайык"',
    categories: []
  },
  {
    id: '10',
    name: 'Турнир по стрельбе из лука',
    sportId: 'archery',
    level: 'region',
    startDate: new Date('2024-08-30'),
    endDate: new Date('2024-09-01'),
    registrationOpen: true,
    registrationDeadline: new Date('2024-08-23'),
    status: 'open',
    participants: 18,
    maxParticipants: 25,
    venue: 'Стрелковый тир "Меткий"',
    categories: []
  }
];

export const mockTalentCandidates: TalentCandidate[] = [
  {
    athleteId: '1',
    athlete: mockAthletes[0],
    testDate: new Date('2024-07-20'),
    videoUrl: 'https://example.com/video1.mp4',
    videoStatus: 'approved',
    talentDayInvited: true,
    status: 'enrolled',
    scores: {
      ts: 87.5,
      sas: 92.3,
      pgi: 78.9
    },
    recommendedSports: ['boxing', 'wrestling', 'judo']
  },
  {
    athleteId: '2',
    athlete: mockAthletes[1],
    testDate: new Date('2024-07-22'),
    videoUrl: 'https://example.com/video2.mp4',
    videoStatus: 'pending',
    talentDayInvited: false,
    status: 'testing',
    scores: {
      ts: 91.2,
      sas: 88.7,
      pgi: 94.1
    },
    recommendedSports: ['athletics', 'basketball']
  },
  {
    athleteId: '3',
    athlete: mockAthletes[2],
    testDate: new Date('2024-07-25'),
    videoUrl: 'https://example.com/video3.mp4',
    videoStatus: 'approved',
    talentDayInvited: true,
    status: 'invited',
    scores: {
      ts: 85.8,
      sas: 95.4,
      pgi: 82.3
    },
    recommendedSports: ['swimming', 'water_polo']
  },
  {
    athleteId: '4',
    athlete: {
      id: '4',
      firstName: 'Алия',
      lastName: 'Нурланова',
      dateOfBirth: new Date('2010-09-12'),
      gender: 'female',
      school: 'СШ №7',
      district: 'Уральск',
      club: undefined,
      status: 'testing',
      scores: { ts: 89.3, sas: 91.7, pgi: 88.2 },
      sports: [],
      createdAt: new Date('2024-07-15'),
      updatedAt: new Date('2024-07-31')
    },
    testDate: new Date('2024-07-28'),
    videoUrl: 'https://example.com/video4.mp4',
    videoStatus: 'rejected',
    talentDayInvited: false,
    status: 'rejected',
    scores: {
      ts: 89.3,
      sas: 91.7,
      pgi: 88.2
    },
    recommendedSports: ['gymnastics', 'dancing']
  },
  {
    athleteId: '5',
    athlete: {
      id: '5',
      firstName: 'Максат',
      lastName: 'Жолдасов',
      dateOfBirth: new Date('2011-04-18'),
      gender: 'male',
      school: 'Гимназия №5',
      district: 'Аксай',
      club: undefined,
      status: 'testing',
      scores: { ts: 93.1, sas: 89.6, pgi: 91.8 },
      sports: [],
      createdAt: new Date('2024-07-10'),
      updatedAt: new Date('2024-07-30')
    },
    testDate: new Date('2024-07-30'),
    videoUrl: undefined,
    videoStatus: 'pending',
    talentDayInvited: false,
    status: 'new',
    scores: {
      ts: 93.1,
      sas: 89.6,
      pgi: 91.8
    },
    recommendedSports: ['football', 'handball']
  },
  {
    athleteId: '6',
    athlete: {
      id: '6',
      firstName: 'Жанель',
      lastName: 'Ибраева',
      dateOfBirth: new Date('2009-12-03'),
      gender: 'female',
      school: 'СШ №22',
      district: 'Уральск',
      club: undefined,
      status: 'testing',
      scores: { ts: 86.7, sas: 94.2, pgi: 83.5 },
      sports: [],
      createdAt: new Date('2024-07-18'),
      updatedAt: new Date('2024-07-29')
    },
    testDate: new Date('2024-07-29'),
    videoUrl: 'https://example.com/video6.mp4',
    videoStatus: 'approved',
    talentDayInvited: true,
    status: 'invited',
    scores: {
      ts: 86.7,
      sas: 94.2,
      pgi: 83.5
    },
    recommendedSports: ['volleyball', 'basketball']
  },
  {
    athleteId: '7',
    athlete: {
      id: '7',
      firstName: 'Темирлан',
      lastName: 'Сагындыков',
      dateOfBirth: new Date('2010-01-25'),
      gender: 'male',
      school: 'СШ №14',
      district: 'Теректы',
      club: undefined,
      status: 'testing',
      scores: { ts: 88.9, sas: 87.3, pgi: 92.4 },
      sports: [],
      createdAt: new Date('2024-07-12'),
      updatedAt: new Date('2024-07-28')
    },
    testDate: new Date('2024-07-28'),
    videoUrl: 'https://example.com/video7.mp4',
    videoStatus: 'approved',
    talentDayInvited: false,
    status: 'testing',
    scores: {
      ts: 88.9,
      sas: 87.3,
      pgi: 92.4
    },
    recommendedSports: ['wrestling', 'judo', 'sambo']
  },
  {
    athleteId: '8',
    athlete: {
      id: '8',
      firstName: 'Айым',
      lastName: 'Калиева',
      dateOfBirth: new Date('2011-08-14'),
      gender: 'female',
      school: 'Гимназия №3',
      district: 'Аксай',
      club: undefined,
      status: 'testing',
      scores: { ts: 90.5, sas: 92.8, pgi: 89.1 },
      sports: [],
      createdAt: new Date('2024-07-20'),
      updatedAt: new Date('2024-07-31')
    },
    testDate: new Date('2024-07-31'),
    videoUrl: 'https://example.com/video8.mp4',
    videoStatus: 'pending',
    talentDayInvited: false,
    status: 'testing',
    scores: {
      ts: 90.5,
      sas: 92.8,
      pgi: 89.1
    },
    recommendedSports: ['tennis', 'badminton']
  }
];

export const mockKPIs: KPI[] = [
  {
    id: '1',
    name: 'Охват школьников',
    value: 2847,
    target: 3500,
    unit: 'чел.',
    period: 'monthly',
    trend: 'up',
    category: 'coverage'
  },
  {
    id: '2',
    name: 'Средний TS по региону',
    value: 78.4,
    target: 80.0,
    unit: 'баллов',
    period: 'monthly',
    trend: 'stable',
    category: 'talent'
  },
  {
    id: '3',
    name: 'SLA пунктов замера',
    value: 94.2,
    target: 95.0,
    unit: '%',
    period: 'weekly',
    trend: 'down',
    category: 'efficiency'
  },
  {
    id: '4',
    name: 'Зачислено в клубы',
    value: 156,
    target: 180,
    unit: 'чел.',
    period: 'monthly',
    trend: 'up',
    category: 'performance'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@olympic.kz',
    firstName: 'Администратор',
    lastName: 'Системы',
    role: 'super_admin',
    status: 'active',
    lastLogin: new Date('2024-07-31T08:30:00'),
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    email: 'n.abdullaev@uralsk.gov.kz',
    firstName: 'Нурсултан',
    lastName: 'Абдуллаев',
    role: 'district_admin',
    status: 'active',
    lastLogin: new Date('2024-07-30T16:45:00'),
    createdAt: new Date('2024-01-15')
  },
  {
    id: '3',
    email: 'coach.boxing@dussh1.kz',
    firstName: 'Ерлан',
    lastName: 'Токтаров',
    role: 'coach',
    status: 'active',
    lastLogin: new Date('2024-07-31T09:15:00'),
    createdAt: new Date('2024-02-01')
  }
];

export const mockAuditEvents: AuditEvent[] = [
  {
    id: '1',
    userId: '1',
    user: mockUsers[0],
    action: 'UPDATE',
    entity: 'Athlete',
    entityId: '1',
    changes: {
      scores: { ts: { from: 85.2, to: 87.5 } }
    },
    timestamp: new Date('2024-07-31T10:30:00'),
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0...'
  },
  {
    id: '2',
    userId: '2',
    user: mockUsers[1],
    action: 'CREATE',
    entity: 'Competition',
    entityId: '1',
    changes: undefined,
    timestamp: new Date('2024-07-30T14:20:00'),
    ipAddress: '10.0.0.50',
    userAgent: 'Mozilla/5.0...'
  },
  {
    id: '3',
    userId: '3',
    user: mockUsers[2],
    action: 'UPDATE',
    entity: 'Athlete',
    entityId: '2',
    changes: {
      status: { from: 'testing', to: 'enrolled' }
    },
    timestamp: new Date('2024-07-29T11:45:00'),
    ipAddress: '172.16.0.25',
    userAgent: 'Mozilla/5.0...'
  }
];

export const mockIntegrations: Integration[] = [
  {
    id: '1',
    name: 'eGov.kz',
    type: 'egov',
    status: 'connected',
    lastSync: new Date('2024-07-31T06:00:00'),
    config: {
      apiKey: '***masked***',
      environment: 'production'
    },
    errors: []
  },
  {
    id: '2',
    name: 'Федерация бокса РК',
    type: 'federation',
    status: 'connected',
    lastSync: new Date('2024-07-30T18:30:00'),
    config: {
      endpoint: 'https://boxing.federation.kz/api',
      token: '***masked***'
    },
    errors: []
  },
  {
    id: '3',
    name: 'RUSADA',
    type: 'antidoping',
    status: 'error',
    lastSync: new Date('2024-07-28T12:00:00'),
    config: {
      apiUrl: 'https://rusada.ru/api/v2'
    },
    errors: [
      {
        id: 'err1',
        message: 'Authentication failed: Invalid API key',
        timestamp: new Date('2024-07-29T09:15:00'),
        resolved: false
      }
    ]
  }
];

// Функции для работы с localStorage
export const saveToLocalStorage = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

// Инициализация данных при первом запуске
export const initializeMockData = (): void => {
  saveToLocalStorage('olympic_districts', mockDistricts);
  saveToLocalStorage('olympic_clubs', mockClubs);
  saveToLocalStorage('olympic_measurement_points', mockMeasurementPoints);
  saveToLocalStorage('olympic_athletes', mockAthletes);
  saveToLocalStorage('olympic_competitions', mockCompetitions);
  saveToLocalStorage('olympic_talent_candidates', mockTalentCandidates);
  saveToLocalStorage('olympic_kpis', mockKPIs);
  saveToLocalStorage('olympic_users', mockUsers);
  saveToLocalStorage('olympic_audit_events', mockAuditEvents);
  saveToLocalStorage('olympic_integrations', mockIntegrations);
};
