# Design System — Doe+

Design baseado no Figma recebido, adaptado do contexto petshop/marketplace para saúde e doação de sangue.

## 1. Princípio visual

Manter a estrutura visual mobile do Figma: cards arredondados, inputs altos, botões pill, navegação inferior e tipografia Poppins. Adaptar a identidade para doação de sangue usando vermelho como ação principal e azul/roxo original como apoio visual.

## 2. Tokens de cor

```css
:root {
  --color-primary: #ff4d4f;
  --color-primary-dark: #d9363e;
  --color-primary-soft: #fff1f0;

  --color-accent: #4048fd;
  --color-accent-soft: #f0f2ff;

  --color-success: #52c41a;
  --color-warning: #faad14;
  --color-info: #1890ff;
  --color-error: #ff4d4f;

  --color-background: #f8f8f8;
  --color-surface: #ffffff;

  --color-text-strong: #000000;
  --color-text-default: #1a1919;
  --color-text-secondary: #4d4c4c;
  --color-text-muted: #807f7e;
  --color-text-disabled: #b3b1b0;

  --color-border: #e5e4e3;

  --shadow-card: 4px 4px 20px rgba(0, 0, 0, 0.07);
  --shadow-soft: 0 1px 2px rgba(0, 0, 0, 0.12);
}
```

## 3. Uso semântico

| Uso | Cor |
|---|---|
| CTA principal | `--color-primary` |
| CTA pressionado/ativo forte | `--color-primary-dark` |
| Fundo suave de urgência | `--color-primary-soft` |
| Ação secundária/foco | `--color-accent` |
| Fundo secundário suave | `--color-accent-soft` |
| Estoque crítico | `--color-error` |
| Estoque baixo | `--color-warning` |
| Estoque estável | `--color-success` |
| Informação | `--color-info` |
| App background | `--color-background` |
| Cards e inputs | `--color-surface` |

## 4. Tailwind theme

```ts
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#FF4D4F',
        dark: '#D9363E',
        soft: '#FFF1F0'
      },
      accent: {
        DEFAULT: '#4048FD',
        soft: '#F0F2FF'
      },
      success: '#52C41A',
      warning: '#FAAD14',
      info: '#1890FF',
      background: '#F8F8F8',
      surface: '#FFFFFF',
      border: '#E5E4E3',
      text: {
        strong: '#000000',
        default: '#1A1919',
        secondary: '#4D4C4C',
        muted: '#807F7E',
        disabled: '#B3B1B0'
      }
    },
    fontFamily: {
      sans: ['Poppins', 'sans-serif']
    },
    borderRadius: {
      card: '16px',
      button: '30px'
    },
    boxShadow: {
      card: '4px 4px 20px rgba(0,0,0,0.07)'
    }
  }
}
```

## 5. Tipografia

Fonte principal: **Poppins**.

| Token | Peso | Tamanho | Uso |
|---|---:|---:|---|
| Display | 700 | 36–40px | Onboarding/hero |
| H1 | 700 | 28px | Títulos de tela |
| H2 | 700 | 24px | Seções principais |
| H3 | 600 | 20px | Cards importantes |
| Body | 400/500 | 14–16px | Texto padrão |
| Caption | 400/500 | 12px | Ajuda, erro, legenda |
| Button | 700 | 16px | Botões principais |

## 6. Layout mobile

```txt
Viewport alvo: 375px x 812px
Padding horizontal: 24px
Card radius: 16px
Button radius: 30px
Button height: 60px
Input height: 60px
Bottom nav height: 90px
Header/status area: 44px + header interno
```

## 7. Espaçamento

| Token | Valor |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |

## 8. Componentes base

| Componente | Variantes obrigatórias |
|---|---|
| Button | `primary`, `secondary`, `outline`, `disabled` |
| Input | `default`, `typing`, `filled`, `error` |
| Card | `default`, `clickable`, `highlight` |
| Badge | `critical`, `warning`, `success`, `info`, `neutral` |
| Switch | `active`, `inactive` |
| SegmentedControl | duas opções; estado ativo vermelho ou accent quando secundário |
| BottomNav | 4 itens; item ativo em vermelho |
| TopBar | título, voltar, ação opcional |
| ProgressBar | usado na pré-triagem |

## 9. Componentes de domínio

| Componente | Função |
|---|---|
| `BloodStockCard` | Exibe tipo sanguíneo, status e termômetro visual. |
| `HemocenterCard` | Exibe nome, distância, cidade, disponibilidade e estoque crítico. |
| `AppointmentCard` | Exibe data, horário, hemocentro e status. |
| `ScreeningQuestion` | Renderiza pergunta da pré-triagem. |
| `ImpactSummary` | Exibe doações e vidas impactadas. |
| `NotificationItem` | Exibe alerta e estado lido/não lido. |

## 10. Regras visuais

- Não usar dark mode.
- Não usar layout desktop/tablet.
- O vermelho é a cor principal do produto, não apenas erro.
- O azul/roxo do Figma vira cor de apoio, não CTA principal.
- Erros devem usar ícone/texto além da cor.
- Todo botão principal deve ter altura confortável para toque.
- Cards precisam parecer clicáveis quando tiverem navegação.
- Manter linguagem visual clara, leve e confiável; evitar aparência hospitalar pesada.
