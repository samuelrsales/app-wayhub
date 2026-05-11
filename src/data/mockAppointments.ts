import type { Appointment, AppNotification } from '../types/domain';

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-002',
    userId: 'user-001',
    slotId: 's2',
    hemocenterId: 'hc-001',
    date: '2026-05-15',
    time: '10:30',
    status: 'scheduled',
    screeningResult: {
      eligible: true,
    },
    createdAt: '2026-05-01T14:00:00.000Z',
    updatedAt: '2026-05-01T14:00:00.000Z',
  },
  {
    id: 'apt-001',
    userId: 'user-001',
    slotId: 'past-001',
    hemocenterId: 'hc-002',
    date: '2026-03-20',
    time: '08:30',
    status: 'completed',
    screeningResult: {
      eligible: true,
    },
    createdAt: '2026-03-01T10:00:00.000Z',
    updatedAt: '2026-03-20T12:30:00.000Z',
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
