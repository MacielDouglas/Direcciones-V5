---
name: Direcciones
description: Sistema visual do aplicativo de gerenciamento de endereços e cartões de território para congregações
colors:
  primary: "#111111"
  accent: "#ff385c"
  neutral-bg: "#f7f7f6"
  foreground: "#111111"
  muted-foreground: "#595959"
  border: "#e8e8e6"
  destructive: "#dc2626"
  success: "#008a05"
  surface: "#ffffff"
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
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.2em"
rounded:
  sm: "calc(0.75rem - 4px)"
  md: "calc(0.75rem - 2px)"
  lg: "0.75rem"
  xl: "calc(0.75rem + 4px)"
  2xl: "calc(0.75rem + 8px)"
  full: "9999px"
components:
  button-default:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    size: "min-h-11 px-5 py-2.5"
  button-default-hover:
    backgroundColor: "opacity-90"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    border: "1px {colors.border}"
  button-outline-hover:
    backgroundColor: "{colors.neutral-bg}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    border: "1px {colors.border}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    border: "1px {colors.border}"
    padding: "min-h-12 px-4"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    width: "sm:max-w-[420px]"
  dialog-close:
    backgroundColor: "transparent"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.full}"
---

# Design System: Direcciones

## Propósito visual

### Direção criativa: “O cartório do território”

O Direcciones apresenta cada endereço como um registro territorial claro e fácil de identificar. A interface deve transmitir organização e confiança sem parecer burocrática ou sobrecarregada.

A linguagem visual combina uma base quase monocromática, superfícies quentes e componentes com toque generoso. O destaque rosa é reservado à atenção e ao foco; o vermelho destrutivo é reservado a ações potencialmente irreversíveis. Fotografia e localização ajudam a identificar cartões de território, sem expor informações além do necessário.

**Características principais:**

- Interface limpa, direta e acolhedora.
- Figtree como família tipográfica principal.
- Contraste entre texto escuro e superfícies claras.
- Cantos arredondados e áreas de toque confortáveis.
- Foco visível em todos os controles interativos.
- Destaques visuais usados com parcimônia.
- Endereços representados como cartões de território, não apenas como texto corrido.

## Princípios de design

1. **Clareza antes de ornamentação.** Cada tela deve deixar evidente onde a pessoa está, o que pode fazer e o que aconteceu após uma ação.
2. **Mobile primeiro.** A experiência deve funcionar bem com uma mão, em telas pequenas e com conectividade variável.
3. **Privacidade por padrão.** Não exiba nem armazene localização, foto ou outros dados pessoais além do necessário para a tarefa.
4. **Acessibilidade como requisito.** Cor, animação e gestos nunca devem ser a única forma de transmitir informação ou executar uma ação.
5. **Consistência sem rigidez.** Use os tokens e padrões existentes; crie uma exceção somente quando houver justificativa funcional.
6. **Inspiração, não cópia.** Uber, Airbnb e referências do Awwwards podem inspirar clareza, hierarquia e acabamento; não reproduza telas, textos, marcas ou elementos distintivos.

## Cores

### Tokens

- **Tinta** (`#111111`): texto principal, estrutura e ações primárias.
- **Papel** (`#f7f7f6`): superfície neutra de apoio e áreas de descanso visual.
- **Superfície** (`#ffffff`): fundo de cartões, formulários e diálogos quando for necessário separar camadas.
- **Rosa de destaque** (`#ff385c`): foco e outros estados que precisem chamar atenção, sem uso decorativo.
- **Texto secundário** (`#595959`): texto auxiliar, rótulos secundários e descrições.
- **Borda** (`#e8e8e6`): divisórias e contornos discretos.
- **Destrutivo** (`#dc2626`): ações irreversíveis ou potencialmente destrutivas.
- **Sucesso** (`#008a05`): confirmação de uma ação concluída.

### Regras de uso

- Use texto escuro sobre fundos claros para conteúdo principal.
- Use o rosa de destaque com parcimônia e não dependa dele, isoladamente, para comunicar erro, seleção ou estado.
- Reserve o vermelho destrutivo para ações destrutivas. Não o use como substituto geral do rosa de destaque.
- Sempre associe estados de sucesso, erro e aviso a rótulos, ícones ou mensagens compreensíveis, além da cor.
- Verifique o contraste de texto, controles, bordas e indicadores de foco. Se um token não atingir o contraste necessário para o contexto, escolha uma apresentação acessível e registre a decisão; não preserve a cor à custa da legibilidade.
- Não introduza novas cores sem necessidade. Se a interface precisar de um novo estado ou categoria, documente o token antes de espalhar valores avulsos.

## Tipografia

Use Figtree para a interface. A fonte monoespaçada é reservada a códigos e dados que se beneficiem de alinhamento uniforme, como tokens de acesso.

### Escala tipográfica

