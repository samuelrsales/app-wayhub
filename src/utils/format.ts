/**
 * Formata número de telefone brasileiro para display
 * @param phone - Número sem formatação (ex: 31987654321 ou (31)98765-4321)
 * @returns Número formatado (31) 98765-4321
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length !== 11) return phone; // Retorna original se inválido

  return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
};

/**
 * Formata email para display (máscara parcial)
 * @param email - Email completo
 * @returns Email com nome mascarado (ex: j*****@example.com)
 */
export const formatEmailMask = (email: string): string => {
  const [name, domain] = email.split('@');
  if (name.length <= 1) return email;

  const masked = name[0] + '*'.repeat(name.length - 1);
  return `${masked}@${domain}`;
};

/**
 * Formata valor monetário em Real
 * @param amount - Valor em centavos ou reais
 * @param isCents - Se true, divide por 100
 * @returns Valor formatado (ex: R$ 100,00)
 */
export const formatCurrency = (amount: number, isCents = false): string => {
  const value = isCents ? amount / 100 : amount;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

/**
 * Trunca texto com ellipsis
 * @param text - Texto original
 * @param maxLength - Comprimento máximo
 * @returns Texto truncado
 */
export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
};

/**
 * Formata distância em km com unidades apropriadas
 * @param distanceKm - Distância em quilômetros
 * @returns Distância formatada (ex: 2,4 km ou 450 km)
 */
export const formatDistance = (distanceKm: number): string => {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }
  return `${distanceKm.toFixed(1).replace('.', ',')} km`;
};

/**
 * Capitaliza primeira letra de cada palavra
 */
export const capitalize = (text: string): string => {
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Formata tipo sanguíneo para display
 * @param bloodType - Tipo sanguíneo (ex: O-)
 * @returns Tipo formatado (ex: O negativo)
 */
export const formatBloodType = (bloodType: string): string => {
  const map: Record<string, string> = {
    'A+': 'A positivo',
    'A-': 'A negativo',
    'B+': 'B positivo',
    'B-': 'B negativo',
    'AB+': 'AB positivo',
    'AB-': 'AB negativo',
    'O+': 'O positivo',
    'O-': 'O negativo',
  };
  return map[bloodType] || bloodType;
};

/**
 * Formata estado e cidade
 */
export const formatLocation = (city: string, state?: string): string => {
  if (state) {
    return `${city}, ${state}`;
  }
  return city;
};
