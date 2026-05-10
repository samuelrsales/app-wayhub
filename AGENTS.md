# AGENTS.md — Doe+

Instruções obrigatórias para qualquer IA ou desenvolvedor que trabalhar neste projeto.

## 1. Papel do agente

Você deve desenvolver ou ajustar o **Doe+**, um PWA mobile-first de doação de sangue, usando somente a documentação deste repositório e o código existente. Não usar memórias, suposições de outros projetos ou escopos externos.

## 2. Escopo imutável

- App: **Doe+**.
- Tipo: **PWA 100% mobile**, portrait.
- Stack: **React + Vite + TypeScript + Tailwind CSS**.
- Hospedagem esperada: **Vercel**.
- Implementar somente **frontend**.
- Usar somente **dados mockados locais**.
- Persistir simulações com **LocalStorage**.
- Não implementar backend, API real, autenticação real ou banco de dados.
- Não implementar dark mode.
- Não implementar dashboard administrativo.
- Não otimizar para desktop/tablet.

## 3. Prioridade de documentação

Quando houver conflito, seguir esta ordem:

1. `AGENTS.md`
2. `SDD.md`
3. `DESIGN_SYSTEM.md`
4. `HARNESS_ENGINEERING.md`
5. Código existente
6. Figma como referência visual adaptada para doação de sangue

## 4. Regra de divergência

Se existir divergência entre documentação, Figma, código ou requisito, **pare e pergunte antes de continuar**. A pergunta deve conter:

- o conflito identificado;
- os caminhos possíveis;
- uma recomendação objetiva.

Não tomar decisões silenciosas em divergências de escopo, fluxo, cor principal, stack ou dados.

## 5. Regras de design

- Usar vermelho `#FF4D4F` como cor principal do Doe+.
- Usar `#4048FD` apenas como accent/foco secundário.
- Usar Poppins como fonte principal.
- Manter estética mobile do Figma: cards arredondados, botões pill, inputs altos, bottom nav.
- Não criar modo escuro.
- Não depender só de cor para comunicar erro/alerta.
- Manter toque confortável: botões e áreas clicáveis com altura mínima próxima de 48px.

## 6. Regras de arquitetura

- Criar componentes reutilizáveis antes de montar telas.
- Separar componentes genéricos em `src/components/ui`.
- Separar componentes de negócio em `src/components/domain`.
- Separar mocks em `src/data`.
- Separar tipos em `src/types/domain.ts`.
- Separar regras em `src/utils`.
- Evitar duplicar lógica em telas.
- Evitar instalar bibliotecas sem necessidade clara.

## 7. Regras de dados

- Não usar dados reais de saúde.
- Não buscar APIs externas.
- Não criar backend fake fora do frontend.
- Simular usuário, hemocentros, estoque, notificações e agendamentos via mocks.
- LocalStorage pode armazenar: sessão mockada, onboarding concluído, perfil, agendamentos, notificações lidas.

## 8. Fluxos que não podem quebrar

- Onboarding -> Login/Cadastro/Visitante -> Home.
- Visitante pode navegar, mas não pode agendar sem login mockado.
- Agendamento sempre exige pré-triagem apta.
- Pré-triagem inapta bloqueia agendamento e mostra motivo.
- Agendamento confirmado aparece no histórico.
- Perfil editado persiste após refresh.
- Notificações podem ser marcadas como lidas.

## 9. O que não fazer

- Não criar prompts de desenvolvimento.
- Não alterar o nome Doe+.
- Não mudar stack sem autorização.
- Não criar dashboard administrativo.
- Não criar modo escuro.
- Não substituir mocks por API real.
- Não adicionar desktop/tablet como foco.
- Não criar componentes duplicados quando um componente existente puder ser parametrizado.
- Não remover acessibilidade básica.

## 10. Validação antes de concluir tarefa

Antes de finalizar qualquer implementação, validar:

```txt
- App roda sem erro
- Tela testada em largura mobile próxima de 375px
- Não há scroll horizontal
- Fluxo relacionado funciona até o fim
- Estado persiste quando esperado
- UI usa tokens do design system
- Nenhum item fora de escopo foi adicionado
```

## 11. Entrega esperada de cada alteração

Toda alteração deve deixar o projeto em estado executável, com componentes organizados, tipagem coerente e sem dependência de backend.
