# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Todos os membros de uma congregação. Usam o app para cadastrar e gerenciar endereços, criando cartões de territórios. Usuário secundário: o administrador da organização, que emite tokens de acesso.

## Product Purpose

Gerenciamento de endereços e tarjetas feito sob medida para congregações, com foco no detalhamento do endereço como posição geográfica e foto, respeitando a lei LGPD. Sucesso significa o membro conseguir cadastrar, visualizar e organizar seus endereços/territórios de forma segura e em português do Brasil, com expansão futura para organização completa de reuniões (designações de partes, mecânicas e de limpeza, com programação).

## Positioning

Produto sob medida para congregações, diferenciado por endereço como posição geográfica + foto + conformidade com LGPD, e por controle de acesso via token de 9 caracteres emitido pela congregação. Um produto genérico de endereços não teria esse escopo congregacional, esse fluxo de token por organização nem esse compromisso com LGPD.

## Operating Context

Uso por membros da congregação via PWA em dispositivo móvel, em qualquer situação do dia a dia. O administrador da organização gera e distribui tokens de acesso. Futuro: programação completa de reuniões com designações.

## Capabilities and Constraints

- Login via Google
- Token de acesso de 9 caracteres alfanuméricos para entrar ou criar uma organização
- Entrar em organização existente ou criar nova
- Gerenciar endereços e tarjetas (cartões de território)
- Sair da conta e excluir conta
- PWA (installable, offline-capable)
- Idioma: pt-BR (expansão para outros idiomas prevista)
- LGPD: obrigatório
- Arquitetura: Next.js 16, React 19, Tailwind 4, better-auth, drizzle/neon

## Brand Commitments

Nome "Direcciones", voz em pt-BR, PWA, conformidade com LGPD.

## Evidence on Hand

Código existente no repositório (`src/`), incluindo fluxo de login, welcome com token, páginas de organização e componentes de UI (dialog, card, button, etc.).

## Product Principles

1. Segurança e privacidade primeiro (LGPD obrigatório, sem exceção).
2. Experiência móvel nativa via PWA; o membro entra e resolve em poucos toques.
3. O endereço é tratado como posição geográfica com foto, não como texto livre genérico.
4. Acesso controlado por organização via token; ninguém entra sem convite da congregação.
5. Interface em português do Brasil, clara e direta, sem jargão técnico.

## Accessibility & Inclusion

Conformidade com LGPD como requisito obrigatório; foco em usuários de dispositivo móvel com conectividade variável.
