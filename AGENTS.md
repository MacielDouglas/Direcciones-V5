# AGENTS.md

## Objetivo e prioridades

Este arquivo define as diretrizes para agentes e pessoas que trabalham neste repositório. Antes de alterar código, examine a estrutura do projeto, as convenções existentes, os scripts disponíveis e a documentação da versão instalada das ferramentas.

Em caso de conflito, priorize:

1. Segurança, privacidade e proteção de dados, com a LGPD como prioridade.
2. Acessibilidade e funcionamento correto.
3. Requisitos explícitos do produto.
4. Convenções existentes no repositório.
5. Simplicidade, legibilidade e facilidade de manutenção.

Não invente funcionalidades, dependências, políticas legais ou convenções. Prefira mudanças pequenas e reversíveis. Quando houver uma decisão relevante sem orientação suficiente, não assuma requisitos de produto ou de tratamento de dados: registre a pendência.

## Idioma

- Escreva documentação, comentários, mensagens de interface e explicações em português.
- Preserve nomes técnicos, identificadores, APIs e marcadores exigidos pelas ferramentas.
- Use linguagem clara, objetiva e inclusiva.
- Não use dados pessoais reais em exemplos, testes, fixtures ou documentação.

## Stack e uso do Next.js

Este projeto usa Next.js e Bun.

- Antes de escrever ou alterar código que dependa do Next.js, consulte a documentação da versão instalada em `node_modules/next/dist/docs/`, resolvendo o caminho a partir deste arquivo. Em monorepositórios, localize a instalação do pacote `next` usada pelo aplicativo.
- Não presuma que APIs, convenções ou estruturas de versões anteriores se aplicam à versão instalada.
- Siga os avisos de descontinuação e as orientações da documentação correspondente à versão instalada.
- Preserve os blocos delimitados por marcadores `BEGIN` e `END` gerenciados pelo Next.js. Não altere nem remova seus marcadores.
- Trate os avisos de atualização emitidos durante `next dev` ou `next build` conforme as orientações do fluxo de atualização do projeto. Respeite uma decisão explícita do usuário de não atualizar.

## Arquitetura

Adote um **monólito modular**, organizado principalmente por funcionalidades e áreas do domínio. Aplique DDD pragmático, arquitetura limpa onde as regras forem importantes, SRP e TDD orientado a comportamentos críticos.

- Agrupe código por funcionalidade ou contexto de domínio, em vez de concentrar a aplicação em pastas genéricas por tipo técnico.
- Preserve fronteiras entre módulos. Evite dependências circulares e acesso direto aos detalhes internos de outro módulo.
- Use a linguagem do domínio para nomear módulos, funções e tipos.
- Aplique arquitetura limpa onde isso proteger regras de negócio relevantes; não crie camadas, interfaces ou abstrações sem benefício concreto.
- Mantenha regras de negócio independentes de componentes visuais, mecanismos de autenticação e detalhes de persistência quando essas dependências não fizerem parte da regra.
- Aplique SRP a módulos, classes e funções: cada unidade deve ter uma responsabilidade coesa e identificável.
- Prefira contratos explícitos e dependências injetáveis nas fronteiras onde isso facilite testes ou isolamento.
- Evite abstrações genéricas, padrões cerimoniais e fragmentação que tornem o fluxo difícil de entender.
- Siga a arquitetura existente quando ela for consistente com os requisitos. Não faça uma reestruturação ampla sem necessidade para a tarefa.

## TDD e testes

Use TDD de forma proporcional ao risco e à importância do comportamento.

1. Escreva ou ajuste um teste que descreva o comportamento esperado.
2. Execute-o e confirme que falha pelo motivo esperado.
3. Implemente a menor alteração necessária para fazê-lo passar.
4. Refatore mantendo os testes passando.
5. Execute as verificações relevantes antes de concluir.

Priorize cobertura para:

- regras críticas do domínio;
- autorização e acesso a recursos;
- validação de entradas;
- transações e consistência de dados;
- fluxos que tratem dados pessoais;
- falhas de rede, estados offline e recuperação;
- comportamentos essenciais da interface em dispositivos móveis.

Não altere ou remova testes apenas para acomodar uma implementação incorreta. Atualize testes quando o requisito tiver mudado de forma intencional.

## Experiência móvel e PWA

O produto é um PWA com abordagem *mobile first*.

