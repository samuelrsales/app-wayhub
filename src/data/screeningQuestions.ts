import type { ScreeningQuestion } from '../types/domain';

export const screeningQuestions: ScreeningQuestion[] = [
  {
    id: 'q1',
    text: 'Você está se sentindo bem hoje?',
    helperText: 'A doação só deve acontecer quando você estiver se sentindo bem.',
    blockingWhen: false,
    reason: 'A doação exige bom estado geral de saúde.',
    guidance: 'Descanse, acompanhe os sintomas e tente novamente quando estiver totalmente bem.',
    retryAfterDays: 3,
  },
  {
    id: 'q2',
    text: 'Você teve febre, gripe ou infecção nos últimos 7 dias?',
    helperText: 'Se houver sintomas recentes, é melhor aguardar a recuperação completa.',
    blockingWhen: true,
    reason: 'Aguarde estar sem sintomas para doar.',
    guidance: 'Espere passar o período de recuperação e procure o hemocentro se ainda tiver dúvidas.',
    retryAfterDays: 7,
  },
  {
    id: 'q3',
    text: 'Você fez tatuagem ou piercing nos últimos 12 meses?',
    helperText: 'Alguns procedimentos recentes podem gerar inaptidão temporária.',
    blockingWhen: true,
    reason: 'Pode haver impedimento temporário conforme regra do hemocentro.',
    guidance: 'Aguarde o prazo temporário informado pelo hemocentro antes de tentar um novo agendamento.',
    retryAfterDays: 365,
  },
  {
    id: 'q4',
    text: 'Você ingeriu bebida alcoólica nas últimas 12 horas?',
    helperText: 'É importante comparecer hidratado e sem consumo recente de álcool.',
    blockingWhen: true,
    reason: 'É necessário aguardar o intervalo recomendado.',
    guidance: 'Hidrate-se, alimente-se bem e volte a tentar após o período indicado.',
    retryAfterDays: 1,
  },
  {
    id: 'q5',
    text: 'Você dormiu pelo menos 6 horas na última noite?',
    helperText: 'Dormir bem ajuda você a doar com mais segurança e disposição.',
    blockingWhen: false,
    reason: 'Repouso adequado é importante para uma doação segura.',
    guidance: 'Priorize uma noite de descanso e retorne quando estiver recuperado.',
    retryAfterDays: 1,
  },
];
