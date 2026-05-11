import type { AppNotification } from '../types/domain';

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-001',
    title: 'Estoque crítico',
    message: 'Seu tipo sanguíneo O- está em nível crítico. Sua doação pode ajudar hoje.',
    type: 'stock',
    read: false,
    createdAt: '2026-05-10T08:00:00.000Z',
  },
  {
    id: 'notif-002',
    title: 'Lembrete de agendamento',
    message: 'Seu agendamento no Hemocentro Central está marcado para 15/05 às 10:30.',
    type: 'appointment',
    read: false,
    createdAt: '2026-05-09T12:30:00.000Z',
  },
  {
    id: 'notif-003',
    title: 'Você já pode doar novamente',
    message: 'Seu intervalo mínimo foi concluído. Se estiver bem, já pode iniciar uma nova triagem.',
    type: 'eligibility',
    read: true,
    createdAt: '2026-05-07T10:00:00.000Z',
  },
  {
    id: 'notif-004',
    title: 'Seu impacto continua crescendo',
    message: 'Cada doação pode impactar até 4 vidas. Continue acompanhando sua jornada no Doe+.',
    type: 'impact',
    read: true,
    createdAt: '2026-05-03T16:00:00.000Z',
  },
];
