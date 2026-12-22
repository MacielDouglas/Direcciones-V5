---
name: Direcciones
description: Gerenciamento de endereços e tarjetas para congregações
colors:
  primary: "#111111"
  accent: "#ff385c"
  neutral-bg: "#f7f7f6"
  foreground: "#111111"
  border: "#e8e8e6"
  destructive: "#dc2626"
  success: "#008a05"
  ring: "#ff385c"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.3em"
rounded:
  sm: "calc(0.75rem - 4px)"
  md: "calc(0.75rem - 2px)"
  lg: "0.75rem"
  xl: "calc(0.75rem + 4px)"
  2xl: "calc(0.75rem + 8px)"
components:
  button-default:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    size: "h-11 px-5 py-2.5"
  button-default-hover:
    backgroundColor: "opacity-90"
  button-outline:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    border: "1px {colors.border}"
  button-outline-hover:
    backgroundColor: "{colors.neutral-bg}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
  card:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    border: "1px {colors.border}/70"
  input:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    border: "1px {colors.border}"
    padding: "h-12 px-4"
  dialog:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    width: "sm:max-w-[420px]"
  dialog-close:
    backgroundColor: "transparent"
    textColor: "text-foreground/60"
    rounded: "rounded-full"
---

# Design System: Direcciones

## Overview

**Creative North Star: "O Cartório do Território"**

O visual do Direcciones trata cada endereço como um cartão de território: um registro direto, confiável e respeitoso, sem ornamentação desnecessária. A paleta é quase monocromática, com um único acento de alerta (Cárie Vermelha) que chama atenção só quando necessário. O fundo Papel Manjerona traz calor sem distrair, e o Encíslo dá autoridade silenciosa aos elementos estruturais.

A filosofia visual é de cartório moderno: simples, alegre, amigável, fácil de usar. Nada grita; tudo comunica. A tipografia Figtree sustenta a leitura rápida em dispositivo móvel, com cabeçalhos fortes e corpo confortável. Borda suave, preenchimento generoso e estados de foco visíveis garantem que qualquer membro da congregação consiga navegar sem hesitação.

**Key Characteristics:**
- Quase monocromático, um acento de alerta (Cárie Vermelha) usado com parcimônia
- Figtree como única família tipográfica, display e corpo
- Bordas arredondadas generosas (raio base 12px)
- Sombras suaves e deslocadas, nunca halos de cor zero-offset
- Estados de foco com anel de 2px em Cárie Vermelha
- Fundo Papel Manjerona para descanso visual

## Colors

Quase monocromático, com um único acento de alerta. Tons neutros quentes para descanso visual; Encíslo para autoridade silenciosa.

