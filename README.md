# Doe+

PWA mobile-first de doação de sangue desenvolvido como MVP frontend com `React + Vite + TypeScript + Tailwind CSS`.

## Integrantes do projeto:
- Gabriella Letícia Oliveira das Chagas
- Guilherme Ernani
- Lucas Eduardo Carneiro Cota
- Ludmilla dos Santos Silva Francisco 
- Samuel Rodrigues Sales

> **Aviso de licença**
>
> Este projeto é disponibilizado publicamente apenas para fins de visualização,
> avaliação e demonstração técnica. O código-fonte não possui licença open source.
> Todos os direitos são reservados. Não é permitido copiar, redistribuir,
> modificar, vender, sublicenciar ou reutilizar este projeto, total ou parcialmente,
> sem autorização prévia e por escrito do autor.

## Como rodar

```bash
npm install
npm run dev
```

App local padrão:

- `http://localhost:5173`

## Como buildar

```bash
npm run build
npm run preview
```

## Escopo do MVP

- Frontend-only, sem backend e sem API real.
- Dados 100% mockados em arquivos locais.
- Persistência local via `LocalStorage`.
- PWA mobile-first em modo portrait.
- Login, cadastro e recuperação de senha mockados.
- Busca de hemocentros, pré-triagem, agendamento, histórico, notificações, perfil e FAQ.

## Principais fluxos

1. `onboarding -> login/cadastro/visitante -> home`
2. `visitante -> busca -> tentativa de agendamento -> login`
3. `usuário logado -> pré-triagem apta -> agendamento -> histórico`
4. `usuário logado -> pré-triagem inapta -> bloqueio com motivo`
5. `perfil -> edição -> refresh -> dados persistidos`
6. `notificações -> marcar como lida -> persistência local`

## Funcionalidades principais

- Home com alerta de estoque baseado no tipo sanguíneo do perfil.
- Busca e detalhe de hemocentros com horários mockados.
- Pré-triagem com bloqueio quando houver impedimento temporário.
- Agendamento liberado apenas após resultado apto.
- Histórico com próximos agendamentos e registros concluídos/cancelados.
- Perfil com nome, e-mail, cidade, tipo sanguíneo, total de doações, vidas impactadas e próxima doação possível.
- Configurações simples com notificações simuladas on/off e logout.
- FAQ com requisitos, preparo, impedimentos temporários e itens para levar no dia.

## Persistência local

O projeto salva localmente:

- onboarding concluído
- sessão mockada
- perfil do usuário
- agendamentos
- notificações lidas
- preferência de notificações simuladas
- rascunho de pré-triagem

## Limitações intencionais

- Não existe backend.
- Não existe autenticação real.
- Não existe integração com hemocentros reais.
- Não existe dashboard administrativo.
- Não existe dark mode.
- Não há foco em desktop ou tablet.
- Notificações, agenda, estoques e elegibilidade são simulações de frontend.

## Publicação na Vercel

Este projeto está pronto para deploy estático.

Passos sugeridos:

1. Importar o repositório na Vercel.
2. Manter o framework detectado como `Vite`.
3. Usar os comandos padrão:
   - `Build Command`: `npm run build`
   - `Output Directory`: `dist`
4. Publicar.

## Documentação de apoio

- `AGENTS.md`
- `SDD.md`
- `DESIGN_SYSTEM.md`
- `HARNESS_ENGINEERING.md`
