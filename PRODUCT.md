# Produto: Direcciones

## Resumo

O Direcciones é um aplicativo web progressivo para que membros de congregações cadastrem, visualizem e organizem endereços em cartões de território. O produto combina informações de endereço com recursos visuais, como fotos e localização, quando necessários para o fluxo e tratados de forma apropriada.

A experiência é em português do Brasil, prioriza dispositivos móveis e considera privacidade e proteção de dados desde a concepção. O aplicativo usa organizações para delimitar o acesso dos membros. Tokens de acesso são um mecanismo de entrada ou associação definido pelo produto; não substituem autenticação nem autorização.

## Plataforma e experiência

- **Plataforma:** aplicação web responsiva e PWA.
- **Experiência prioritária:** dispositivos móveis.
- **Idioma inicial:** português do Brasil (`pt-BR`).
- **Idiomas futuros:** expansão internacional pode ser considerada posteriormente; não faz parte do escopo inicial sem decisão explícita.
- **Modo offline:** seletivo. Disponibilizar offline somente os fluxos e conteúdos para os quais houver requisito definido e avaliação de privacidade.
- **Acessibilidade:** requisito funcional desde o início do desenvolvimento.

## Pessoas usuárias

### Membro da congregação

Usa o aplicativo para:

- autenticar-se;
- entrar na organização correspondente;
- cadastrar e organizar endereços;
- visualizar e administrar cartões de território dentro das permissões concedidas.

### Administrador da organização

Usa o aplicativo para administrar a organização dentro das permissões definidas pelo produto e emitir ou gerenciar tokens de acesso, conforme a política de segurança estabelecida.

Ter o papel de administrador deve depender de uma autorização explícita e validada no servidor. O fato de uma pessoa conhecer ou inserir um token não deve, por si só, conceder privilégios administrativos.

## Problema

Membros precisam de uma forma simples e organizada de registrar e encontrar endereços associados a territórios da congregação. Um fluxo genérico de cadastro de endereços não atende necessariamente à organização por congregação, à colaboração entre membros nem às necessidades específicas dos cartões de território.

O produto busca atender esse contexto sem coletar ou expor dados além do necessário para os objetivos documentados.

## Finalidade do produto

Permitir que membros autorizados cadastrem, visualizem e organizem endereços e cartões de território com uma experiência clara, responsiva e acessível, mantendo limites de acesso por organização e práticas de proteção de dados alinhadas às obrigações aplicáveis da LGPD.

## Posicionamento

O Direcciones é uma ferramenta de organização de endereços voltada ao contexto congregacional. Seu escopo inclui organizações, controle de acesso por associação e cartões de território.

A localização e as fotos podem auxiliar na identificação de um endereço, mas devem ser coletadas e exibidas apenas quando necessárias para uma finalidade definida. A solução não deve presumir que todo endereço precisa de coordenadas ou fotografia.

## Capacidades do produto

### Escopo atual

- Autenticação por meio de Better Auth.
- Login com Google, conforme a configuração existente e os requisitos de segurança do projeto.
- Entrada em uma organização por meio do fluxo de token de acesso definido pelo produto.
- Criação de uma organização, conforme as regras de elegibilidade e autorização estabelecidas.
- Cadastro, visualização e organização de endereços e cartões de território.
- Administração de registros de acordo com as permissões da pessoa usuária.
- Saída da conta.
- Solicitação de exclusão de conta por um fluxo documentado.
- Uso como PWA, com cache e funcionamento offline seletivos.
- Interface inicial em português do Brasil.

### Token de acesso da organização

- O token informado pelo produto possui nove caracteres alfanuméricos.
- O token deve ser tratado como credencial de associação ou acesso, conforme a finalidade definida; não é uma senha da conta e não substitui autenticação.
- Conhecer um token não deve conceder automaticamente permissões administrativas.
- O servidor deve validar o token e aplicar as regras de autorização correspondentes à ação solicitada.
- Regras sobre geração, validade, revogação, reutilização, limites de tentativas e escopo do token precisam ser documentadas antes de serem implementadas.
- Não registre tokens em logs, URLs, telemetria ou mensagens de erro.
- Não invente o comportamento de tokens expirados, reutilizados ou revogados: siga a política definida pelo produto.

### Exclusão de conta

- O produto deve oferecer um fluxo claro para solicitar a exclusão da conta.
- Antes de implementar exclusão ou retenção, documente quais dados são afetados, quais dependências existem e quais obrigações de retenção podem ser aplicáveis.
- Não prometa exclusão imediata ou completa se o sistema não puder garanti-la.
- A confirmação deve explicar o impacto da ação de forma compreensível, sem dificultar indevidamente uma solicitação legítima.