### Primary / Neutral
- **Encíslo** (#111111): cor primária e de texto principal. Usado em cabeçalhos, botões primários e elementos estruturais. No tema escuro inverte para branco.
- **Papel Manjerona** (#f7f7f6): fundo neutro de cards, secundários e superfícies de descanso. Quente sem distrair.

### Accent
- **Cárie Vermelha** (#ff385c): acento de alerta e estado de foco (ring). Usado com parcimônia — apenas onde a atenção é necessária (botão destrutivo, foco, seleção de texto).

### Neutral / Destructive / Success
- **Borda** (#e8e8e6): divisórias sutis entre superfícies.
- **Destrutivo** (#dc2626): ações irreversíveis (exclusão de conta).
- **Sucesso** (#008a05): confirmações de ação concluída.

**The One Accent Rule.** Cárie Vermelha aparece apenas em estados que exigem atenção (foco, destrutivo, seleção de texto). Nunca em decoração.

## Typography

**Display / Body / Label-Mono Fonts:** Figtree (sem serifa, geometricamente amigável) para tudo; mono apenas para dados de medida (token de acesso).

### Hierarchy
- **Display** (28px, 800, leading 1.15, tracking -0.03em): cabeçalhos principais de página (ex.: "Bem-vindo de volta", "Digite seu token de acesso").
- **Headline** (16px, 800, leading 1.25, tracking -0.02em): títulos de seção e cards (ex.: "Entrar na organização").
- **Body** (15px, 400, leading 1.5, tracking -0.02em): texto corrido e descrições.
- **Label** (14px, 600, leading 1.25, tracking -0.02em): rótulos de campo e botões.
- **Mono** (15px, 600, leading 1.25, tracking 0.3em): token de acesso de 9 caracteres, leitura mecânica.

## Layout

Grid e container baseados no Tailwind padrão. Largura máxima de conteúdo em 380px (login, welcome) e 420px (dialog). Espaçamento entre grupos apertado, separação entre seções generosa. Mais espaço acima de um heading do que abaixo. Páginas ocupam `min-h-dvh` com conteúdo centralizado.

### Breakpoints

Dois modos distintos por tamanho de tela, com recorte em 480px:

- **Mobile (<480px): aparência React Native.** Navegação por abas inferior (bottom tab bar), tela cheia sem scroll horizontal, componentes com touch targets generosos (mínimo 44×44px), inputs e botões em largura total, barra de status respeitada, e gestos de swipe onde fizer sentido. O layout empilha verticalmente; não há colunas laterais.
- **Desktop (≥480px): aparência de dashboard responsivo.** Sidebar de navegação fixa à esquerda, grade de conteúdo com múltiplas colunas, cards lado a lado, headers de página com ações à direita, e aproveitamento da largura disponível sem esticar conteúdo além de 1280px de linha de leitura.

### Visual Inspiration

Todas as telas, em ambos os modos, são inspiradas nos aplicativos móveis do Uber e do Airbnb — navegação fluida, estados de carregamento elegantes, mapas e cards de localização, e preenchimento generoso — com foco em aplicativos premiados pelo Awwwards (https://www.awwwards.com): composições ousadas dentro da identidade, micro-interações refinadas, tipografia intencional e qualidade de acabamento de nível de prêmio.

**The Two-Mode Rule.** Nunca misture a aparência React Native com a de dashboard no mesmo breakpoint. Abaixo de 480px o usuário sente que está em um app nativo; acima, sente que está em um painel de controle web.


## Elevation & Depth

Sombras suaves e deslocadas com blur, nunca halos de cor com offset zero.

**Shadow Vocabulary:**
- `shadow-card`: `0 1px 2px rgb(0 0 0 / 0.05), 0 12px 28px -16px rgb(0 0 0 / 0.18)` — cards e superfícies elevadas.
- `shadow-pill`: `0 1px 2px rgb(0 0 0 / 0.06), 0 8px 20px -10px rgb(0 0 0 / 0.2)` — pílulas e controles pequenos.

Declare a elevação uma vez: borda ou sombra (não ambas empilhadas).

## Shapes

Raio base de 12px (0.75rem) para cards e superfície maiores. Pílulas (`rounded-full`) para botões, inputs e controles pequenos. Bordas completas — nunca uma bar lateral ou pseudo-elemento de um só lado.

## Components

**Buttons**
- Default: fundo Encíslo, texto branco, `rounded-full`, hover opacidade 90. Ação primária.
- Outline: fundo Papel Manjerona, borda sutil, hover levemente mais escuro. Ação secundária.
- Destructive: fundo destrutivo, texto branco. Ação irreversível.
- Ghost: sem fundo, texto foreground, hover leve. Ação discreta.
- Todos com foco visível (anel 2px Cárie Vermelha), estado desabilitado com opacidade 50 e sem pointer events.

**Card**
- Fundo Papel Manjerona, borda 1px borda/70, raio 12px, sombra `shadow-card`. Preenchimento generoso (p-5). Nunca aninhar cards dentro de cards.

**Input**
- Fundo Papel Manjerona, borda 1px, raio 12px, preenchimento vertical h-12. Foco com anel 2px Cárie Vermelha. Placeholder em muted-foreground.

**Dialog**
- Overlay com backdrop blur suave, conteúdo centralizado, largura máxima 420px, altura máxima 88dvh com rolagem. Botão fechar (X) no canto superior direito. Estados de foco visíveis.

**Signature Component: Cartão de Território**
- Card com endereço como posição geográfica + foto, raio 12px, sombra suave. Componente distintivo do produto, usado para representar cada endereço cadastrado.

## Do's and Don'ts

### Do:
- Use Figtree para todo o texto; mono só para dados de medida (token de acesso).
- Mantenha tracking entre -0.02 e -0.03em para display e headline; nunca abaixo de -0.04em.
- Use Cárie Vermelha apenas onde a atenção é necessária (foco, destrutivo, seleção).
- Use `shadow-card` ou `shadow-pill` para elevação; nunca ambas empilhadas.
- Use `rounded-full` para botões e inputs; `rounded-xl` (12px) para cards.
- Mantenha foco visível com anel 2px em todos os elementos interativos.

### Don't:
- Não use gradiente de texto; use peso ou tamanho para hierarquia.
- Não use glass/blur como decoração pura; só com efeito específico (backdrop do dialog).
- Não use uma bar lateral ou pseudo-elemento de um lado só em rounded box; use borda completa, tint ou ícone/rótulo líder.
- Não use shadow com offset zero e cor dura fora de mundo neobrutalista.
- Não aninhe cards dentro de cards.
- Não invente cores fora do frontmatter; use os tokens declarados.
