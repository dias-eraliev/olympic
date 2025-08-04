import type { Partner, Campaign, EligibilityRule, Redemption, LoyaltyKPI } from '../types/loyalty';

// Моковые партнеры
export const partnersData: Partner[] = [
  {
    id: 'P001',
    name: 'Спортмастер',
    category: 'sports_goods',
    address: 'ул. Назарбаева, 45',
    district: 'Центральный',
    geo: { lat: 51.1694, lng: 51.3728 },
    status: 'active',
    contact: '+7 777 123 4567',
    discountScheme: [
      { tier: 'bronze', percent: 5 },
      { tier: 'silver', percent: 10 },
      { tier: 'gold', percent: 15 },
      { tier: 'platinum', percent: 20 }
    ],
    activeCampaigns: ['C001', 'C002'],
    metrics: {
      uniqueParticipants: 156,
      totalRedemptions: 289,
      totalSavings: 124500,
      averageDiscount: 12.5,
      monthlyGrowth: 8.3,
      lastActivity: '2024-12-30',
      fraudScore: 0.02
    },
    fraudFlags: [],
    documents: [
      {
        id: 'D001',
        type: 'contract',
        title: 'Договор партнерства',
        url: '/docs/sportmaster_contract.pdf',
        uploadedAt: '2024-01-15',
        expiresAt: '2024-12-31'
      }
    ]
  },
  {
    id: 'P002',
    name: 'Здоровое питание',
    category: 'food',
    address: 'пр. Абулхаир хана, 12',
    district: 'Северный',
    geo: { lat: 51.2094, lng: 51.3428 },
    status: 'active',
    contact: '+7 777 234 5678',
    discountScheme: [
      { tier: 'bronze', percent: 7 },
      { tier: 'silver', percent: 12 },
      { tier: 'gold', percent: 18 },
      { tier: 'platinum', percent: 25 }
    ],
    activeCampaigns: ['C003'],
    metrics: {
      uniqueParticipants: 98,
      totalRedemptions: 187,
      totalSavings: 67800,
      averageDiscount: 14.2,
      monthlyGrowth: 12.1,
      lastActivity: '2024-12-29',
      fraudScore: 0.01
    },
    fraudFlags: [],
    documents: []
  },
  {
    id: 'P003',
    name: 'Медицинский центр "Олимп"',
    category: 'medical',
    address: 'ул. Курмангазы, 78',
    district: 'Центральный',
    geo: { lat: 51.1594, lng: 51.3828 },
    status: 'active',
    contact: '+7 777 345 6789',
    discountScheme: [
      { tier: 'bronze', percent: 10 },
      { tier: 'silver', percent: 15 },
      { tier: 'gold', percent: 20 },
      { tier: 'platinum', percent: 30 }
    ],
    activeCampaigns: [],
    metrics: {
      uniqueParticipants: 73,
      totalRedemptions: 134,
      totalSavings: 89200,
      averageDiscount: 18.7,
      monthlyGrowth: 5.4,
      lastActivity: '2024-12-28',
      fraudScore: 0.00
    },
    fraudFlags: [],
    documents: []
  },
  {
    id: 'P004',
    name: 'Фитнес-клуб "Энергия"',
    category: 'services',
    address: 'ул. Желтоксан, 34',
    district: 'Южный',
    geo: { lat: 51.1394, lng: 51.3628 },
    status: 'paused',
    contact: '+7 777 456 7890',
    discountScheme: [
      { tier: 'bronze', percent: 8 },
      { tier: 'silver', percent: 15 },
      { tier: 'gold', percent: 22 },
      { tier: 'platinum', percent: 30 }
    ],
    activeCampaigns: [],
    metrics: {
      uniqueParticipants: 42,
      totalRedemptions: 67,
      totalSavings: 34600,
      averageDiscount: 16.8,
      monthlyGrowth: -2.1,
      lastActivity: '2024-12-20',
      fraudScore: 0.03
    },
    fraudFlags: [
      {
        id: 'F001',
        type: 'high_frequency',
        severity: 'medium',
        description: 'Необычно высокая частота погашений в выходные дни',
        datetime: '2024-12-20T14:30:00Z',
        resolved: false
      }
    ],
    documents: []
  },
  {
    id: 'P005',
    name: 'Спорт-Экипировка',
    category: 'sports_goods',
    address: 'ул. Сейфуллина, 89',
    district: 'Восточный',
    geo: { lat: 51.1794, lng: 51.4028 },
    status: 'moderation',
    contact: '+7 777 567 8901',
    discountScheme: [
      { tier: 'bronze', percent: 6 },
      { tier: 'silver', percent: 11 },
      { tier: 'gold', percent: 16 },
      { tier: 'platinum', percent: 22 }
    ],
    activeCampaigns: [],
    metrics: {
      uniqueParticipants: 0,
      totalRedemptions: 0,
      totalSavings: 0,
      averageDiscount: 0,
      monthlyGrowth: 0,
      lastActivity: 'Нет данных',
      fraudScore: 0.00
    },
    fraudFlags: [],
    documents: []
  }
];