## Autenticação, autorização e organização

- Better Auth é usado para identidade e autenticação, conforme a configuração do projeto.
- Autenticação e autorização são decisões distintas.
- Toda operação protegida deve verificar a sessão e a permissão necessária no servidor.
- As verificações de autorização devem considerar a organização e o recurso acessado.
- Uma sessão válida não autoriza, por si só, acesso a qualquer organização, endereço ou cartão de território.
- A autorização deve ser independente do conteúdo controlado pelo cliente.
- As permissões devem seguir o princípio do menor privilégio.
- Regras de associação, criação de organização, administração e acesso a registros devem ser explícitas e testáveis.
- Tentativas de acessar dados de outra organização devem ser negadas e cobertas por testes.

## Privacidade e LGPD

A privacidade é um requisito de produto. A existência de funcionalidades técnicas não comprova, por si só, conformidade legal.

### Princípios de tratamento

- Definir a finalidade e a necessidade de cada dado coletado.
- Coletar somente os dados necessários para a finalidade definida.
- Documentar o fluxo do dado, os componentes que o processam, o armazenamento, o acesso e o compartilhamento.
- Estabelecer retenção e descarte; não manter dados indefinidamente por conveniência.
- Não incluir dados pessoais, tokens ou conteúdo sensível em logs, URLs, analytics, exemplos ou fixtures.
- Não compartilhar dados com terceiros sem finalidade, necessidade e avaliação documentadas.
- Não implementar rastreamento, publicidade comportamental ou analytics não essenciais sem requisito explícito e avaliação apropriada.
- Quando o consentimento for aplicável, oferecer uma escolha clara, específica, informada e revogável.
- Apoiar o atendimento de solicitações de titulares conforme aplicabilidade e orientação dos responsáveis pelo produto.
- Documentar o processo para análise de incidentes e revisão de fornecedores quando aplicável.

### Endereços, fotos e localização

- Tratar endereço, fotografia e localização como informações potencialmente capazes de identificar pessoas ou rotinas.
- Não classificar automaticamente esses dados como dados pessoais sensíveis na acepção legal; avaliar o contexto concreto do tratamento.
- Coletar localização somente quando necessária para uma finalidade definida e explicar essa finalidade antes do acesso.
- Oferecer uma alternativa adequada quando o fluxo puder funcionar sem permissão de localização.
- Solicitar fotos somente quando necessárias e permitir que o produto funcione sem foto quando viável.
- Limitar o acesso a esses dados às pessoas autorizadas da organização e às finalidades do produto.
- Evitar expor coordenadas exatas em listas, notificações, URLs ou outras superfícies quando isso não for necessário.
- Revisar cuidadosamente o cache, o armazenamento local e o comportamento em dispositivos compartilhados.

### Processos documentados

Antes de declarar que o produto está em conformidade com a LGPD, os responsáveis devem documentar e revisar os processos aplicáveis, incluindo:

- inventário e finalidade dos dados tratados;
- base legal avaliada pelos responsáveis apropriados;
- retenção, descarte e controle de acesso;
- atendimento dos direitos das pessoas titulares;
- compartilhamento e avaliação de terceiros;
- gestão e comunicação de incidentes, quando aplicável;
- revisão de mudanças que introduzam novos tratamentos de dados.

## Requisitos funcionais de experiência

- A interface deve ser responsiva, com prioridade para telas menores que 500 px.
- A experiência móvel deve ser familiar e orientada a toques, sem imitar literalmente aplicativos de terceiros.
- O conteúdo deve ser apresentado em português do Brasil, com textos claros e sem jargão técnico desnecessário.
- Formulários devem explicar campos obrigatórios, erros e resultados das ações.
- Estados de carregamento, vazio, erro, sem conexão e sucesso devem ser compreensíveis.
- Ações importantes não podem depender exclusivamente de gestos.
- O app deve comunicar quando uma ação exige conexão e se uma operação foi concluída.
- A acessibilidade deve ser considerada em navegação, formulários, diálogos, mensagens e estados de foco.
- Preferências do sistema, como redução de movimento, devem ser respeitadas quando aplicável.

## Requisitos não funcionais

### Desempenho

- Definir e acompanhar um orçamento de desempenho compatível com a experiência móvel.
- Evitar enviar JavaScript ao cliente quando a interação não exigir isso.
- Priorizar imagens adequadas ao contexto, tamanho e conexão.
- Não introduzir dependências pesadas sem justificar o benefício.
- Medir desempenho com as ferramentas já adotadas no projeto; não declarar metas numéricas sem que tenham sido acordadas.

