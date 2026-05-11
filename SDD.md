# SDD — Doe+

## 1. Visão geral

O **Doe+** é um PWA mobile-first que conecta doadores a hemocentros, reduzindo a distância entre intenção de doar e doação efetiva. O MVP permite ver estoques de sangue, encontrar locais, realizar pré-triagem digital, agendar doação, receber alertas simulados e acompanhar histórico/impacto.

## 2. Decisões fechadas

| Tema | Decisão |
|---|---|
| Plataforma | PWA mobile-first, 100% mobile |
| Escopo | Somente frontend |
| Dados | Mockados localmente |
| Backend | Não implementar |
| Desktop/tablet | Ignorar |
| Dark mode | Não implementar |
| Dashboard hemocentro | Fora do MVP |
| Stack | React + Vite + TypeScript + Tailwind CSS + Vercel |
| Persistência | LocalStorage |
| Design base | Design system do Figma adaptado para saúde/doação |

## 3. Personas

| Persona | Necessidade |
|---|---|
| Doador potencial | Saber se pode doar, achar local e agendar sem burocracia. |
| Doador ativo | Reagendar rápido, acompanhar intervalo entre doações e receber alertas. |
| Hemocentro | Representado apenas por dados mockados de estoque, agenda e localização. |

## 4. Funcionalidades obrigatórias

| ID | Funcionalidade | Descrição |
|---|---|---|
| F01 | Onboarding | 3 telas curtas explicando impacto, estoque e agendamento. |
| F02 | Login mockado | Entrar com e-mail/senha fictícios ou continuar como visitante. |
| F03 | Cadastro mockado | Criar perfil local com nome, e-mail, tipo sanguíneo e cidade. |
| F04 | Home | Resumo de impacto, estoque crítico, CTA de agendamento e hemocentros próximos. |
| F05 | Termômetro de estoque | Cards por tipo sanguíneo com status crítico, baixo, estável ou cheio. |
| F06 | Busca de hemocentros | Lista filtrável por distância, cidade, urgência e disponibilidade. |
| F07 | Detalhe do hemocentro | Estoque, endereço, horário, requisitos e horários disponíveis. |
| F08 | Pré-triagem digital | Wizard com perguntas eliminatórias e resultado apto/inapto temporário. |
| F09 | Agendamento | Selecionar hemocentro, data, horário e confirmar. |
| F10 | Confirmação | Tela de sucesso com resumo e orientação. |
| F11 | Histórico | Doações anteriores e agendamentos futuros mockados. |
| F12 | Notificações | Alertas simulados de estoque, lembrete e aptidão. |
| F13 | Perfil | Dados pessoais, tipo sanguíneo, impacto social e configurações. |
| F14 | FAQ/Orientações | Dúvidas sobre requisitos básicos de doação. |

## 5. Fora do MVP

| Item | Motivo |
|---|---|
| Dashboard administrativo | Escopo confirmado como fora. |
| API real de hemocentros | Projeto é frontend mockado. |
| Geolocalização real obrigatória | Usar localização mockada e permissão simulada. |
| Login real | Não há backend. |
| Dados reais de saúde | Evitar risco LGPD no trabalho acadêmico. |
| Modo dark | Solicitação explícita: não implementar. |

## 6. Arquitetura frontend

```txt
src/
  app/
    App.tsx
    routes.tsx
    providers/
      AppStateProvider.tsx
  assets/
    icons/
    illustrations/
  components/
    ui/
      Button.tsx
      Input.tsx
      Card.tsx
      Badge.tsx
      Switch.tsx
      SegmentedControl.tsx
      BottomNav.tsx
      TopBar.tsx
      ProgressBar.tsx
      Modal.tsx
    domain/
      BloodStockCard.tsx
      HemocenterCard.tsx
      AppointmentCard.tsx
      ScreeningQuestion.tsx
      ImpactSummary.tsx
      NotificationItem.tsx
  data/
    mockUser.ts
    mockHemocenters.ts
    mockAppointments.ts
    mockNotifications.ts
    screeningQuestions.ts
  features/
    onboarding/
    auth/
    home/
    search/
    hemocenter/
    screening/
    schedule/
    history/
    notifications/
    profile/
    faq/
  hooks/
    useLocalStorage.ts
    useAppState.ts
  styles/
    tokens.css
    globals.css
  types/
    domain.ts
  utils/
    eligibility.ts
    date.ts
    format.ts
```

