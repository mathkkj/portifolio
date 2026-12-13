# mathdev. — Personal Portfolio

## 🇧🇷 Português (Brasil)

### Estrutura atual (React + Node)

Monorepo npm workspaces migrado do HTML/CSS/JS vanilla:

| Pasta | Stack | Descrição |
|---|---|---|
| `apps/web` | React 19 + TypeScript + Vite | Site do portfólio em componentes (Loader, Header, ProjectCard, ProjectDialog, About, Contact, partículas, tilt, gráficos) |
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
- **Componentização em React:** site inteiro refeito em componentes (`ProjectCard`, `ProjectDialog`, `AboutSection`, `ContactSection` etc.) com hooks e TypeScript, mantendo o visual e os textos originais.
- **Sobre mim:** apresentação pessoal, habilidades técnicas e ferramentas.
- **Internacionalização:** suporte a português brasileiro e inglês, com seleção automática de idioma.
- **Estatísticas via back-end:** API em Node/Express busca commits e monta o gráfico de atividade do GitHub (Chart.js) de cada projeto, além dos downloads do itch.io — com cache e fallback estático no deploy do Pages.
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
- Chart.js, tsParticles e Vanilla Tilt
- ipwho.is (detecção de idioma/país)

### 🌐 Acesse

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)

---

## 🇺🇸 English

### Current Structure (React + Node)

Monorepo npm workspaces migrated from vanilla HTML/CSS/JS:

| Folder | Stack | Description |
|---|---|---|
| `apps/web` | React 19 + TypeScript + Vite | Portfolio website built with components (Loader, Header, ProjectCard, ProjectDialog, About, Contact, particles, tilt, charts) |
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
- **React components:** the whole site rebuilt as components (`ProjectCard`, `ProjectDialog`, `AboutSection`, `ContactSection`, etc.) with hooks and TypeScript, keeping the original look and copy.
- **About me:** personal introduction, technical skills and tools.
- **Internationalization:** Brazilian Portuguese and English support with automatic language selection.
- **Back-end statistics:** a Node/Express API fetches commits and builds each project's GitHub activity chart (Chart.js), plus itch.io download counts — with caching and a static fallback on the Pages deploy.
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
- Chart.js, tsParticles and Vanilla Tilt
- ipwho.is (language/country detection)

### 🌐 Visit

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)
