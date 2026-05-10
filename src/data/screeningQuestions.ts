import type { ScreeningQuestion } from '../types/domain';

export const screeningQuestions: ScreeningQuestion[] = [
  {
    id: 'q1',
    text: 'Você está se sentindo bem hoje?',
    blockingWhen: false,
    reason: 'A doação exige bom estado geral de saúde.',
  },
  {
    id: 'q2',
    text: 'Você teve febre, gripe ou infecção nos últimos 7 dias?',
    blockingWhen: true,
    reason: 'Aguarde estar sem sintomas para doar.',
  },
  {
    id: 'q3',
    text: 'Você fez tatuagem ou piercing nos últimos 12 meses?',
    blockingWhen: true,
    reason: 'Pode haver impedimento temporário conforme regra do hemocentro.',
  },
  {
    id: 'q4',
    text: 'Você ingeriu bebida alcoólica nas últimas 12 horas?',
    blockingWhen: true,
    reason: 'É necessário aguardar o intervalo recomendado.',
  },
  {
    id: 'q5',
    text: 'Você dormiu pelo menos 6 horas na última noite?',
    blockingWhen: false,
    reason: 'Repouso adequado é importante para uma doação segura.',
  },
];
