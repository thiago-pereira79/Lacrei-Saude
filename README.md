# Lacrei Saúde — cuidado que acolhe

Desenvolvimento Front-end independente para o Desafio Técnico Front-end da Lacrei Saúde: uma demonstração de portfólio para explorar profissionais fictícios com clareza, autonomia e respeito à diversidade.

[<kbd>MIT · 2026</kbd>](LICENSE) <kbd>Status · demonstração</kbd> <kbd>Next.js 16</kbd> <kbd>React 19</kbd> <kbd>TypeScript</kbd> <kbd>Styled-Components</kbd> <kbd>Interface responsiva</kbd> <kbd>Recursos de acessibilidade</kbd> <kbd>Desafio Técnico Front-end · Lacrei Saúde</kbd>

> **Aviso:** este é um projeto independente, desenvolvido por Thiago Pereira para o Desafio Técnico Front-end da Lacrei Saúde. Tem finalidade demonstrativa e de portfólio; não é um produto oficial, não representa uma parceria institucional e não é uma plataforma de atendimento em saúde em produção. Os perfis são fictícios e os conteúdos institucionais são conceituais, sem representar políticas oficiais da Lacrei Saúde.

## Navegação

- [Sobre o projeto](#sobre-o-projeto)
- [Acesso à aplicação](#acesso-à-aplicação)
- [Capturas da interface](#capturas-da-interface)
- [Recursos principais](#recursos-principais)
- [Estrutura e funcionamento](#estrutura-e-funcionamento)
- [Identidade visual e experiência](#identidade-visual-e-experiência)
- [Tecnologias](#tecnologias)
- [Estrutura de diretórios](#estrutura-de-diretórios)
- [Como executar localmente](#como-executar-localmente)
- [Build e deploy](#build-e-deploy)
- [Testes e validações](#testes-e-validações)
- [Rollback](#rollback)
- [Uso de IA e refatoração](#uso-de-ia-e-refatoração)
- [Limitações do escopo demonstrativo](#limitações-do-escopo-demonstrativo)
- [Licença](#licença)
- [Autoria](#autoria)

## Sobre o projeto

Desenvolvi esta aplicação como solução demonstrativa para o Desafio Técnico Front-end da Lacrei Saúde. A proposta é apresentar uma jornada simples entre conhecer a iniciativa, entender como a busca funciona e explorar perfis fictícios de profissionais.

A interface organiza a descoberta por pesquisa e filtros, mantendo as informações importantes visíveis e identificando os limites da demonstração. O conteúdo e os dados foram criados para o projeto; não representam profissionais cadastrados, serviços oferecidos ou políticas da Lacrei Saúde.

## Acesso à aplicação

**Demonstração pública:** _URL do deploy pendente de publicação e confirmação._

Não há uma URL pública identificada neste repositório. Quando o deploy estiver disponível, insira aqui o endereço confirmado. Enquanto isso, execute a aplicação localmente seguindo [Como executar localmente](#como-executar-localmente).

## Capturas da interface

O diretório [`screenshots/`](screenshots/) reúne capturas PNG reais da aplicação em desktop e mobile, além de imagens preparadas para apresentação no LinkedIn. As capturas completas incluem a [Home desktop](screenshots/desktop/home-fullpage.png), a [busca desktop](screenshots/desktop/profissionais-fullpage.png), o [perfil de Gabriel Costa desktop](screenshots/desktop/perfil-gabriel-costa-fullpage.png) e versões mobile. As páginas institucionais `/compromisso/diversidade`, `/compromisso/acolhimento` e `/compromisso/acessibilidade` ainda não existem no App Router; os arquivos `*-indisponivel.png` registram a resposta 404 atual, não páginas institucionais implementadas.

## Recursos principais

- **Página inicial:** hero com chamada para a busca, seções conceituais de missão e funcionamento, conteúdo sobre acolhimento e FAQ com dez perguntas. A navegação usa âncoras para as seções da Home.
- **Busca de profissionais:** pesquisa textual e filtros combináveis de especialidade, modalidade e localidade, com contagem atualizada dos resultados e ação para limpar os critérios.
- **Estados de interface:** carregamento, resultados, lista vazia e erro demonstrativo. A opção de erro é apresentada como parte da demonstração.
- **Perfis demonstrativos:** dezoito registros fictícios armazenados em JSON, com páginas estáticas de detalhes em `/profissionais/[id]`.
- **Navegação responsiva:** header com menu móvel, links da Home e CTA para a busca; header e footer são reutilizados nas páginas.
- **Acessibilidade implementada:** HTML semântico, link para pular ao conteúdo principal, controles nativos, labels, foco visível, nomes acessíveis no menu e respeito a `prefers-reduced-motion`.

Os registros atuais não incluem imagens de retrato. O componente de retrato mostra as iniciais de cada nome; ele também aceita uma imagem local quando um campo `image` for adicionado aos dados.

## Estrutura e funcionamento

As páginas e os dados estáticos permanecem em Server Components quando não precisam de interação no navegador. O menu móvel, o FAQ e a busca usam Client Components para estado e eventos. As páginas dos perfis são geradas a partir dos IDs dos registros durante o build.

A busca lê [`src/data/professionals.json`](src/data/professionals.json) por meio de [`src/services/professionals.ts`](src/services/professionals.ts). O serviço aplica pesquisa e filtros em memória e retorna uma Promise com atraso artificial para demonstrar o estado de carregamento. Um parâmetro interno permite simular erro. Essa camada não faz requisições HTTP e não é uma API real.

| Parte | Implementação |
|---|---|
| Rotas e metadados | App Router em `src/app/`; a Home está em `/`, a busca em `/profissionais` e os detalhes em `/profissionais/[id]`. |
| Layout compartilhado | `Header`, `Footer`, marca, botões, ícones e títulos em `src/components/`. |
| Funcionalidades | Home/FAQ em `src/features/home/`; busca, filtros, cards e retratos em `src/features/professionals/`. |
| Dados e regras | JSON local, serviço assíncrono de demonstração e tipos compartilhados em `src/data/`, `src/services/` e `src/types/`. |
| Estilos | Tokens em [`src/styles/theme.ts`](src/styles/theme.ts), estilos globais e registro de Styled-Components no App Router. |
| Testes | Testes Vitest e React Testing Library ficam próximos aos componentes e às páginas cobertas. |

## Identidade visual e experiência

O layout usa fundos claros, verde como cor de destaque, contraste escuro para o texto e espaços generosos entre grupos de conteúdo. A Home apresenta a proposta antes dos detalhes; na busca, a pesquisa aparece antes dos filtros e resultados. Os cards e as páginas de perfil mantêm uma hierarquia semelhante para facilitar a leitura e a comparação.

Os valores de cor, tipografia, espaçamento, borda, sombra, transição e breakpoint ficam centralizados em [`src/styles/theme.ts`](src/styles/theme.ts). São decisões visuais desta demonstração e aproximações feitas a partir das referências disponíveis; não devem ser tratadas como tokens oficiais do Marsha Design System.

O projeto implementa recursos de acessibilidade, mas não declara conformidade WCAG nem uma nota Lighthouse. A seção [Testes e validações](#testes-e-validações) distingue verificações automatizadas de auditorias que não foram executadas nesta revisão.

## Tecnologias

| Tecnologia | Finalidade no projeto |
|---|---|
| Next.js 16.5 | App Router, páginas, metadados, geração estática dos perfis e build de produção. |
| React 19.3 | Componentes e interações de menu, FAQ, busca e filtros. |
| TypeScript 5.9 | Tipagem estrita para componentes, serviços e dados. |
| Styled-Components 6.7 | Estilos dos componentes e centralização dos tokens visuais. |
| Vitest 5.1 | Execução dos testes automatizados. |
| React Testing Library 16 | Testes de componentes pela perspectiva de interação e semântica. |
| jsdom 27 | Ambiente DOM usado pelos testes. |
| `next/image` | Componente de imagem opcional para retratos; os dados atuais usam iniciais, pois não têm imagens cadastradas. |

As versões principais estão definidas em [`package.json`](package.json) e travadas em `package-lock.json`. O Next.js instalado requer Node.js `>=20.9.0`. O projeto não declara variáveis de ambiente necessárias.

## Estrutura de diretórios

```text
public/
└── images/
    ├── diverse-community.png
    └── progress-pride-flag.webp
screenshots/
├── desktop/          # páginas completas em desktop e capturas 404
├── mobile/           # páginas completas em mobile
└── linkedin/         # telas individuais e composição de portfólio
src/
├── app/
│   ├── error.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── profissionais/
│       ├── page.tsx
│       └── [id]/page.tsx
├── components/
│   ├── layout/       # Brand, Header e Footer
│   └── ui/           # Button, Container, Icon e SectionHeading
├── data/
│   └── professionals.json
├── features/
│   ├── home/         # HomePage e FAQ
│   └── professionals/# busca, filtros, cards, formulário e retratos
├── services/
│   └── professionals.ts
├── styles/           # tema, estilos globais e StyledComponentsRegistry
├── test/
│   └── setup.ts
└── types/
    └── professional.ts
next.config.ts
vitest.config.mts
tsconfig.json
```

Os testes (`*.test.tsx`) estão junto aos componentes e páginas que cobrem. As referências principais são [`src/app/`](src/app/), [`src/features/`](src/features/), [`src/components/`](src/components/) e [`src/styles/`](src/styles/).

## Como executar localmente

Requisitos: Node.js 20.9 ou superior e npm.

Não há um endereço de repositório remoto configurado neste checkout. Depois de obter o endereço onde o repositório está hospedado, clone-o e entre na pasta criada:

```bash
# Substitua pelos valores fornecidos junto ao endereço do repositório.
git clone URL_DO_REPOSITORIO
cd PASTA_CRIADA_PELO_CLONE
npm ci
npm run dev
```

Abra `http://localhost:3000`. Não é necessário criar arquivo `.env` para executar a versão atual.

Para executar os testes durante o desenvolvimento, use `npm run test:watch`.

## Build e deploy

Gere o build e inicie localmente o servidor de produção:

```bash
npm run build
npm start
```

O script `start` serve o build já gerado; ele não substitui o comando `build`.

Não há deploy público, integração de deploy ou remoto Git configurado neste checkout. O briefing do desafio indicava preparação para Vercel, mas não foi possível confirmar uma implantação; portanto, este README não apresenta URL nem descreve um deploy como concluído. A aplicação não exige variáveis de ambiente. Antes de publicar, configure o repositório e o projeto na plataforma escolhida e valide o build nesse ambiente.

## Testes e validações

Os testes existentes usam Vitest, React Testing Library e jsdom. Na revisão desta documentação, em 17/12/2026, foram executados:

| Comando | Resultado observado |
|---|---|
| `npm test` | Aprovado: 6 arquivos de teste e 26 testes passaram. |
| `npx tsc --noEmit` | Aprovado: sem erros de TypeScript. |
| `npm run build` | Aprovado: build de produção concluído; o Next.js gerou 23 páginas estáticas, incluindo os 18 perfis demonstrativos. |

Não existe script de lint no `package.json`. Não há testes end-to-end, auditoria automatizada com axe ou verificação responsiva automatizada configurados. O Lighthouse não foi executado nesta revisão; por isso não há pontuação atual de acessibilidade ou performance declarada aqui. As verificações acima não substituem testes manuais com tecnologias assistivas nem validação em produção.

## Rollback

Não há implantação publicada neste checkout para reverter. Para desfazer uma alteração já registrada no Git sem reescrever o histórico, crie um commit de reversão e valide a versão resultante:

```bash
git log --oneline
git revert <hash-do-commit>
npm ci
npm test
npm run build
```

Depois da validação, publique a reversão pelo fluxo do repositório e da plataforma que vier a ser configurada. Não há remoto Git nem procedimento de rollback de deploy confirmado neste projeto.

## Uso de IA e refatoração

O assistente de IA Codex foi usado como apoio durante a implementação e as revisões deste projeto: análise de componentes, propostas de interface e textos, ajustes de código, testes e documentação. As sugestões foram comparadas com a estrutura e os comportamentos presentes no código; nesta revisão documental, também foram conferidos os scripts, rotas, dados e resultados de testes e build.

O README anterior registrava métricas de Lighthouse e uma contagem de testes que não correspondem às verificações executadas nesta revisão. Atualizei esses dados e removi pontuações que não foram revalidadas. Não foram gerados retratos para os perfis: os registros atuais não têm imagens e a interface usa iniciais como alternativa.

## Limitações do escopo demonstrativo

- Os doze profissionais e as informações dos perfis são fictícios e ilustrativos; não indicam credenciamento, disponibilidade ou vínculo real.
- A busca usa JSON local e simula estados assíncronos. Não há backend, banco de dados ou integração com API real.
- Não é possível agendar consultas, confirmar horários ou contatar profissionais por esta aplicação.
- Os conteúdos institucionais são conceituais e não representam políticas oficiais da Lacrei Saúde.
- Os tokens visuais são aproximações próprias do projeto, não tokens oficiais do Marsha Design System.
- Não há deploy público confirmado neste repositório. As rotas `/compromisso/diversidade`, `/compromisso/acolhimento` e `/compromisso/acessibilidade` não estão implementadas e retornam 404.
- As capturas em `screenshots/` refletem o estado visual registrado; três capturas institucionais mostram a resposta 404 atual.
- Não foi realizada nesta revisão uma auditoria WCAG completa, uma medição Lighthouse ou uma validação com leitor de tela.

## Licença

Este projeto está licenciado sob a licença MIT. Consulte o texto integral em [`LICENSE`](LICENSE). Os direitos autorais são de Thiago Pereira, 2026.

## Autoria

Desenvolvido por **Thiago Pereira** como projeto demonstrativo de portfólio para o Desafio Técnico Front-end da Lacrei Saúde.
