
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

[**Acessar aplicação**](https://lacrei-saude-beryl.vercel.app/) · [**Repositório no GitHub**](https://github.com/thiago-pereira79/Lacrei-Saude)

---

## Navegação

- [Sobre o projeto](#sobre-o-projeto)
- [Acesso à aplicação](#acesso-à-aplicação)
- [Capturas da interface](#capturas-da-interface)
- [Recursos principais](#recursos-principais)
- [Estrutura e funcionamento](#estrutura-e-funcionamento)
- [Identidade visual e experiência](#identidade-visual-e-experiência)
- [Decisões técnicas](#decisões-técnicas)
- [Tecnologias](#tecnologias)
- [Estrutura de diretórios](#estrutura-de-diretórios)
- [Como executar localmente](#como-executar-localmente)
- [Build e deploy](#build-e-deploy)
- [Testes e validações](#testes-e-validações)
- [Rollback](#rollback)
- [Uso de IA e refatoração](#uso-de-ia-e-refatoração)
- [Escopo do projeto](#escopo-do-projeto)
- [Licença](#licença)
- [Autoria](#autoria)

## Sobre o projeto

Desenvolvi esta aplicação como solução demonstrativa para o Desafio Técnico Front-end da Lacrei Saúde.

A proposta é apresentar uma experiência digital que facilite a descoberta de profissionais, conectando uma navegação simples a uma interface acolhedora, acessível e responsiva.

A jornada começa na página inicial, apresenta a proposta do projeto e conduz à busca de profissionais, onde é possível pesquisar, combinar filtros e explorar perfis demonstrativos.

Mais do que apresentar informações, o projeto busca demonstrar como decisões de UX e UI podem contribuir para uma experiência mais clara, inclusiva e intuitiva.

## Acesso à aplicação

**Demonstração em produção:**

[https://lacrei-saude-beryl.vercel.app/](https://lacrei-saude-beryl.vercel.app/)

A aplicação está hospedada na Vercel e conectada ao repositório GitHub.

## Capturas da interface

O diretório [`screenshots/`](screenshots/) reúne capturas da aplicação em desktop e mobile, além de imagens preparadas para apresentação do projeto.

Entre os principais registros estão:

- [Home desktop](screenshots/desktop/home-fullpage.png)
- [Busca de profissionais desktop](screenshots/desktop/profissionais-fullpage.png)
- [Perfil de Gabriel Costa desktop](screenshots/desktop/perfil-gabriel-costa-fullpage.png)

As demais capturas estão organizadas nas pastas `desktop/`, `mobile/` e `linkedin/`.

## Recursos principais

- **Página inicial:** apresentação do projeto, seções sobre acolhimento e funcionamento, chamadas para ação e FAQ com dez perguntas.
- **Busca de profissionais:** pesquisa textual e filtros combináveis por especialidade, modalidade e localidade.
- **Resultados dinâmicos:** contagem atualizada de resultados, possibilidade de limpar os filtros e apresentação de estados distintos da busca.
- **Estados de interface:** carregamento, resultados, lista vazia e erro demonstrativo.
- **Perfis demonstrativos:** dezoito registros fictícios armazenados em JSON, com páginas individuais de detalhes.
- **Navegação responsiva:** cabeçalho com menu móvel, navegação entre páginas e rodapé compartilhado.
- **Acessibilidade:** HTML semântico, link para pular ao conteúdo principal, labels, foco visível, nomes acessíveis nos controles e respeito à preferência `prefers-reduced-motion`.

Os registros atuais não incluem imagens de retrato. Nesses casos, o componente apresenta as iniciais dos profissionais, mantendo a consistência visual dos cards e perfis.

## Estrutura e funcionamento

A aplicação utiliza o App Router do Next.js para organizar as rotas e os componentes.

As páginas e os dados que não precisam de interação no navegador utilizam Server Components. Os componentes que dependem de estado e eventos, como menu móvel, FAQ e busca, utilizam Client Components.

Os perfis são gerados a partir dos identificadores dos registros durante o build, permitindo a criação de páginas estáticas individuais.

### Mock de integração

A busca utiliza dados locais armazenados em [`src/data/professionals.json`](src/data/professionals.json), processados por [`src/services/professionals.ts`](src/services/professionals.ts).

O serviço aplica os critérios de pesquisa e filtros em memória e retorna uma Promise com atraso artificial para representar o comportamento assíncrono de uma consulta.

Essa abordagem permite demonstrar:

- Pesquisa por texto.
- Combinação de filtros.
- Atualização dos resultados.
- Estado de carregamento.
- Estado sem resultados.
- Simulação de falhas na consulta.

A implementação funciona como um mock de integração, sem depender de uma API externa, backend ou banco de dados.

## Identidade visual e experiência

A identidade visual foi construída para transmitir acolhimento, clareza e confiança, sem abrir mão de uma interface contemporânea.

As principais decisões de UX e UI incluem:

- **Paleta de cores:** fundos claros e tons de verde para criar uma experiência visual leve, com contraste escuro para facilitar a leitura.
- **Hierarquia visual:** organização das informações por importância, conduzindo o usuário entre apresentação, busca e exploração dos perfis.
- **Tipografia:** escolhas voltadas à legibilidade e à consistência entre títulos, textos, informações e elementos interativos.
- **Espaçamento:** utilização de áreas de respiro para evitar sobrecarga visual e facilitar a leitura.
- **Responsividade:** adaptação dos componentes e da navegação para diferentes tamanhos de tela.
- **Acessibilidade:** atenção ao foco visível, à semântica dos elementos e à identificação dos controles.

Os tokens de cores, tipografia, espaçamento, bordas, sombras, transições e breakpoints estão centralizados em [`src/styles/theme.ts`](src/styles/theme.ts).

As decisões visuais são próprias desta implementação, desenvolvidas a partir das referências disponíveis para o desafio, sem representar os tokens oficiais do Marsha Design System.

## Decisões técnicas

A escolha das tecnologias considerou a organização do código, a reutilização de componentes, a manutenção e a experiência de desenvolvimento.

| Decisão | Justificativa |
|---|---|
| Next.js com App Router | Organização das rotas, metadados e geração de páginas estáticas. |
| React | Construção de componentes reutilizáveis e gerenciamento das interações da interface. |
| TypeScript | Tipagem dos dados, componentes e serviços, reduzindo inconsistências durante o desenvolvimento. |
| Styled-Components | Estilização por componente e centralização dos padrões visuais em um tema compartilhado. |
| JSON local | Simulação de uma fonte de dados para demonstrar a busca sem depender de serviços externos. |
| Server e Client Components | Separação entre conteúdo estático e funcionalidades que precisam de interação no navegador. |
| Vitest e React Testing Library | Validação de serviços, componentes e comportamentos da aplicação. |
| Vercel | Hospedagem da aplicação e integração com o repositório GitHub para publicação contínua. |

## Tecnologias

| Tecnologia | Finalidade |
|---|---|
| Next.js 16 | Framework e gerenciamento de rotas. |
| React 19 | Componentes e interações. |
| TypeScript | Tipagem estática. |
| Styled-Components | Estilização e organização visual. |
| Vitest | Testes automatizados. |
| React Testing Library | Testes de componentes e interações. |
| jsdom | Ambiente DOM para execução dos testes. |
| Vercel | Hospedagem e deploy. |
| Git e GitHub | Versionamento e gerenciamento do código-fonte. |

As versões estão definidas em [`package.json`](package.json) e `package-lock.json`.

O projeto requer Node.js `>=20.9.0` e npm.

## Estrutura de diretórios

```text
public/
└── images/
    ├── diverse-community.png
    └── progress-pride-flag.webp

screenshots/
├── desktop/
├── mobile/
└── linkedin/

src/
├── app/
│   ├── error.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── profissionais/
│       ├── page.tsx
│       └── [id]/
│           └── page.tsx
├── components/
│   ├── layout/
│   └── ui/
├── data/
│   └── professionals.json
├── features/
│   ├── home/
│   └── professionals/
├── services/
│   └── professionals.ts
├── styles/
├── test/
│   └── setup.ts
└── types/
    └── professional.ts

next.config.ts
vitest.config.mts
tsconfig.json
package.json
package-lock.json
```

Os testes estão organizados próximos aos componentes e às páginas que cobrem.

## Como executar localmente

### Requisitos

- Node.js 20.9 ou superior.
- npm.
- Git.

### 1. Clonar o repositório

```bash
git clone https://github.com/thiago-pereira79/Lacrei-Saude.git

cd Lacrei-Saude
```

### 2. Instalar as dependências

```bash
npm ci
```

### 3. Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

[http://localhost:3000](http://localhost:3000)

Não é necessário configurar variáveis de ambiente para executar a versão atual.

## Build e deploy

### Build de produção

Para gerar a versão otimizada da aplicação:

```bash
npm run build
```

Após a conclusão, inicie o servidor de produção:

```bash
npm start
```

O servidor utiliza o build gerado anteriormente pelo comando `npm run build`.

### Publicação na Vercel

A aplicação está hospedada na Vercel:

[https://lacrei-saude-beryl.vercel.app/](https://lacrei-saude-beryl.vercel.app/)

O projeto está conectado ao repositório GitHub, com a branch `main` configurada para publicação.

O fluxo de publicação é:

1. Realizar as alterações no ambiente local.
2. Executar os testes e validar o build.
3. Registrar as alterações em um commit.
4. Enviar as alterações para a branch `main`.
5. A integração com a Vercel inicia uma nova implantação.

A Vercel também disponibiliza ambientes de Preview Deploy para verificar alterações antes de disponibilizá-las na versão de produção.

## Testes e validações

Os testes automatizados utilizam Vitest, React Testing Library e jsdom.

Na validação registrada para esta versão do projeto, foram obtidos os seguintes resultados:

| Verificação | Resultado |
|---|---|
| `npm test` | 6 arquivos de teste e 26 testes aprovados. |
| `npx tsc --noEmit` | Verificação de TypeScript aprovada, sem erros. |
| `npm run build` | Build de produção concluído com sucesso. |
| Geração estática | 23 páginas geradas, incluindo os 18 perfis demonstrativos. |

### Executar os testes

Para executar os testes uma vez:

```bash
npm test
```

Para acompanhar os testes durante o desenvolvimento:

```bash
npm run test:watch
```

Para verificar a tipagem:

```bash
npx tsc --noEmit
```

Para validar o build:

```bash
npm run build
```

## Rollback

Caso uma atualização apresente algum comportamento inesperado em produção, existem duas alternativas para recuperar uma versão estável.

### 1. Rollback pela Vercel

A Vercel mantém o histórico de implantações do projeto.

Pelo painel da plataforma, é possível consultar deployments anteriores e utilizar a opção de rollback quando disponível, restaurando uma versão previamente publicada sem precisar reconstruir manualmente a aplicação.

Essa alternativa é útil para recuperar rapidamente uma versão estável enquanto a alteração é investigada.

### 2. Reversão pelo Git

Quando a alteração problemática já foi registrada em um commit, é possível utilizar `git revert` para criar um novo commit que desfaz as mudanças anteriores, preservando o histórico do repositório.

Consulte os commits:

```bash
git log --oneline
```

Identifique o commit que deseja reverter e execute:

```bash
git revert <hash-do-commit>
```

Depois, valide a aplicação:

```bash
npm ci
npm test
npm run build
```

Se estiver tudo certo, envie a reversão para o GitHub:

```bash
git push origin main
```

A integração com a Vercel iniciará uma nova implantação a partir da versão revertida.

## Uso de IA e refatoração

Ferramentas de inteligência artificial, especialmente Codex, foram utilizadas como apoio durante o desenvolvimento, principalmente na análise de componentes, exploração de soluções para interface, revisão de código, testes e documentação.

As sugestões iniciais foram tratadas como propostas, não como implementações definitivas. Durante o processo, foram revisadas e adaptadas para atender à estrutura do projeto, à tipagem dos dados, à organização dos componentes e à consistência dos estilos.

Também foram avaliados os comportamentos da interface e os testes automatizados, com ajustes nas implementações sempre que necessário.

A utilização de IA funcionou como apoio ao desenvolvimento, mantendo a revisão técnica e as decisões finais sob responsabilidade do desenvolvedor.

## Escopo do projeto

A aplicação foi construída com finalidade demonstrativa e possui algumas limitações de escopo:

- Os dezoito profissionais e suas informações são fictícios e ilustrativos.
- A busca utiliza dados locais em JSON, sem integração com uma API externa.
- Não há backend ou banco de dados conectado.
- Não é possível realizar agendamentos, confirmar horários ou entrar em contato com profissionais pela aplicação.
- Os conteúdos institucionais são conceituais e não representam políticas oficiais da Lacrei Saúde.
- Os recursos de acessibilidade foram considerados durante a implementação, sem declaração de conformidade WCAG certificada.

## Licença

Este projeto está licenciado sob a licença MIT.

Consulte o arquivo [`LICENSE`](LICENSE) para conhecer os termos de utilização.

## Autoria

Desenvolvido por **Thiago Pereira** como projeto demonstrativo de portfólio para o Desafio Técnico Front-end da Lacrei Saúde.