- **Display:** 28 px, peso 800, entrelinha 1.15, espaçamento de letras `-0.03em`. Título principal da página.
- **Headline:** 16 px, peso 800, entrelinha 1.25, espaçamento de letras `-0.02em`. Títulos de seção, cartões e diálogos.
- **Body:** 15 px, peso 400, entrelinha 1.5. Texto corrido e descrições.
- **Label:** 14 px, peso 600, entrelinha 1.25. Rótulos de campos e controles.
- **Mono:** 15 px, peso 600, entrelinha 1.4, espaçamento de letras `0.2em`. Tokens e códigos.

### Regras tipográficas

- Não use tamanho pequeno como única forma de diferenciar conteúdo secundário.
- Permita que o texto aumente sem cortar rótulos ou ocultar ações.
- Evite aplicar espaçamento negativo excessivo a textos longos, campos ou conteúdos que precisem ser lidos rapidamente.
- Use texto explícito em ações importantes; não dependa de um ícone isolado quando o significado puder não ser familiar.

## Layout e responsividade

A interface deve ser fluida, com prioridade para telas pequenas. Use os breakpoints e convenções já existentes no projeto sempre que possível.

### Menos de 500 px: experiência móvel

- Priorize uma hierarquia vertical e navegação simples.
- Não use colunas laterais nem exija rolagem horizontal.
- Botões, campos e ações principais devem ocupar a largura disponível quando isso facilitar o uso.
- Controles interativos devem ter área de toque de pelo menos 44 × 44 px.
- Quando houver navegação principal por abas, use uma barra inferior acessível e compatível com áreas seguras do dispositivo.
- Não dependa de gestos de deslizar. Ofereça um controle visível para a mesma ação.
- Respeite as áreas seguras do dispositivo e o comportamento do teclado virtual.
- Mantenha ações importantes alcançáveis sem exigir precisão excessiva ou vários toques desnecessários.

### A partir de 500 px: layout web adaptável

- Amplie o conteúdo de forma gradual, sem esticar campos e cartões além de uma largura confortável.
- Use navegação lateral apenas quando houver largura suficiente para manter conteúdo e controles legíveis.
- Em larguras intermediárias, prefira navegação compacta e composição em uma coluna ou poucas colunas.
- Em telas largas, permita cartões lado a lado e cabeçalhos de página com ações alinhadas.
- Use largura máxima de conteúdo de aproximadamente 1280 px; preserve uma linha de leitura confortável para textos e formulários.
- Não trate 500 px como garantia de espaço suficiente para uma sidebar fixa.

### Áreas de conteúdo

- Login e boas-vindas: conteúdo centralizado, com largura máxima aproximada de 380 px.
- Diálogos: largura máxima aproximada de 420 px, adaptável à viewport.
- Conteúdo principal: largura flexível, com limite máximo definido pelo contexto.
- Páginas: use uma altura mínima compatível com a viewport dinâmica, como `min-h-dvh`, quando apropriado.

## Elevação, bordas e formas

### Sombras

Use sombras leves e consistentes. Não empilhe sombras sem necessidade.

- `shadow-card`: `0 1px 2px rgb(0 0 0 / 0.05), 0 12px 28px -16px rgb(0 0 0 / 0.18)`.
- `shadow-pill`: `0 1px 2px rgb(0 0 0 / 0.06), 0 8px 20px -10px rgb(0 0 0 / 0.2)`.

Escolha entre borda e sombra como recurso principal de separação da superfície. Use ambos somente quando a hierarquia visual exigir e o resultado continuar discreto.

### Raios

- Use `rounded-full` em botões e controles pequenos quando isso mantiver uma área de toque clara.
- Use um raio próximo de 12 px em cartões e superfícies maiores.
- Use bordas completas e consistentes. Não crie uma borda lateral isolada como decoração sem uma função semântica clara.

## Componentes

### Botões

- **Primário:** fundo Tinta, texto branco, formato de pílula. Reservado à ação principal do contexto.
- **Secundário:** fundo claro, borda discreta e texto Tinta.
- **Destrutivo:** fundo Destrutivo, texto branco e confirmação contextual quando a ação puder ser irreversível.
- **Discreto:** sem fundo permanente, texto Tinta e estado de interação visível.
- Todos devem ter foco visível, estado desabilitado identificável e área de toque adequada.
- Estados desabilitados não podem depender apenas de mudanças sutis de cor.
- Não use “sem pointer events” como único sinal de estado desabilitado; controles desabilitados precisam continuar compreensíveis e corretamente semânticos.

### Campos de formulário

- Use rótulos visíveis e persistentes; não use placeholder como único rótulo.
- Associe instruções e erros ao campo correspondente.
- Mantenha a altura mínima de 48 px quando compatível com a plataforma.
- Mostre claramente foco, preenchimento inválido, carregamento e estado desabilitado.
- Não remova o valor digitado nem limpe o formulário após um erro recuperável.
- Ao coletar localização ou foto, explique a finalidade e ofereça uma alternativa quando o fluxo puder funcionar sem esse dado.