- Projete primeiro para telas pequenas e amplie a experiência para telas maiores.
- Em larguras inferiores a 500 px, garanta uma interface responsiva com comportamento e acabamento de aplicativo móvel.
- Busque padrões de clareza e simplicidade encontrados em aplicativos móveis, sem copiar marcas, telas, textos ou elementos distintivos de outros produtos.
- Para pesquisa visual, consulte https://www.awwwards.com/inspiration_search/mobile%20pwa%20app/. Use as referências como inspiração; não reproduza projetos literalmente.
- Prefira componentes interativos pequenos, coesos e focados. Não transforme páginas ou módulos inteiros em componentes de cliente sem necessidade.
- Mantenha os dados e as regras no servidor sempre que apropriado. Limite a lógica executada no cliente à interação que realmente precisa dela.
- Planeje explicitamente o que deve funcionar offline. Não implemente suporte offline por padrão para fluxos que dependam de dados atualizados, autenticação ou operações no servidor.
- Configure o cache de forma seletiva. Não armazene indiscriminadamente respostas de API, páginas autenticadas ou dados pessoais.
- Em estados offline, apresente com clareza o que está disponível, o que precisa de conexão e se uma operação foi concluída.
- Preserve instalação, manifesto, ícones e atualizações do PWA de acordo com o comportamento real do aplicativo.
- Defina ou siga o orçamento de desempenho existente para carregamento, código enviado ao cliente, imagens e interações. Não invente metas numéricas se o projeto não as definiu.
- Verifique a interface em dispositivos móveis reais quando disponíveis. Se isso não for possível, informe essa limitação e use as verificações alternativas existentes no projeto.
- Teste estados de carregamento, vazio, erro, rede lenta, falta de conexão e recuperação.

## Componentes de servidor e cliente

- Use Server Components como padrão, conforme a versão instalada do Next.js.
- Use componentes de cliente apenas quando houver necessidade concreta de interação no navegador, como estado local, eventos, APIs exclusivas do navegador ou recursos que dependam de hidratação.
- Mantenha pequenos e próximos da interação os componentes que precisem ser executados no cliente.
- Evite propagar a fronteira de cliente para uma página ou árvore inteira por conveniência.
- Não exponha segredos, regras de autorização ou lógica sensível em código enviado ao cliente.
- Consulte a documentação local do Next.js antes de usar recursos de servidor, cliente, cache, navegação ou mutação de dados.

## Acessibilidade

A acessibilidade é um requisito funcional.

- Use HTML semântico e elementos nativos sempre que possível.
- Garanta operação por teclado, foco visível, ordem de foco lógica e ausência de armadilhas de teclado.
- Forneça nomes acessíveis para controles, rótulos para campos e mensagens de erro associadas aos campos correspondentes.
- Não dependa somente de cor, posição, som, movimento ou forma para transmitir informação.
- Verifique contraste, ampliação do texto, orientação e uso em telas pequenas.
- Respeite `prefers-reduced-motion` e outras preferências relevantes do sistema.
- Não remova indicadores de foco sem oferecer uma alternativa visível.
- Siga práticas compatíveis com WCAG e busque o nível AA quando aplicável.
- Ao criar ou alterar uma interação, verifique seu uso por teclado e com tecnologias assistivas quando pertinente.

## Segurança e privacidade

A proteção de dados deve ser considerada desde a concepção e durante todo o ciclo de desenvolvimento. As medidas técnicas não substituem revisão jurídica nem, por si só, comprovam conformidade com a LGPD.

### Proteção de dados e LGPD

- Colete e processe somente os dados necessários para uma finalidade documentada.
- Antes de adicionar um novo tratamento de dados pessoais, identifique sua finalidade, necessidade, fluxo, armazenamento, retenção, acesso e eventuais terceiros envolvidos.
- Não invente nem presuma a base legal de um tratamento. Registre decisões pendentes para avaliação pelos responsáveis apropriados.
- Não implemente rastreamento, publicidade comportamental, analytics ou cookies não essenciais sem requisitos explícitos e avaliação apropriada.
- Quando o consentimento for aplicável, ele deve representar uma escolha clara, específica, informada e revogável; não use opções pré-selecionadas nem padrões manipulativos.
- Não coloque dados pessoais, credenciais, tokens ou conteúdo sensível em logs, URLs, mensagens de erro, dados de teste ou fixtures.
- Documente processos relacionados à LGPD, incluindo fluxos de tratamento, retenção e descarte, atendimento de solicitações de titulares, gestão de incidentes e avaliação de terceiros, conforme aplicável ao projeto.
- Projete os fluxos para apoiar o exercício dos direitos das pessoas titulares, conforme aplicabilidade e orientação dos responsáveis pelo projeto.
- Não retenha dados indefinidamente por conveniência.
- Revise cache e armazenamento local para evitar exposição de dados pessoais, especialmente em dispositivos compartilhados.
- Ao alterar um fluxo que trate dados pessoais, atualize testes e documentação pertinente e registre riscos ou decisões pendentes.

