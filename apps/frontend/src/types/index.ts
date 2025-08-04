// Основные типы данных для платформы Olympic

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'pending';
  lastLogin?: Date;
  createdAt: Date;
}

export type UserRole = 
  | 'super_admin'
  | 'region_admin' 
  | 'district_admin'
  | 'club_admin'
  | 'coach'
  | 'athlete'
  | 'parent'
  | 'medical_staff'
  | 'judge';

export interface Athlete {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender: 'male' | 'female';
  school: string;
  district: string;
  club?: string;
  parentId?: string;
  status: AthleteStatus;
  scores: {
    ts: number; // Talent Score
    sas: number; // Sport Affinity Score
    pgi: number; // Potential Growth Index
  };
  sports: string[];
  createdAt: Date;
  updatedAt: Date;
  weight?: number; // вес в кг
  height?: number; // рост в см
  personalBest?: string; // лучший результат
}

export type AthleteStatus = 
  | 'registered'
  | 'testing'
  | 'enrolled'
  | 'active'
  | 'graduated'
  | 'dropped_out';

export interface District {
  id: string;
  name: string;
  responsiblePerson: string;
  email: string;
  phone: string;
  schoolsCount: number;
  clubsCount: number;
  measurementPoints: number;
  kpiCoverage: number;
  issues: string[];
  createdAt: Date;
}

export interface Club {
  id: string;
  name: string;
  districtId: string;
  address: string;
  sports: SportDiscipline[];
  onboardingStatus: 'pending' | 'in_progress' | 'completed';
  groupsCount: number;
  coachesCount: number;
  enrollmentQuota: number;
  currentEnrollment: number;
  createdAt: Date;
}

export interface SportDiscipline {
  id: string;
  name: string;
  category: string;
  ageGroups: AgeGroup[];
  standards: Standard[];
}

export interface AgeGroup {
  id: string;
  name: string;
  minAge: number;
  maxAge: number;
  gender: 'male' | 'female' | 'mixed';
}

export interface Standard {
  id: string;
  testName: string;
  ageGroupId: string;
  gender: 'male' | 'female';
  unit: string;
  excellent: number;
  good: number;
  satisfactory: number;
  version: string;
}

export interface MeasurementPoint {
  id: string;
  name: string;
  address: string;
  districtId: string;
  equipment: Equipment[];
  dailySlots: number;
  utilization: number;
  sla: number;
  responsiblePerson: string;
  schedule: Schedule[];
  status: 'active' | 'maintenance' | 'closed' | 'seasonal';
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: 'working' | 'maintenance' | 'broken';
  lastMaintenance: Date;
}

export interface Schedule {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotsPerHour: number;
}

export interface Competition {
  id: string;
  name: string;
  sportId: string;
  level: 'district' | 'city' | 'region' | 'national';
  startDate: Date;
  endDate: Date;
  registrationOpen: boolean;
  registrationDeadline: Date;
  status: 'draft' | 'open' | 'in_progress' | 'live' | 'completed' | 'cancelled';
  participants: number;
  maxParticipants?: number;
  venue: string;
  categories: CompetitionCategory[];
}

export interface CompetitionCategory {
  id: string;
  name: string;
  ageGroupId: string;
  gender: 'male' | 'female' | 'mixed';
  participants: Participant[];
}

export interface Participant {
  athleteId: string;
  registrationDate: Date;
  status: 'registered' | 'confirmed' | 'competed' | 'disqualified';
  result?: CompetitionResult;
}

export interface CompetitionResult {
  place: number;
  score: number;
  unit: string;
  points: number;
  isRecord: boolean;
}

export interface TalentCandidate {
  athleteId: string;
  athlete: Athlete;
  testDate: Date;
  videoUrl?: string;
  videoStatus: 'pending' | 'approved' | 'rejected';
  talentDayInvited: boolean;
  status: 'new' | 'testing' | 'invited' | 'enrolled' | 'rejected';
  scores: {
    ts: number;
    sas: number;
    pgi: number;
  };
  recommendedSports: string[];
}

export interface Ranking {
  id: string;
  sportId: string;
  ageGroupId: string;
  gender: 'male' | 'female';
  season: string;
  rankings: RankingEntry[];
  lastUpdated: Date;
}

export interface RankingEntry {
  place: number;
  athleteId: string;
  athlete: Athlete;
  club: string;
  points: number;
  bestResult: string;
  lastCompetition: Date;
}

export interface KPI {
  id: string;
  name: string;
  value: number;
  target: number;
  unit: string;
  period: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  trend: 'up' | 'down' | 'stable';
  category: 'coverage' | 'talent' | 'performance' | 'efficiency';
}

export interface AuditEvent {
  id: string;
  userId: string;
  user: User;
  action: string;
  entity: string;
  entityId: string;
  changes?: Record<string, unknown>;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
}

export interface Integration {
  id: string;
  name: string;
  type: 'egov' | 'federation' | 'antidoping' | 'school_system' | 'payment';
  status: 'connected' | 'disconnected' | 'error';
  lastSync?: Date;
  config: Record<string, unknown>;
  errors: IntegrationError[];
}

export interface IntegrationError {
  id: string;
  message: string;
  timestamp: Date;
  resolved: boolean;
}

// Фильтры и поиск
export interface FilterOptions {
  search?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  status?: string[];
  district?: string[];
  sport?: string[];
  ageGroup?: string[];
  gender?: ('male' | 'female')[];
}

// API Response типы
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
