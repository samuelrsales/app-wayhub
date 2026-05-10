import type { BloodType, StockStatus } from '../types/domain';

export const mockStocks: Record<BloodType, StockStatus> = {
  'A+': 'stable',
  'A-': 'low',
  'B+': 'stable',
  'B-': 'critical',
  'AB+': 'full',
  'AB-': 'low',
  'O+': 'critical',
  'O-': 'critical',
};

/**
 * Estatísticas agregadas de estoque
 * Usadas para notificações e resumo na Home
 */
export const stockStats = {
  critical: ['B-', 'O+', 'O-'] as BloodType[],
  low: ['A-', 'AB-'] as BloodType[],
  stable: ['A+', 'B+'] as BloodType[],
  full: ['AB+'] as BloodType[],
};

/**
 * Cores e labels para status de estoque
 */
export const stockStatusConfig = {
  critical: { label: 'Crítico', color: '#FF4D4F', emoji: '🚨' },
  low: { label: 'Baixo', color: '#FAAD14', emoji: '⚠️' },
  stable: { label: 'Estável', color: '#52C41A', emoji: '✅' },
  full: { label: 'Completo', color: '#1890FF', emoji: '✨' },
};