### Better Auth e autorização

- Use Better Auth para os fluxos de identidade e autenticação definidos pelo projeto.
- Consulte a documentação compatível com a versão instalada do Better Auth antes de implementar ou alterar configuração, sessões, adaptadores, callbacks, provedores ou plugins.
- Nunca trate autenticação como autorização. A existência de uma sessão válida, por si só, não concede acesso a uma ação ou recurso.
- Implemente e verifique autorização de forma independente, no servidor e junto ao recurso ou operação protegida.
- Aplique o princípio do menor privilégio. Verifique permissões, propriedade do recurso e escopo organizacional quando forem relevantes para a regra.
- Não aceite do cliente valores que determinem privilégios, papéis, status administrativos ou propriedade sem validação e controle no servidor.
- Inclua testes para acessos permitidos e negados, inclusive tentativas de acesso a recursos de outra pessoa ou organização.

### Validação de entradas

- Use Zod para validar e interpretar entradas externas em fronteiras como formulários, requisições, ações de servidor, parâmetros e integrações.
- Considere não confiável toda entrada recebida do navegador, de serviços externos ou de armazenamento mutável.
- Reutilize esquemas quando fizer sentido, sem misturar validação de entrada com autorização ou regras de domínio.
- Trate erros de validação de forma compreensível para a interface e sem revelar detalhes internos, segredos ou dados sensíveis.
- Não considere os tipos estáticos do TypeScript uma validação de dados em tempo de execução.
- Valide também as invariantes relevantes no domínio e no banco de dados; a validação no cliente não é suficiente.

### PostgreSQL e consistência

- Use PostgreSQL como fonte de verdade para restrições e consistência dos dados persistidos.
- Expresse no esquema as invariantes que o banco pode garantir, incluindo restrições de unicidade, nulidade, referências e verificações pertinentes.
- Use transações para operações compostas que precisem ser atômicas ou preservar invariantes.
- Mantenha transações tão curtas quanto possível e evite efeitos externos dentro delas.
- Trate conflitos, falhas e concorrência explicitamente. Não dependa apenas de verificações feitas antes da gravação.
- Preserve integridade referencial e aplique exclusão e retenção de acordo com os requisitos documentados.
- Use consultas parametrizadas ou a camada de acesso a dados existente; nunca concatene entradas não confiáveis em SQL.
- Escreva testes para falhas relevantes e para a consistência de operações que envolvam várias gravações.

## Bun e comandos

Use Bun como gerenciador de pacotes e ambiente de execução.

- Use `bun install` para instalar dependências e preserve o arquivo de bloqueio já adotado pelo repositório.
- Use `bun run <script>` para executar scripts definidos em `package.json`.
- Use `bun test` se o projeto utilizar o executor de testes integrado do Bun.
- Use `bunx` para ferramentas temporárias quando apropriado e compatível com as dependências instaladas.
- Não introduza npm, Yarn, pnpm ou outro gerenciador de pacotes sem decisão explícita do projeto.
- Antes de adicionar uma dependência, verifique se as ferramentas já disponíveis resolvem o problema.
- Consulte os scripts existentes antes de executar comandos; não invente scripts de projeto.
- Para a verificação final, execute `bun run verify`. Se o comando falhar ou não estiver definido, informe o resultado sem mascarar a falha.

## Commits e conclusão

- **Não faça commit nem push automaticamente.** Só execute `git commit` ou `git push` quando o usuário solicitar explicitamente.
- Antes de concluir, verifique as alterações e execute `bun run verify`.
- Informe brevemente o que foi alterado e quais verificações foram executadas.
- Se uma verificação não puder ser executada, informe o motivo.
- Registre riscos ou decisões pendentes relevantes para privacidade, acessibilidade, segurança ou arquitetura.
- Não afirme que testes ou verificações passaram sem tê-los executado.

## Lembretes gerenciados de atualização do Next.js

As orientações de atualização emitidas pelo Next.js durante `next dev` ou `next build` fazem parte do fluxo `experimental.agentUpgrade`. Siga essas orientações respeitando uma decisão explícita do usuário de não atualizar.

## Registro de problemas do Next.js

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