## 7. Rotas

| Rota | Tela | Acesso |
|---|---|---|
| `/onboarding` | Onboarding | Público |
| `/login` | Login | Público |
| `/register` | Cadastro | Público |
| `/forgot-password` | Recuperação mockada | Público |
| `/home` | Home | Logado ou visitante |
| `/stocks` | Termômetro completo | Logado ou visitante |
| `/search` | Buscar hemocentro | Logado ou visitante |
| `/hemocenter/:id` | Detalhe hemocentro | Logado ou visitante |
| `/screening/:hemocenterId` | Pré-triagem | Logado |
| `/schedule/:hemocenterId` | Agendamento | Logado e apto |
| `/schedule/success/:appointmentId` | Sucesso | Logado |
| `/history` | Histórico | Logado |
| `/notifications` | Notificações | Logado |
| `/profile` | Perfil | Logado |
| `/settings` | Configurações | Logado |
| `/faq` | FAQ | Público |

Regra: visitante pode navegar, mas ao tentar agendar deve ir para login/cadastro.

## 8. Navegação principal

Bottom nav fixo com 4 itens:

| Item | Rota | Ícone sugerido |
|---|---|---|
| Início | `/home` | Home |
| Buscar | `/search` | Search/Location |
| Agenda | `/history` | Time/Calendar |
| Perfil | `/profile` | Profile |

## 9. Telas

| Tela | Conteúdo |
|---|---|
| Onboarding 1 | “Doe sangue, salve vidas” + ilustração. |
| Onboarding 2 | “Veja onde seu tipo sanguíneo é mais necessário”. |
| Onboarding 3 | “Agende em poucos passos”. |
| Login | E-mail, senha, entrar, continuar visitante. |
| Cadastro | Nome, e-mail, senha, cidade, tipo sanguíneo opcional. |
| Home | Saudação, alerta de estoque, impacto, CTA, hemocentros próximos. |
| Estoques | Grid dos tipos sanguíneos com status. |
| Buscar | Campo de busca, filtros e lista de hemocentros. |
| Detalhe hemocentro | Estoque, endereço, horários, CTA pré-triagem. |
| Pré-triagem | Perguntas uma a uma, progresso, resultado. |
| Agendamento | Seleção de data e horário. |
| Sucesso | Resumo, orientações e botão para histórico. |
| Histórico | Agendamentos futuros e doações concluídas. |
| Notificações | Lista de alertas simulados. |
| Perfil | Dados, impacto, tipo sanguíneo, configurações. |
| FAQ | Requisitos, preparo e impedimentos comuns. |

## 10. Tipos TypeScript

```ts
export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type StockStatus = 'critical' | 'low' | 'stable' | 'full';

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  city: string;
  bloodType?: BloodType;
  lastDonationDate?: string;
  donationsCount: number;
  isGuest: boolean;
};

export type Hemocenter = {
  id: string;
  name: string;
  city: string;
  address: string;
  distanceKm: number;
  openingHours: string;
  phone: string;
  stock: Record<BloodType, StockStatus>;
  availableSlots: AppointmentSlot[];
};

export type AppointmentSlot = {
  id: string;
  date: string;
  time: string;
  available: boolean;
};

export type ScreeningAnswer = {
  questionId: string;
  answer: boolean;
};

export type ScreeningResult = {
  eligible: boolean;
  reason?: string;
  retryAfterDays?: number;
};

export type Appointment = {
  id: string;
  userId: string;
  hemocenterId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  screeningResult: ScreeningResult;
};

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  type: 'stock' | 'appointment' | 'eligibility' | 'impact';
  read: boolean;
  createdAt: string;
};
```

## 11. Mocks mínimos

