import type { Appointment } from '../types/domain';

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