### Cartões

- Use uma superfície clara, contorno discreto, raio próximo de 12 px e espaçamento interno confortável.
- Não aninhe cartões sem uma necessidade funcional clara.
- Dê prioridade ao endereço e às informações necessárias para identificar o território.
- Mostre foto ou localização apenas quando isso for necessário para a tarefa e autorizado pelo fluxo do produto.
- Não apresente dados pessoais em prévias, listas ou notificações além do necessário.

### Cartão de território

O cartão de território representa um endereço como registro identificável e organizável.

- Mostre as informações essenciais primeiro.
- Use foto ou indicação geográfica como apoio visual, não como requisito para entender o cartão.
- Não exponha coordenadas exatas em uma visualização resumida se isso não for necessário.
- Forneça ações explícitas para visualizar, editar ou remover o registro, conforme as permissões da pessoa.
- Indique claramente quando a foto ou localização não estiver disponível.
- Não use a fotografia como substituta do endereço textual.

### Diálogos

- Use diálogos para uma tarefa focada, confirmação ou decisão que precise interromper o fluxo atual.
- Em dispositivos móveis, adapte o diálogo à tela e ao teclado virtual; evite conteúdo inacessível por rolagem.
- Forneça título, contexto, ação principal e forma clara de fechar.
- Mantenha o foco dentro do diálogo enquanto estiver aberto e devolva-o ao elemento que o abriu quando fechar.
- Não use um diálogo como padrão para todo formulário.
- Para ações destrutivas, explique o efeito de maneira direta e evite linguagem alarmista.

### Navegação

- Identifique a localização atual da pessoa na aplicação.
- Mantenha os destinos principais consistentes entre páginas.
- Na navegação móvel, forneça rótulos acessíveis e indicação textual ou semântica da aba atual.
- Não use apenas ícones desconhecidos para navegação principal.
- Não esconda a ação principal em um gesto.

## Movimento e estados

- Use transições curtas apenas quando ajudarem a entender uma mudança de estado.
- Respeite `prefers-reduced-motion`; ofereça uma experiência sem movimento não essencial.
- Não use movimento para ocultar atraso, falha ou mudança de conteúdo.
- Toda ação importante deve apresentar um resultado compreensível: sucesso, erro, indisponibilidade ou necessidade de autenticação.
- Loading, vazio, erro, falta de conexão e recuperação são estados visuais documentados, não exceções improvisadas.
- Evite atualizações de interface que provoquem mudanças inesperadas de foco ou deslocamento do conteúdo.

## Privacidade no design

- Solicite localização somente no contexto de uma ação que precise dela e explique a finalidade.
- Não faça a interface depender de permissão de localização se uma entrada manual ou outra alternativa atender ao caso de uso.
- Peça uma foto somente quando o produto precisar dela para o fluxo em questão.
- Evite exibir endereço, coordenadas ou fotos em notificações, URLs, capturas de prévia ou outras superfícies sem necessidade.
- Não indique que um dado está protegido ou oculto se o comportamento real do produto não garantir isso.
- Não armazene conteúdo pessoal em cache offline sem requisito documentado e avaliação do risco.

## Direção visual e referências

Use o Awwwards e referências de aplicativos móveis para pesquisar ideias de hierarquia, navegação e acabamento. A referência informada para pesquisa é:

https://www.awwwards.com/inspiration_search/mobile%20pwa%20app/

As referências de Uber e Airbnb servem somente para inspirar padrões gerais de clareza e fluidez. Não copie suas interfaces, marcas, textos, ilustrações ou elementos distintivos.

## Fazer e evitar

### Fazer

- Seguir os tokens definidos neste arquivo.
- Testar o layout em larguras menores que 500 px e em telas maiores.
- Validar contraste e foco visível nas superfícies reais.
- Preferir controles nativos, semânticos e acessíveis.
- Projetar estados de erro e falta de conexão junto com o fluxo principal.
- Manter componentes pequenos e interativos somente quando necessário.
- Revisar como endereço, foto e localização aparecem em cada contexto.

### Evitar

- Não usar o rosa como decoração ou como único indicador de estado.
- Não introduzir cores ou tipografias sem documentar a necessidade.
- Não usar gradiente em texto para criar hierarquia.
- Não aplicar blur como decoração; use-o somente quando tiver função definida.
- Não usar sombras duras ou halos com deslocamento zero.
- Não aninhar cartões sem motivo.
- Não criar layouts que exijam rolagem horizontal em telas pequenas.
- Não usar animação, gesto, cor ou ícone como único meio de comunicar ou executar uma ação.
- Não tratar inspiração visual como autorização para reproduzir outro produto.

