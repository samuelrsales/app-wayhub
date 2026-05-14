/**
 * Formata data ISO para padrão brasileiro
 * @param isoDate - Data em formato ISO (2026-05-10)
 * @returns Data formatada (10/05/2026)
 */
export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  return date.toLocaleDateString('pt-BR');
};

export const formatLongDate = (isoDate: string): string => {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  });
};

/**
 * Formata data e hora para exibição
 * @param isoDate - Data em formato ISO (2026-05-10)
 * @param time - Hora em formato HH:mm
 * @returns Exemplo: "10/05/2026 às 09:00"
 */
export const formatDateTime = (isoDate: string, time: string): string => {
  const date = formatDate(isoDate);
  return `${date} às ${time}`;
};

/**
 * Formata data relativa (ex: "em 2 dias", "hoje", "ontem")
 */
export const formatRelativeDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  const today = new Date();
  
  const isToday =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  if (isToday) return 'Hoje';

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const isTomorrow =
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear();

  if (isTomorrow) return 'Amanhã';

  const daysAhead = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (daysAhead > 0) {
    return `em ${daysAhead} dia${daysAhead > 1 ? 's' : ''}`;
  }

  const daysBefore = Math.abs(daysAhead);
  return `há ${daysBefore} dia${daysBefore > 1 ? 's' : ''}`;
};

/**
 * Parseia uma data ISO para objeto Date
 */
export const parseDate = (isoDate: string): Date => {
  return new Date(isoDate);
};

export const combineDateAndTime = (isoDate: string, time: string): Date => {
  return new Date(`${isoDate}T${time}:00`);
};

export const isFutureAppointment = (isoDate: string, time: string): boolean => {
  return combineDateAndTime(isoDate, time).getTime() >= Date.now();
};

/**
 * Obtém data da próxima doação possível
 * @param lastDonationDate - Data da última doação
 * @param gender - Gênero do doador (homem = 60 dias, mulher = 90 dias)
 */
export const getNextDonationDate = (lastDonationDate: string, gender?: string): string => {
  const date = new Date(lastDonationDate);
  const intervalDays = gender === 'female' ? 90 : 60; // Mulheres: 90 dias, Homens: 60 dias
  date.setDate(date.getDate() + intervalDays);
  return date.toISOString().split('T')[0]; // Retorna YYYY-MM-DD
};

/**
 * Calcula dias restantes para próxima doação
 * @param lastDonationDate - Data da última doação
 * @param gender - Gênero do doador (homem = 60 dias, mulher = 90 dias)
 */
export const getDaysUntilNextDonation = (lastDonationDate: string, gender?: string): number => {
  const nextDate = new Date(lastDonationDate);
  const intervalDays = gender === 'female' ? 90 : 60; // Mulheres: 90 dias, Homens: 60 dias
  nextDate.setDate(nextDate.getDate() + intervalDays);

  const today = new Date();
  const daysRemaining = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return Math.max(0, daysRemaining);
};
