export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type StockStatus = 'critical' | 'low' | 'stable' | 'full';
export type Gender = 'male' | 'female';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  city: string;
  bloodType?: BloodType;
  gender?: Gender;
  lastDonationDate?: string;
  donationsCount: number;
  isGuest: boolean;
}

export interface AppointmentSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Hemocenter {
  id: string;
  name: string;
  city: string;
  address: string;
  distanceKm: number;
  openingHours: string;
  phone: string;
  stock: Record<BloodType, StockStatus>;
  availableSlots: AppointmentSlot[];
}

export interface ScreeningAnswer {
  questionId: string;
  answer: boolean;
}

export interface ScreeningResult {
  eligible: boolean;
  reason?: string;
  guidance?: string;
  retryAfterDays?: number;
}

export interface ScreeningQuestion {
  id: string;
  text: string;
  helperText: string;
  blockingWhen: boolean;
  reason: string;
  guidance: string;
  retryAfterDays: number;
}

export interface Appointment {
  id: string;
  userId: string;
  hemocenterId: string;
  slotId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  screeningResult: ScreeningResult;
  createdAt: string;
  updatedAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'stock' | 'appointment' | 'eligibility' | 'impact';
  read: boolean;
  createdAt: string;
}

export interface ScreeningDraft {
  hemocenterId: string;
  answers: ScreeningAnswer[];
  result?: ScreeningResult;
  completedAt?: string;
}

export interface AppPreferences {
  notificationsEnabled: boolean;
}
