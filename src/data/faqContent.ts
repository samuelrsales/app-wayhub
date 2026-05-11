export interface FAQSection {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const faqSections: FAQSection[] = [
  {
    id: 'requirements',
    title: 'Requisitos básicos',
    description: 'Confira os critérios mais comuns antes de sair de casa.',
    items: [
      'Estar em boas condições de saúde no dia da doação.',
      'Ter entre 16 e 69 anos, conforme regras locais do hemocentro.',
      'Pesar pelo menos 50 kg.',
      'Ter dormido pelo menos 6 horas na noite anterior.',
    ],
  },
  {
    id: 'preparation',
    title: 'Preparo antes da doação',
    description: 'Pequenos cuidados ajudam a tornar a experiência mais segura e confortável.',
    items: [
      'Faça uma refeição leve antes do atendimento.',
      'Beba água ao longo do dia e evite chegar desidratado.',
      'Evite alimentos muito gordurosos nas horas anteriores.',
      'Se puder, leve um casaco leve e vá com roupas confortáveis.',
    ],
  },
  {
    id: 'temporary-blockers',
    title: 'Impedimentos temporários comuns',
    description: 'Algumas situações podem exigir um intervalo antes da doação.',
    items: [
      'Febre, gripe ou mal-estar recente.',
      'Tatuagem, piercing ou procedimento invasivo feitos recentemente.',
      'Consumo de bebida alcoólica nas últimas horas.',
      'Uso recente de certos medicamentos ou vacinas, conforme orientação do hemocentro.',
    ],
  },
  {
    id: 'what-to-bring',
    title: 'O que levar no dia',
    description: 'Tenha esses itens em mãos para agilizar o atendimento.',
    items: [
      'Documento oficial com foto.',
      'Informações básicas de contato atualizadas.',
      'Comprovante de agendamento, se quiser consultar o horário com rapidez.',
      'Disposição para avisar a equipe caso não esteja se sentindo bem.',
    ],
  },
];
