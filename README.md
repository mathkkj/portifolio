# mathdev. — Personal Portfolio

## 🇧🇷 Português (Brasil)

### Estrutura atual (React + Node)

Monorepo npm workspaces migrado do HTML/CSS/JS vanilla:

| Pasta | Stack | Descrição |
|---|---|---|
| `apps/web` | React 19 + TypeScript + Vite | Site do portfólio em componentes (Loader, Header, ProjectCard, ProjectDialog, WebProjectCarousel, ItchGameEmbed, About, Contact, partículas, tilt, gráficos) |
| `apps/api` | Node + Express + TypeScript | API: `GET /api/health`, `GET /api/projects[/:id]`, `GET /api/projects/:id/stats`, `GET /api/downloads` |
| `apps/mobile` | React Native (Expo) + TypeScript | App mobile consumindo `@portifolio/shared` e a API |
| `packages/shared` | TypeScript | Tipos + dados únicos dos projetos/contatos/skills usados pelas 3 apps |

```bash
npm install
npm run dev         # web (:5173) + api (:3333) juntos; ja compila o @portifolio/shared antes
npm run dev:web     # so o front (compila o shared automaticamente via predev)
npm run dev:api     # so a API (idem)
npm run dev:mobile  # Expo
npm run build       # shared + web + api
npm run typecheck
```

> No deploy estático (GitHub Pages, via `.github/workflows/deploy-pages.yml`) não há
> back-end: o front chama `/api` e, se não responder, usa o fallback estático
> (GitHub API direto com cache + `apps/web/public/dados/estatisticas.json`),
> mantendo o comportamento do site original.

### Rotas da API (Express)

- `GET /api/health` — status do servidor
- `GET /api/projects` / `GET /api/projects/:id` — catálogo de projetos (vem de `@portifolio/shared`)
- `GET /api/projects/:id/stats?lang=pt|en` — total de commits + gráfico mensal (proxy do GitHub com cache de 1h) e downloads do itch.io
- `GET /api/downloads` — mapa de downloads atualizado pelo workflow do itch.io

O `npm run dev` compila o pacote compartilhado automaticamente antes de subir
web + API, então não é preciso buildar nada à mão para testar. A tela de
carregamento mostra o progresso e sai sozinha em no máximo ~2 segundos.

O **mathdev.** é meu portfólio pessoal, desenvolvido para apresentar meus projetos, habilidades e experiências nas áreas de desenvolvimento de jogos, Game Design e desenvolvimento web.

O site reúne projetos desenvolvidos ao longo da minha formação, com páginas de detalhes, galerias de imagens, vídeos de gameplay e links para seus respectivos repositórios e versões no itch.io.

### ✨ Funcionalidades

