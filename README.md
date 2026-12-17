
# Lacrei Saúde — cuidado que acolhe

**Uma experiência digital que coloca o acolhimento, a diversidade e o acesso ao cuidado em primeiro plano.**

[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-FFD65A?labelColor=50372E)](LICENSE)
![Publicado](https://img.shields.io/badge/Status-Publicado-A6CE72?labelColor=50372E)
![Next.js](https://img.shields.io/badge/Next.js-16-FF7657?logo=next.js&logoColor=50372E&labelColor=FFF9ED)
![React](https://img.shields.io/badge/React-19-A6CE72?logo=react&logoColor=50372E&labelColor=FFF9ED)
![TypeScript](https://img.shields.io/badge/TypeScript-FFD65A?logo=typescript&logoColor=50372E&labelColor=FFF9ED)
![Styled Components](https://img.shields.io/badge/Styled--Components-DB7093?logo=styledcomponents&logoColor=FFF9ED&labelColor=50372E)
![Interface responsiva](https://img.shields.io/badge/Interface-Responsiva-FF7657?labelColor=50372E)
![Acessibilidade](https://img.shields.io/badge/Recursos-Acessibilidade-A6CE72?labelColor=50372E)
![Vercel](https://img.shields.io/badge/Publicado_na-Vercel-FFD65A?logo=vercel&logoColor=50372E&labelColor=FFF9ED)

> **Aviso:** este é um projeto independente, desenvolvido por Thiago Pereira para o Desafio Técnico Front-end da Lacrei Saúde. Tem finalidade demonstrativa e de portfólio; não é um produto oficial, não representa uma parceria institucional e não é uma plataforma de atendimento em saúde em produção. Os perfis são fictícios e os conteúdos institucionais são conceituais, sem representar políticas oficiais da Lacrei Saúde.

[Aplicação em produção](https://lacrei-saude-beryl.vercel.app/)

[Sobre o projeto](#sobre-o-projeto) · [Capturas da interface](#capturas-da-interface) · [Recursos principais](#recursos-principais) · [Tecnologias](#tecnologias) · [Execução local](#como-executar-localmente) · [Testes e validações](#testes-e-validações)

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

**Demonstração em produção:**

[https://lacrei-saude-beryl.vercel.app/](https://lacrei-saude-beryl.vercel.app/)

A aplicação está hospedada na Vercel. O código-fonte e o histórico de desenvolvimento estão disponíveis no [GitHub](https://github.com/thiago-pereira79/Lacrei-Saude).

## Capturas da interface

O diretório [`screenshots/`](screenshots/) reúne capturas PNG da aplicação em desktop e mobile, além de imagens preparadas para apresentação no LinkedIn.

As capturas completas incluem a [Home desktop](screenshots/desktop/home-fullpage.png), a [busca desktop](screenshots/desktop/profissionais-fullpage.png), o [perfil de Gabriel Costa desktop](screenshots/desktop/perfil-gabriel-costa-fullpage.png) e versões mobile.

As páginas institucionais `/compromisso/diversidade`, `/compromisso/acolhimento` e `/compromisso/acessibilidade` ainda não existem no App Router. Os arquivos `*-indisponivel.png` registram a resposta 404 atual, não páginas institucionais implementadas.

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
| Next.js 16 | App Router, páginas, metadados, geração estática dos perfis e build de produção. |
| React 19 | Componentes e interações de menu, FAQ, busca e filtros. |
| TypeScript | Tipagem para componentes, serviços e dados. |
| Styled-Components | Estilos dos componentes e centralização dos tokens visuais. |
| Vitest | Execução dos testes automatizados. |
| React Testing Library | Testes de componentes pela perspectiva de interação e semântica. |
| jsdom | Ambiente DOM usado pelos testes. |
| `next/image` | Componente de imagem opcional para retratos; os dados atuais usam iniciais, pois não têm imagens cadastradas. |

As versões exatas estão definidas em [`package.json`](package.json) e travadas em `package-lock.json`. O Next.js instalado requer Node.js `>=20.9.0`. O projeto não declara variáveis de ambiente necessárias.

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
│   └── professionals/ # busca, filtros, cards, formulário e retratos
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

Clone o repositório e entre na pasta do projeto:

```bash
git clone https://github.com/thiago-pereira79/Lacrei-Saude.git
cd Lacrei-Saude
npm ci
npm run dev
```

Abra `http://localhost:3000`.

Não é necessário criar arquivo `.env` para executar a versão atual.

Para executar os testes durante o desenvolvimento, use:

```bash
npm run test:watch
```

## Build e deploy

Gere o build e inicie localmente o servidor de produção:

```bash
npm run build
npm start
```

O script `start` serve o build já gerado; ele não substitui o comando `build`.

### Publicação na Vercel

A aplicação está publicada na Vercel:

[https://lacrei-saude-beryl.vercel.app/](https://lacrei-saude-beryl.vercel.app/)

O projeto está conectado ao repositório GitHub. Novas alterações enviadas à branch `main` podem iniciar uma nova implantação automática pela integração entre GitHub e Vercel.

A publicação pode ser acompanhada pelo painel do projeto na Vercel. O build de produção deve ser validado após cada atualização.

## Testes e validações

Os testes existentes usam Vitest, React Testing Library e jsdom. Na revisão desta documentação, em 17/12/2026, foram registrados os seguintes resultados:

| Comando | Resultado observado |
|---|---|
| `npm test` | Aprovado: 6 arquivos de teste e 26 testes passaram. |
| `npx tsc --noEmit` | Aprovado: sem erros de TypeScript. |
| `npm run build` | Aprovado: build de produção concluído; o Next.js gerou 23 páginas estáticas, incluindo os 18 perfis demonstrativos. |

Não existe script de lint no `package.json`. Não há testes end-to-end, auditoria automatizada com axe ou verificação responsiva automatizada configurados. O Lighthouse não foi executado nesta revisão; por isso não há pontuação atual de acessibilidade ou performance declarada aqui.

As verificações acima não substituem testes manuais com tecnologias assistivas nem validação em produção.

## Rollback

A publicação é gerenciada pela integração entre GitHub e Vercel.

Para desfazer uma alteração já registrada no Git sem reescrever o histórico, crie um commit de reversão e valide a versão resultante:

```bash
git log --oneline
git revert <hash-do-commit>
npm ci
npm test
npm run build
```

Depois da validação, envie a reversão à branch `main` para iniciar uma nova implantação.

Também é possível consultar as implantações anteriores no painel da Vercel e utilizar os recursos de gerenciamento de deployments da plataforma.

## Uso de IA e refatoração

O assistente de IA Codex foi usado como apoio durante a implementação e as revisões deste projeto: análise de componentes, propostas de interface e textos, ajustes de código, testes e documentação.

As sugestões foram comparadas com a estrutura e os comportamentos presentes no código. Nesta revisão documental, também foram conferidos os scripts, rotas, dados e resultados de testes e build.

O README anterior registrava métricas de Lighthouse e uma contagem de testes que não correspondem às verificações executadas naquela revisão. Atualizei esses dados e removi pontuações que não foram revalidadas. Não foram gerados retratos para os perfis: os registros atuais não têm imagens e a interface usa iniciais como alternativa.

## Limitações do escopo demonstrativo

- Os dezoito profissionais e as informações dos perfis são fictícios e ilustrativos; não indicam credenciamento, disponibilidade ou vínculo real.
- A busca usa JSON local e simula estados assíncronos. Não há backend, banco de dados ou integração com API real.
- Não é possível agendar consultas, confirmar horários ou contatar profissionais por esta aplicação.
- Os conteúdos institucionais são conceituais e não representam políticas oficiais da Lacrei Saúde.
- Os tokens visuais são aproximações próprias do projeto, não tokens oficiais do Marsha Design System.
- As rotas `/compromisso/diversidade`, `/compromisso/acolhimento` e `/compromisso/acessibilidade` não estão implementadas e retornam 404.
- As capturas em `screenshots/` refletem o estado visual registrado; três capturas institucionais mostram a resposta 404 atual.
- Não foi realizada nesta revisão uma auditoria WCAG completa, uma medição Lighthouse ou uma validação com leitor de tela.

## Licença

Este projeto está licenciado sob a licença MIT. Consulte o texto integral em [`LICENSE`](LICENSE).

Os direitos autorais são de Thiago Pereira, 2026.

## Autoria

Desenvolvido por **Thiago Pereira** como projeto demonstrativo de portfólio para o Desafio Técnico Front-end da Lacrei Saúde.