// Моковые акции/кампании
export const campaignsData: Campaign[] = [
  {
    id: 'C001',
    partnerId: 'P001',
    title: 'Новогодняя распродажа',
    description: 'Дополнительная скидка 10% на всю экипировку',
    period: { from: '2024-12-20', to: '2025-01-10' },
    eligibilityRules: ['ER001', 'ER002'],
    quota: { units: 500, budget: 100000, used: 289 },
    status: 'active',
    mechanics: 'Дополнительная скидка к базовой',
    targetAudience: ['active_athletes', 'juniors'],
    createdBy: 'admin@example.com',
    createdAt: '2024-12-15'
  },
  {
    id: 'C002',
    partnerId: 'P001',
    title: 'Экипировка для сборной',
    description: 'Эксклюзивная скидка для членов сборных команд',
    period: { from: '2024-12-01', to: '2025-02-28' },
    eligibilityRules: ['ER003'],
    quota: { budget: 50000, used: 23400 },
    status: 'active',
    mechanics: 'Фиксированная скидка 25%',
    targetAudience: ['national_team'],
    createdBy: 'admin@example.com',
    createdAt: '2024-11-25'
  },
  {
    id: 'C003',
    partnerId: 'P002',
    title: 'Здоровое питание для спортсменов',
    description: 'Скидка на спортивное питание и добавки',
    period: { from: '2024-12-01', to: '2025-01-31' },
    eligibilityRules: ['ER001'],
    quota: { units: 200, used: 87 },
    status: 'active',
    mechanics: 'Прогрессивная скидка по рангам',
    targetAudience: ['all_athletes'],
    createdBy: 'admin@example.com',
    createdAt: '2024-11-28'
  }
];

// Правила eligibility
export const eligibilityRules: EligibilityRule[] = [
  {
    id: 'ER001',
    name: 'Все активные спортсмены',
    description: 'Спортсмены с активным статусом и регулярными тренировками',
    conditions: [
      { type: 'status', operator: 'eq', value: 'active', label: 'Активный статус' },
      { type: 'training_frequency', operator: 'gte', value: 8, label: 'Минимум 8 тренировок в месяц' }
    ],
    presetType: 'all_active',
    estimatedReach: 2847
  },
  {
    id: 'ER002',
    name: 'Топ-рейтинги',
    description: 'Спортсмены с высокими рейтингами TS/PGI',
    conditions: [
      { type: 'rating', operator: 'gte', value: 'silver', label: 'Рейтинг серебро и выше' },
      { type: 'ts_pgi', operator: 'gte', value: 75, label: 'TS/PGI >= 75' }
    ],
    presetType: 'top_ratings',
    estimatedReach: 456
  },
  {
    id: 'ER003',
    name: 'Члены сборных команд',
    description: 'Действующие члены сборных команд области и республики',
    conditions: [
      { type: 'status', operator: 'in', value: ['national_team', 'regional_team'], label: 'Член сборной команды' },
      { type: 'badges', operator: 'contains', value: ['team_member'], label: 'Бейдж члена сборной' }
    ],
    presetType: 'custom',
    estimatedReach: 89
  },
  {
    id: 'ER004',
    name: 'Новички',
    description: 'Спортсмены в первые 3 месяца занятий',
    conditions: [
      { type: 'training_frequency', operator: 'lte', value: 90, label: 'Занимается менее 90 дней' },
      { type: 'age', operator: 'gte', value: 14, label: 'Возраст от 14 лет' }
    ],
    presetType: 'newcomers',
    estimatedReach: 234
  }
];