### PWA e conectividade

- Preservar instalação e comportamento consistente do PWA.
- Aplicar cache seletivo, com atenção especial a conteúdo autenticado e dados pessoais.
- Habilitar uso offline apenas para funcionalidades com requisito documentado.
- Testar rede lenta, falta de conexão e recuperação.
- Não usar armazenamento offline como substituto automático de uma política de persistência, segurança ou retenção.

### Acessibilidade

- Usar HTML semântico e controles nativos sempre que possível.
- Garantir navegação por teclado, foco visível e leitura compreensível por tecnologia assistiva.
- Não usar apenas cor, ícone, som, posição ou movimento para comunicar estados.
- Verificar contraste, ampliação do texto, orientação e uso em telas pequenas.
- Buscar práticas compatíveis com WCAG, com nível AA quando aplicável.

## Arquitetura e desenvolvimento

A arquitetura técnica está detalhada no `AGENTS.md`. Este produto segue os seguintes princípios:

- monólito modular;
- organização primária por funcionalidades e contextos de domínio;
- DDD pragmático;
- arquitetura limpa nas regras de negócio importantes;
- SRP em módulos, classes e funções;
- TDD orientado a comportamentos críticos;
- Server Components como padrão no Next.js, com componentes de cliente pequenos e justificados;
- validação de entradas com Zod;
- PostgreSQL com restrições e transações para preservar invariantes;
- Bun como gerenciador de pacotes e ambiente de execução.

Stack atualmente informada para o projeto:

- Next.js 16;
- React 19;
- Tailwind CSS 4;
- Better Auth;
- Drizzle;
- Neon;
- Bun;
- PostgreSQL.

Antes de usar ou alterar APIs da stack, verifique as versões instaladas, os arquivos do projeto e a documentação correspondente. Não presuma que a lista de tecnologias, isoladamente, descreve toda a implementação atual.

## Escopo futuro

A expansão futura pode incluir recursos para organização de reuniões, como designações de partes e mecânicas de limpeza, com programação.

Essas funcionalidades não fazem parte do escopo atual até serem aprovadas e especificadas. Não introduza modelos, telas, permissões ou tratamentos de dados para esse escopo futuro sem uma solicitação explícita.

## Fora de escopo sem decisão explícita

- Publicar endereços ou cartões de território fora da organização.
- Tornar fotos ou coordenadas publicamente acessíveis.
- Criar permissões administrativas apenas com base no conhecimento de um token.
- Adicionar rastreamento, analytics ou publicidade comportamental.
- Implementar funcionamento offline de dados pessoais sem requisito documentado.
- Expandir para funcionalidades de reuniões antes de sua definição e aprovação.

## Princípios do produto

1. **Privacidade e segurança primeiro:** cada tratamento de dados precisa de finalidade e necessidade documentadas.
2. **Acesso por organização:** pessoas só acessam os recursos para os quais têm autorização.
3. **Autenticação não é autorização:** sessão válida não significa acesso irrestrito.
4. **Experiência móvel clara:** tarefas frequentes devem ser realizáveis com poucos passos, sem sacrificar acessibilidade.
5. **Endereço como registro de território:** localização e foto podem complementar o endereço, mas não são obrigatórias por padrão.
6. **Português claro:** os textos devem ser diretos e compreensíveis para os membros.
7. **Offline seletivo:** disponibilize offline somente o que for necessário e seguro.
8. **Evolução incremental:** mantenha o escopo atual separado de expansões futuras.

## Critérios de sucesso

Uma mudança relacionada ao produto é bem-sucedida quando:

- atende ao comportamento solicitado sem ampliar desnecessariamente o escopo;
- funciona nos tamanhos de tela previstos, especialmente abaixo de 500 px;
- respeita autenticação, autorização e isolamento entre organizações;
- valida entradas e preserva as invariantes do banco de dados;
- não introduz tratamento de dados sem finalidade documentada;
- apresenta estados de interface compreensíveis e acessíveis;
- possui testes proporcionais ao risco e ao comportamento alterado;
- passa pelas verificações definidas no repositório, incluindo `bun run verify`.

## Evidências e contexto existente

O repositório contém código em `src/`, incluindo fluxos de login, boas-vindas com token, páginas de organização e componentes de interface. Antes de alterar esses fluxos:

- inspecione a implementação existente;
- identifique a versão e as convenções em uso;
- verifique como sessão, associação e autorização são aplicadas no servidor;
- evite presumir que componentes, fluxos ou regras existentes correspondem integralmente a este documento;
- ajuste este documento quando uma decisão de produto aprovada alterar os requisitos.
```****
