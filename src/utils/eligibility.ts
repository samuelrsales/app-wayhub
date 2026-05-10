import type { ScreeningAnswer, ScreeningResult, ScreeningQuestion } from '../types/domain';

/**
 * Avalia a elegibilidade do doador baseado nas respostas de pré-triagem
 * @param answers - Respostas do usuário
 * @param questions - Perguntas de pré-triagem
 * @returns ScreeningResult com elegibilidade e motivo (se inapto)
 */
export const checkEligibility = (
  answers: ScreeningAnswer[],
  questions: ScreeningQuestion[]
): ScreeningResult => {
  // Verifica se alguma resposta bloqueadora está marcada como "sim" (true)
  for (const answer of answers) {
    const question = questions.find((q) => q.id === answer.questionId);
    if (question && question.blockingWhen === answer.answer) {
      return {
        eligible: false,
        reason: question.reason,
        retryAfterDays: 7, // Padrão: tentar em 7 dias
      };
    }
  }

  // Se passou todas as validações, é apto
  return {
    eligible: true,
  };
};

/**
 * Formata o resultado da triagem para exibição
 */
export const formatScreeningResult = (result: ScreeningResult): string => {
  if (result.eligible) {
    return '✅ Você está apto para doar!';
  }
  
  let message = `❌ Infelizmente você não está apto para doar.\n\nMotivo: ${result.reason}`;
  
  if (result.retryAfterDays) {
    const retryDate = new Date();
    retryDate.setDate(retryDate.getDate() + result.retryAfterDays);
    message += `\n\nTente novamente em: ${retryDate.toLocaleDateString('pt-BR')}`;
  }
  
  return message;
};

/**
 * Calcula dias até a próxima doação possível
 */
export const getDaysUntilNextDonation = (lastDonationDate?: string): number => {
  if (!lastDonationDate) return 0; // Nunca doou

  const last = new Date(lastDonationDate);
  const next = new Date(last);
  next.setDate(next.getDate() + 60); // Intervalo padrão: 60 dias

  const today = new Date();
  const daysRemaining = Math.ceil((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return Math.max(0, daysRemaining); // Se for negativo, já pode doar
};