// Моковые погашения
export const redemptionsData: Redemption[] = [
  {
    id: 'R001',
    athleteId: 'ATH001',
    athleteName: 'Амиров Д.К.',
    partnerId: 'P001',
    campaignId: 'C001',
    datetime: '2024-12-30T14:30:00Z',
    amount: 15000,
    discountPercent: 15,
    discountAmount: 2250,
    method: 'qr',
    location: { lat: 51.1694, lng: 51.3728 },
    result: 'success',
    flags: [],
    verificationCode: 'QR_123456'
  },
  {
    id: 'R002',
    athleteId: 'ATH002',
    partnerId: 'P002',
    campaignId: 'C003',
    datetime: '2024-12-29T16:45:00Z',
    amount: 8500,
    discountPercent: 12,
    discountAmount: 1020,
    method: 'promo_code',
    result: 'success',
    flags: [],
    verificationCode: 'PROMO_789'
  },
  {
    id: 'R003',
    athleteId: 'ATH003',
    partnerId: 'P001',
    datetime: '2024-12-28T11:20:00Z',
    amount: 25000,
    discountPercent: 20,
    discountAmount: 5000,
    method: 'virtual_card',
    result: 'suspicious',
    flags: ['high_amount', 'frequency_check'],
    verificationCode: 'VCARD_456'
  }
];

// KPI метрики
export const loyaltyKPIs: LoyaltyKPI[] = [
  {
    id: 'active_partners',
    title: 'Активные партнеры',
    value: 24,
    target: 30,
    format: 'number',
    trend: 'up',
    change: 3,
    period: 'За месяц',
    color: 'blue',
    icon: 'Store'
  },
  {
    id: 'active_campaigns',
    title: 'Активные акции',
    value: 8,
    target: 12,
    format: 'number',
    trend: 'up',
    change: 2,
    period: 'Текущие',
    color: 'green',
    icon: 'Tag'
  },
  {
    id: 'unique_participants',
    title: 'Уникальные участники',
    value: 1247,
    target: 1500,
    format: 'number',
    trend: 'up',
    change: 156,
    period: 'За месяц',
    color: 'purple',
    icon: 'Users'
  },
  {
    id: 'total_redemptions',
    title: 'Всего погашений',
    value: 3894,
    format: 'number',
    trend: 'up',
    change: 12.3,
    period: 'За месяц',
    color: 'blue',
    icon: 'CreditCard'
  },
  {
    id: 'total_savings',
    title: 'Общая экономия',
    value: 2847650,
    format: 'currency',
    trend: 'up',
    change: 18.7,
    period: 'За месяц',
    color: 'green',
    icon: 'DollarSign'
  },
  {
    id: 'fraud_flags',
    title: 'Фрод-флаги',
    value: 3,
    target: 0,
    format: 'number',
    trend: 'down',
    change: -2,
    period: 'Активные',
    color: 'red',
    icon: 'AlertTriangle'
  }
];

// Функция получения статистики по районам
export const getDistrictStats = () => [
  { district: 'Центральный', partners: 8, redemptions: 1256, savings: 456780 },
  { district: 'Северный', partners: 6, redemptions: 987, savings: 345120 },
  { district: 'Южный', partners: 4, redemptions: 623, savings: 234560 },
  { district: 'Восточный', partners: 3, redemptions: 445, savings: 167890 },
  { district: 'Западный', partners: 3, redemptions: 583, savings: 198340 }
];

// Функция получения статистики по категориям
export const getCategoryStats = () => [
  { category: 'sports_goods', partners: 9, redemptions: 1623, avgDiscount: 14.2 },
  { category: 'food', partners: 7, redemptions: 1145, avgDiscount: 16.8 },
  { category: 'medical', partners: 5, redemptions: 567, avgDiscount: 19.3 },
  { category: 'services', partners: 3, redemptions: 559, avgDiscount: 18.7 }
];
