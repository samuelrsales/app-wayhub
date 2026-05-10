import type { Appointment, AppNotification } from '../types/domain';

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-001',
    userId: 'user-001',
    hemocenterId: 'hc-001',
    date: '2026-04-15',
    time: '09:00',
    status: 'scheduled',
    screeningResult: {
      eligible: true,
    },
  },
];

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-001',
    title: 'Estoque crítico',
    message: 'Seu tipo sanguíneo O- está em nível crítico. Sua doação é urgente!',
    type: 'stock',
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'notif-002',
    title: 'Lembrete de agendamento',
    message: 'Seu agendamento no Hemocentro Central é amanhã às 09:00.',
    type: 'appointment',
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];
