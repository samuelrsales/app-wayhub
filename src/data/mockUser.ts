import type { UserProfile } from '../types/domain';

export const mockUser: UserProfile = {
  id: 'user-001',
  name: 'João da Silva',
  email: 'joao@example.com',
  city: 'Contagem',
  bloodType: 'O-',
  gender: 'male',
  lastDonationDate: '2025-12-01',
  donationsCount: 3,
  isGuest: false,
};

export const mockGuestUser: UserProfile = {
  id: 'guest-001',
  name: 'Visitante',
  email: '',
  city: '',
  donationsCount: 0,
  isGuest: true,
};