### Hemocentro

```ts
export const mockHemocenters = [
  {
    id: 'hc-001',
    name: 'Hemocentro Central',
    city: 'Contagem',
    address: 'Av. Principal, 1200',
    distanceKm: 2.4,
    openingHours: 'Seg a Sex, 08:00 às 17:00',
    phone: '(31) 3333-0001',
    stock: {
      'A+': 'stable',
      'A-': 'low',
      'B+': 'stable',
      'B-': 'critical',
      'AB+': 'full',
      'AB-': 'low',
      'O+': 'critical',
      'O-': 'critical'
    },
    availableSlots: [
      { id: 's1', date: '2026-04-15', time: '09:00', available: true },
      { id: 's2', date: '2026-04-15', time: '10:30', available: true },
      { id: 's3', date: '2026-04-16', time: '14:00', available: false }
    ]
  }
];
```

### Pré-triagem

```ts
export const screeningQuestions = [
  {
    id: 'q1',
    text: 'Você está se sentindo bem hoje?',
    blockingWhen: false,
    reason: 'A doação exige bom estado geral de saúde.'
  },
  {
    id: 'q2',
    text: 'Você teve febre, gripe ou infecção nos últimos 7 dias?',
    blockingWhen: true,
    reason: 'Aguarde estar sem sintomas para doar.'
  },
  {
    id: 'q3',
    text: 'Você fez tatuagem ou piercing nos últimos 12 meses?',
    blockingWhen: true,
    reason: 'Pode haver impedimento temporário conforme regra do hemocentro.'
  },
  {
    id: 'q4',
    text: 'Você ingeriu bebida alcoólica nas últimas 12 horas?',
    blockingWhen: true,
    reason: 'É necessário aguardar o intervalo recomendado.'
  },
  {
    id: 'q5',
    text: 'Você dormiu pelo menos 6 horas na última noite?',
    blockingWhen: false,
    reason: 'Repouse antes de doar.'
  }
];
```

## 12. Regras de negócio mockadas

| Regra | Comportamento |
|---|---|
| Visitante tenta agendar | Redireciona para `/login`. |
| Pré-triagem apta | Libera agendamento. |
| Pré-triagem inapta | Mostra motivo e bloqueia agendamento. |
| Agendamento confirmado | Salva no LocalStorage. |
| Agendamento futuro | Aparece em Histórico/Agenda. |
| Estoque crítico do tipo do usuário | Exibe alerta prioritário na Home. |
| Tipo sanguíneo indefinido | Exibe CTA para completar perfil. |
| Notificações | Podem ser marcadas como lidas. |
| Logout | Limpa sessão; mocks permanecem. |

## 13. Fluxos

```txt
Primeiro acesso:
Onboarding -> Login/Cadastro/Visitante -> Home

Agendamento:
Home/Search -> Hemocentro -> Pré-triagem -> Apto -> Data/horário -> Confirmação -> Histórico

Inaptidão:
Pré-triagem -> Inapto -> Motivo -> Orientação -> Home

Perfil incompleto:
Home -> Completar perfil -> Salvar tipo sanguíneo -> Home personalizada
```

## 14. PWA

| Item | Especificação |
|---|---|
| Display | `standalone` |
| Orientation | `portrait` |
| Service worker | Cache do shell estático |
| Offline | Fallback “Você está offline” |
| Ícones | 192x192 e 512x512 |

```json
{
  "name": "Doe+",
  "short_name": "Doe+",
  "start_url": "/",
  "display": "standalone",
  "orientation": "portrait",
  "theme_color": "#FF4D4F",
  "background_color": "#FFFFFF",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

## 15. Definition of Done

- Todas as rotas principais existem.
- Todos os fluxos obrigatórios são navegáveis.
- Dados mockados parecem reais.
- Pré-triagem controla o agendamento.
- LocalStorage persiste sessão, perfil e agendamentos.
- UI segue tokens adaptados.
- App funciona em viewport mobile sem scroll horizontal.
- PWA tem manifest e service worker.
- Não há dashboard admin, backend ou dark mode.