- **Apresentação de projetos:** cards interativos com detalhes, imagens e previews em vídeo.
- **Projetos web em carrossel 3D (Swiper):** a categoria `web` não usa a grade comum — os projetos ficam sempre abertos num carrossel *coverflow* do [Swiper](https://swiperjs.com) (`WebProjectCarousel`, efeito `EffectCoverflow`): o projeto ativo fica no centro, maior e sem rotação, enquanto os vizinhos aparecem parcialmente nas laterais, menores e inclinados com perspectiva (`rotateY`/`translateZ`). Dá para arrastar (`grabCursor`), navegar pelas setas customizadas e pelo contador `01 / 02…`; o hover reproduz o `previewVideo` de cada projeto, clicar no slide já ativo (ou dar clique duplo) abre a tela de detalhes dele. O loop do Swiper fica desligado de propósito, então cada projeto aparece uma única vez no DOM — sem duplicação ao navegar.
- **Links de site (`web`):** além de GitHub e itch.io, `ProjectLinkKind` tem o tipo `web` (ícone de globo `mdi:web` via Iconify) para a URL publicada de um projeto web — basta cadastrar o link com `kind: "web"` nos dados de `@portifolio/shared` (ex.: Nave-chan e este portfólio).
- **Jogo jogável no site:** jogos com `itchEmbedUrl` ganham, dentro do dialog do projeto, uma prévia em **16:9** (`ItchGameEmbed`) com o vídeo de preview como capa e botão "Executar jogo", que carrega o iframe do itch.io na mesma proporção — dá para jogar sem sair do portfólio e sem salto de altura ao trocar a capa pelo jogo.
- **Componentização em React:** site inteiro refeito em componentes (`ProjectCard`, `ProjectDialog`, `AboutSection`, `ContactSection` etc.) com hooks e TypeScript, mantendo o visual e os textos originais.
- **Sobre mim:** apresentação pessoal, habilidades técnicas e ferramentas.
- **Internacionalização:** suporte a português brasileiro e inglês, com seleção automática de idioma.
- **Estatísticas via back-end:** API em Node/Express busca commits e monta o gráfico de atividade do GitHub (Chart.js) de cada projeto — com cache e fallback estático no deploy do Pages. Os downloads do itch.io aparecem **somente nos projetos de jogos**; projetos web mostram apenas os commits.
- **Numeração sequencial sem repetições:** os rótulos de seção seguem uma sequência única (`PORTFÓLIO / 01` jogos, `/ 02` web, `SOBRE / 03`, `HABILIDADES / 04`, `CONTATO / 05`, `CARTÃO DE VISITAS / 06`) e o número de cada projeto (`projectNumber`) é calculado na ordem de exibição do site inteiro, então nenhum número se repete entre categorias — no dialog, só o rótulo `PROJETO / NN` é numerado.
- **Navegação por âncoras precisa:** os links do menu (Projetos, Sobre mim, Contato) rolam até o título da seção ficar logo abaixo do header fixo, medindo a altura real do header — sem depender do padding de cada seção, em qualquer tamanho de tela.
- **Experiência interativa:** animações, efeitos visuais, partículas e transições.
- **Personagens animados:** parallax seguindo o mouse, ícones orbitais das ferramentas, animação ao clicar e sombra em `drop-shadow` que segue só o contorno do PNG (não o retângulo da imagem).
- **Tela de carregamento:** barra com progresso real até a página ficar pronta, com tempo máximo para nunca travar a tela.
- **App mobile:** versão em React Native/Expo com os mesmos projetos, detalhes, links de contato e estatísticas da API.
- **Monorepo:** dados e tipos dos projetos ficam num pacote compartilhado (`@portifolio/shared`) usado pelo site, pela API e pelo app — projeto novo cadastrado num lugar só aparece nas três.
- **Categorias extensíveis:** seções de projetos geradas a partir do registro `projectCategories`; categoria ou projeto novo aparece no site, no app e na API sem mexer nos componentes.
- **Contato:** acesso às minhas redes, GitHub, itch.io e currículo para download.
- **Design responsivo:** adaptado para diferentes tamanhos de tela.

### 🛠️ Tecnologias e ferramentas

- React 19 + TypeScript + Vite (front web em componentes)
- Node.js + Express + TypeScript (back-end/API)
- React Native + Expo (app mobile)
- Monorepo com npm workspaces (`@portifolio/shared`)
- HTML5 e CSS3 (base visual portada)
- Git, GitHub e GitHub Actions (deploy no Pages + atualização de downloads)
- GitHub REST API
- Bibliotecas npm e serviços externos — detalhados na seção abaixo
- ipwho.is (detecção de idioma/país)

### 📚 Bibliotecas utilizadas

Versões conforme os `package.json` do monorepo.

**Web (`apps/web`)**

| Biblioteca | Versão | Uso |
|---|---|---|
| React + React DOM | ^19.1.0 | UI do site em componentes |
| [Swiper](https://swiperjs.com) (`swiper/react`, módulos `EffectCoverflow` + `A11y`) | ^14.5.0 | Carrossel coverflow 3D dos projetos web |
| [Chart.js](https://www.chartjs.org) (`chart.js/auto`) | ^4.4.9 | Gráfico mensal de atividade no GitHub dentro do dialog do projeto |
| [tsParticles](https://particles.js.org) (`@tsparticles/engine` + `@tsparticles/slim`) | ^3.8.1 | Fundo animado de partículas |
| [Vanilla Tilt](https://github.com/micku7zu/vanilla-tilt.js) | ^1.8.1 | Efeito de inclinação 3D nos cards e na galeria |
| [Iconify](https://iconify.design) (API, `mdi:*`) | CDN | Ícones das ferramentas orbitais e o globo dos links `web` |
| [Simple Icons](https://simpleicons.org) (CDN) | CDN | Logos do GitHub e do itch.io nos links dos projetos |

**API (`apps/api`)**

| Biblioteca | Versão | Uso |
|---|---|---|
| [Express](https://expressjs.com) | ^4.21.2 | Servidor e rotas (`/api/projects`, `/api/downloads`…) |
| [CORS](https://www.npmjs.com/package/cors) | ^2.8.5 | Permitir as chamadas do front-end |
| [tsx](https://www.npmjs.com/package/tsx) (dev) | ^4.19.4 | Rodar o TypeScript da API direto em desenvolvimento |

**Mobile (`apps/mobile`)**

| Biblioteca | Versão | Uso |
|---|---|---|
| [Expo](https://expo.dev) + `expo-status-bar` | ~53.0.0 / ~2.2.3 | Base do app React Native |
| React Native | 0.79.6 | UI do app mobile |

**Build e desenvolvimento (todas as apps)**

| Biblioteca | Versão | Uso |
|---|---|---|
| [TypeScript](https://www.typescriptlang.org) | ^5.8.3 | Tipagem do web, da API, do mobile e do `@portifolio/shared` |
| [Vite](https://vite.dev) + `@vitejs/plugin-react` | ^6.3.5 / ^4.4.1 | Dev server e build do front web |
| `@types/*` (react, react-dom, express, cors, node) | — | Tipos das bibliotecas em TypeScript |

**Serviços externos consumidos:** GitHub REST API (commits/estatísticas), itch.io (embed jogável e contagem de downloads), Iconify e Simple Icons (CDN de ícones) e ipwho.is (detecção de idioma/país).

### 🌐 Acesse

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)

---

## 🇺🇸 English

### Current Structure (React + Node)

Monorepo npm workspaces migrated from vanilla HTML/CSS/JS:

| Folder | Stack | Description |
|---|---|---|
| `apps/web` | React 19 + TypeScript + Vite | Portfolio website built with components (Loader, Header, ProjectCard, ProjectDialog, WebProjectCarousel, ItchGameEmbed, About, Contact, particles, tilt, charts) |
| `apps/api` | Node + Express + TypeScript | API: `GET /api/health`, `GET /api/projects[/:id]`, `GET /api/projects/:id/stats`, `GET /api/downloads` |
| `apps/mobile` | React Native (Expo) + TypeScript | Mobile app consuming `@portifolio/shared` and the API |
| `packages/shared` | TypeScript | Types + single project/contact/skill dataset used by all 3 apps |

```bash
npm install
npm run dev         # web (:5173) + api (:3333) together; builds @portifolio/shared first
npm run dev:web     # front end only (builds the shared package automatically via predev)
npm run dev:api     # API only (same)
npm run dev:mobile  # Expo
npm run build       # shared + web + api
npm run typecheck
```

> In the static deploy (GitHub Pages, via `.github/workflows/deploy-pages.yml`) there is no
> back end: the front end calls `/api` and, if it doesn't respond, uses the static fallback
> (GitHub API directly with cache + `apps/web/public/dados/estatisticas.json`),
> keeping the original website's behavior.

### API Routes (Express)

- `GET /api/health` — server status
- `GET /api/projects` / `GET /api/projects/:id` — project catalog (comes from `@portifolio/shared`)
- `GET /api/projects/:id/stats?lang=pt|en` — total commits + monthly chart (GitHub proxy with 1h cache) and itch.io downloads
- `GET /api/downloads` — itch.io download map updated by the itch.io workflow

The `npm run dev` command automatically builds the shared package before starting
the web + API, so there's no need to build anything by hand to test it. The loading
screen shows the progress and exits on its own in at most ~2 seconds.

**mathdev.** is my personal portfolio, developed to showcase my projects, skills and experience in game development, Game Design and web development.

The website brings together projects created throughout my education, featuring interactive project details, image galleries, gameplay previews and links to their respective repositories and itch.io releases.

### ✨ Features

- **Project showcase:** interactive cards with project details, images and video previews.
- **Web projects in a 3D carousel (Swiper):** the `web` category doesn't use the regular grid — its projects are always shown open in a [Swiper](https://swiperjs.com) *coverflow* carousel (`WebProjectCarousel`, `EffectCoverflow` module): the active project sits in the center, larger and unrotated, while its neighbors peek in from the sides, smaller and tilted with perspective (`rotateY`/`translateZ`). You can drag (`grabCursor`), use the custom arrow buttons and the `01 / 02…` counter; hover plays each project's `previewVideo`, and clicking the already-active slide (or double-clicking) opens its details page. Swiper loop is intentionally off, so every project appears exactly once in the DOM — no duplication while navigating.
- **Website links (`web`):** besides GitHub and itch.io, `ProjectLinkKind` has a `web` type (globe icon `mdi:web` via Iconify) for a web project's published URL — just register the link with `kind: "web"` in the `@portifolio/shared` data (e.g. Nave-chan and this portfolio).
- **Playable game preview on the site:** games with an `itchEmbedUrl` get a **16:9** preview inside the project dialog (`ItchGameEmbed`) — the preview video acts as the cover and a "Run game" button loads the itch.io iframe at the same aspect ratio, so you can play without leaving the portfolio and with no height jump when the cover swaps to the game.
- **React components:** the whole site rebuilt as components (`ProjectCard`, `ProjectDialog`, `AboutSection`, `ContactSection`, etc.) with hooks and TypeScript, keeping the original look and copy.
- **About me:** personal introduction, technical skills and tools.
- **Internationalization:** Brazilian Portuguese and English support with automatic language selection.
- **Back-end statistics:** a Node/Express API fetches commits and builds each project's GitHub activity chart (Chart.js) — with caching and a static fallback on the Pages deploy. itch.io download counts are shown **only for game projects**; web projects display commits only.
- **Sequential numbering, no repeats:** section labels follow a single sequence (`PORTFÓLIO / 01` games, `/ 02` web, `ABOUT / 03`, `ABILITIES / 04`, `CONTACT / 05`, `BUSINESS CARD / 06`), and each project's number (`projectNumber`) is computed across the whole site in display order, so no number repeats between categories — in the dialog, only the `PROJECT / NN` label is numbered.
- **Accurate anchor navigation:** the menu links (Projects, About me, Contact) scroll so the target section's heading lands right below the fixed header, measuring the header's real height — independent of each section's padding, at any screen size.
- **Interactive experience:** animations, visual effects, particles and transitions.
- **Animated characters:** mouse parallax, orbiting tool icons, click animation, and a `drop-shadow` that follows only the PNG outline (not the image rectangle).
- **Loading screen:** real progress bar until the page is ready, with a maximum time so it never gets stuck.
- **Mobile app:** React Native/Expo version sharing the same projects, details, contact links and API statistics.
- **Monorepo:** project data and types live in a shared package (`@portifolio/shared`) used by the website, the API and the app — add a project in one place and it shows up in all three.
- **Extensible categories:** project sections are generated from the `projectCategories` registry; a new category or project shows up on the website, the app and the API without touching components.
- **Contact:** access to my social links, GitHub, itch.io and downloadable resume.
- **Responsive design:** adapted for different screen sizes.

### 🛠️ Technologies & Tools

- React 19 + TypeScript + Vite (web front end in components)
- Node.js + Express + TypeScript (back end/API)
- React Native + Expo (mobile app)
- Monorepo with npm workspaces (`@portifolio/shared`)
- HTML5 and CSS3 (ported visual base)
- Git, GitHub and GitHub Actions (Pages deploy + download updates)
- GitHub REST API
- npm libraries and external services — detailed in the section below
- ipwho.is (language/country detection)

### 📚 Libraries

Versions as listed in the monorepo's `package.json` files.

**Web (`apps/web`)**

| Library | Version | Purpose |
|---|---|---|
| React + React DOM | ^19.1.0 | Component-based site UI |
| [Swiper](https://swiperjs.com) (`swiper/react`, `EffectCoverflow` + `A11y` modules) | ^14.5.0 | 3D coverflow carousel for web projects |
| [Chart.js](https://www.chartjs.org) (`chart.js/auto`) | ^4.4.9 | Monthly GitHub activity chart inside the project dialog |
| [tsParticles](https://particles.js.org) (`@tsparticles/engine` + `@tsparticles/slim`) | ^3.8.1 | Animated particle background |
| [Vanilla Tilt](https://github.com/micku7zu/vanilla-tilt.js) | ^1.8.1 | 3D tilt effect on cards and the gallery |
| [Iconify](https://iconify.design) (API, `mdi:*`) | CDN | Orbiting tool icons and the `web` link globe icon |
| [Simple Icons](https://simpleicons.org) (CDN) | CDN | GitHub and itch.io logos on project links |

**API (`apps/api`)**

| Library | Version | Purpose |
|---|---|---|
| [Express](https://expressjs.com) | ^4.21.2 | Server and routes (`/api/projects`, `/api/downloads`…) |
| [CORS](https://www.npmjs.com/package/cors) | ^2.8.5 | Allowing front-end calls |
| [tsx](https://www.npmjs.com/package/tsx) (dev) | ^4.19.4 | Running the API's TypeScript directly in development |

**Mobile (`apps/mobile`)**

| Library | Version | Purpose |
|---|---|---|
| [Expo](https://expo.dev) + `expo-status-bar` | ~53.0.0 / ~2.2.3 | React Native app foundation |
| React Native | 0.79.6 | Mobile app UI |

**Build & development (all apps)**

| Library | Version | Purpose |
|---|---|---|
| [TypeScript](https://www.typescriptlang.org) | ^5.8.3 | Typing for web, API, mobile and `@portifolio/shared` |
| [Vite](https://vite.dev) + `@vitejs/plugin-react` | ^6.3.5 / ^4.4.1 | Web front-end dev server and build |
| `@types/*` (react, react-dom, express, cors, node) | — | Type definitions for the libraries |

**External services consumed:** GitHub REST API (commits/statistics), itch.io (playable embed and download counts), Iconify and Simple Icons (icon CDNs), and ipwho.is (language/country detection).

### 🌐 Visit

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)
