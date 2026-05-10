# Harness Engineering — Doe+

## 1. Objetivo

Garantir que o PWA seja implementado de forma rápida, consistente, testável e sem desvio de escopo.

## 2. Contrato de implementação

| Área | Regra |
|---|---|
| Stack | React + Vite + TypeScript + Tailwind CSS |
| Estado | Context API ou Zustand leve |
| Dados | Arquivos mock em `src/data` |
| Persistência | LocalStorage via hook central |
| UI | Componentes reutilizáveis antes de telas |
| Responsividade | Apenas mobile portrait |
| Dark mode | Proibido |
| Backend/API | Proibido neste MVP |
| Dados reais | Proibido usar dados sensíveis reais |

## 3. Ordem recomendada de construção

```txt
1. Configurar projeto PWA
2. Criar tokens e tema Tailwind
3. Criar componentes ui
4. Criar tipos e mocks
5. Criar provider de estado
6. Criar rotas
7. Implementar telas públicas
8. Implementar home/search/hemocentro
9. Implementar pré-triagem/agendamento
10. Implementar histórico/notificações/perfil/FAQ
11. Validar fluxos
12. Ajustar acessibilidade e polish visual
```

## 4. Estado global mínimo

```ts
type AppState = {
  user: UserProfile | null;
  isOnboardingDone: boolean;
  appointments: Appointment[];
  notifications: AppNotification[];
  screeningDraft?: {
    hemocenterId: string;
    answers: ScreeningAnswer[];
    result?: ScreeningResult;
  };
};
```

Ações necessárias:

```ts
loginMock(email: string): void;
logout(): void;
updateProfile(profile: Partial<UserProfile>): void;
completeOnboarding(): void;
saveScreeningResult(result: ScreeningResult): void;
createAppointment(input): Appointment;
cancelAppointment(id: string): void;
markNotificationAsRead(id: string): void;
```

## 5. Testes manuais obrigatórios

### Fluxo feliz

```txt
1. Abrir app
2. Passar onboarding
3. Criar conta mockada
4. Selecionar tipo sanguíneo O-
5. Ver alerta de estoque crítico na Home
6. Abrir hemocentro próximo
7. Responder pré-triagem sem impedimentos
8. Selecionar horário
9. Confirmar agendamento
10. Conferir agendamento no histórico
```

### Fluxo visitante

```txt
1. Entrar como visitante
2. Buscar hemocentro
3. Tentar agendar
4. App deve redirecionar para login/cadastro
```

### Fluxo inapto

```txt
1. Iniciar pré-triagem
2. Marcar tatuagem recente como “sim”
3. App deve bloquear agendamento
4. App deve mostrar motivo e orientação
```

### Fluxo perfil

```txt
1. Abrir perfil
2. Editar cidade e tipo sanguíneo
3. Salvar
4. Reabrir app
5. Dados devem persistir
```

## 6. Critérios de aceite

| ID | Critério |
|---|---|
| A01 | App abre em layout mobile sem scroll horizontal. |
| A02 | Usuário consegue completar onboarding. |
| A03 | Usuário consegue entrar com login mockado. |
| A04 | Usuário consegue navegar como visitante. |
| A05 | Home exibe alerta baseado no tipo sanguíneo quando disponível. |
| A06 | Lista de hemocentros filtra por busca. |
| A07 | Pré-triagem bloqueia agendamento quando resposta impeditiva for marcada. |
| A08 | Pré-triagem apta libera seleção de horário. |
| A09 | Agendamento confirmado aparece no histórico. |
| A10 | Notificação pode ser marcada como lida. |
| A11 | Perfil pode ser editado e persiste localmente. |
| A12 | PWA pode ser instalado em ambiente compatível. |
| A13 | Não existe dark mode. |
| A14 | Não existe dashboard administrativo. |

## 7. Regressões proibidas

| ID | Não pode acontecer |
|---|---|
| R01 | Tela quebrar em 375px de largura. |
| R02 | Usar azul/roxo como CTA principal no lugar do vermelho adaptado. |
| R03 | Implementar dashboard admin. |
| R04 | Criar dark mode. |
| R05 | Exigir backend. |
| R06 | Agendamento sem pré-triagem. |
| R07 | Pré-triagem inapta permitir agendamento. |
| R08 | Erro visual depender apenas de cor. |
| R09 | Dados desaparecerem após refresh quando deveriam persistir. |
| R10 | Criar componentes duplicados sem necessidade. |

## 8. Métricas simuladas

| Métrica | Onde aparece |
|---|---|
| Doações realizadas | Perfil/Home |
| Vidas impactadas | Perfil/Home |
| Estoques críticos | Home/Estoques |
| Próxima doação possível | Perfil/Home |
| Agendamentos futuros | Histórico |
| Alertas não lidos | Notificações/Home |

```ts
const livesHelped = donationsCount * 4;
```

## 9. Definition of Done

```txt
- Todas as rotas principais existem
- Todos os fluxos obrigatórios são navegáveis
- Dados mockados parecem reais
- Pré-triagem controla o agendamento
- LocalStorage persiste sessão, perfil e agendamentos
- UI segue tokens adaptados
- App funciona em viewport mobile
- PWA tem manifest e service worker
- Não há dashboard admin, backend ou dark mode
```
