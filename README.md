# Doe+ — Documentação do MVP PWA

Este pacote é a fonte única de verdade para desenvolver o **Doe+**, um PWA mobile-first de doação de sangue.

## Escopo fechado

- Plataforma: **PWA 100% mobile**, portrait.
- Stack: **React + Vite + TypeScript + Tailwind CSS + Vercel**.
- Backend: **não implementar**.
- Dados: **mockados localmente**.
- Persistência: **LocalStorage** para simular sessão, perfil, agendamentos e preferências.
- Dark mode: **não implementar**.
- Desktop/tablet: **não otimizar**.
- Dashboard administrativo: **fora do MVP**.
- App: **somente frontend interativo**, com comportamento próximo de produção.

## Arquivos

| Arquivo | Finalidade |
|---|---|
| `SDD.md` | Documento técnico principal do produto, escopo, rotas, telas, componentes e regras. |
| `DESIGN_SYSTEM.md` | Tokens visuais, cores adaptadas do Figma, tipografia, componentes e uso semântico. |
| `HARNESS_ENGINEERING.md` | Contratos de implementação, fluxos de validação, critérios de aceite e regressões proibidas. |
| `AGENTS.md` | Instruções para IAs/desenvolvedores trabalharem no projeto sem desviar do escopo. |

## Regra de divergência

Se houver conflito entre documentação, Figma, implementação ou interpretação de escopo, **parar e perguntar ao responsável**, apresentando uma recomendação objetiva. Não escolher silenciosamente.

## Prioridade de decisão

1. `AGENTS.md`
2. `SDD.md`
3. `DESIGN_SYSTEM.md`
4. `HARNESS_ENGINEERING.md`
5. Código existente do projeto
6. Figma como referência visual, adaptado ao tema de doação de sangue

