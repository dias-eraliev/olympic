export interface Partner {
  id: string;
  name: string;
  category: 'sports_goods' | 'food' | 'medical' | 'services';
  address: string;
  district: string;
  geo: { lat: number; lng: number };
  status: 'active' | 'moderation' | 'paused' | 'expired' | 'blocked';
  contact: string;
  discountScheme: DiscountTier[];
  activeCampaigns: string[];
  metrics: PartnerMetrics;
  fraudFlags: FraudFlag[];
  documents: Document[];
}

export interface DiscountTier {
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  percent: number;
  conditions?: string[];
}

export interface Campaign {
  id: string;
  partnerId: string;
  title: string;
  description: string;
  period: { from: string; to: string };
  eligibilityRules: string[];
  quota: { units?: number; budget?: number; used?: number };
  status: 'draft' | 'active' | 'paused' | 'expired' | 'completed';
  mechanics: string;
  targetAudience: string[];
  createdBy: string;
  createdAt: string;
}

export interface EligibilityRule {
  id: string;
  name: string;
  description: string;
  conditions: EligibilityCondition[];
  presetType?: 'all_active' | 'top_ratings' | 'newcomers' | 'custom';
  estimatedReach: number;
}

export interface EligibilityCondition {
  type: 'rating' | 'badges' | 'status' | 'ts_pgi' | 'age' | 'sport' | 'training_frequency';
  operator: 'gte' | 'lte' | 'eq' | 'in' | 'contains';
  value: string | number | string[];
  label: string;
}

export interface Redemption {
  id: string;
  athleteId: string;
  athleteName?: string;
  partnerId: string;
  campaignId?: string;
  datetime: string;
  amount: number;
  discountPercent: number;
  discountAmount: number;
  method: 'qr' | 'promo_code' | 'virtual_card';
  location?: { lat: number; lng: number };
  result: 'success' | 'rejected' | 'suspicious';
  flags: string[];
  verificationCode?: string;
}

export interface PartnerMetrics {
  uniqueParticipants: number;
  totalRedemptions: number;
  totalSavings: number;
  averageDiscount: number;
  monthlyGrowth: number;
  lastActivity: string;
  fraudScore: number;
}

export interface FraudFlag {
  id: string;
  type: 'high_frequency' | 'geo_mismatch' | 'suspicious_pattern' | 'duplicate_redemption';
  severity: 'low' | 'medium' | 'high';
  description: string;
  datetime: string;
  resolved: boolean;
  resolvedBy?: string;
  resolvedAt?: string;
}

export interface Document {
  id: string;
  type: 'contract' | 'terms' | 'invoice' | 'report';
  title: string;
  url: string;
  uploadedAt: string;
  expiresAt?: string;
}

export interface LoyaltyKPI {
  id: string;
  title: string;
  value: number;
  target?: number;
  format: 'number' | 'percentage' | 'currency';
  trend: 'up' | 'down' | 'stable';
  change: number;
  period: string;
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  icon: string;
}

export interface PartnerFilter {
  period: string;
  district: string;
  category: string;
  discountLevel: string;
  status: string;
  verificationType: string;
  search: string;
}
