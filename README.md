# mathdev. — Personal Portfolio

Meu portfólio pessoal, desenvolvido para apresentar projetos, habilidades e experiências em desenvolvimento web, desenvolvimento de jogos e Game Design.

[**Acessar portfólio**](https://mathkkj.github.io/portifolio)

---

## 🇧🇷 Português

### Sobre o projeto

O site reúne projetos desenvolvidos ao longo da minha formação, com páginas de detalhes, galerias, vídeos de gameplay e links para repositórios, sites e versões no itch.io.

### Funcionalidades

- Catálogo de projetos organizado por categorias.
- Páginas de detalhes com imagens, vídeos, links e estatísticas.
- Carrossel 3D para projetos web, desenvolvido com Swiper.
- Prévia jogável de jogos do itch.io diretamente no site.
- Estatísticas de commits do GitHub e downloads do itch.io.
- Suporte a português e inglês.
- Interface responsiva, animações e elementos interativos.
- Aplicativo mobile desenvolvido com React Native e Expo.

### Estrutura

O projeto utiliza um monorepo com npm workspaces:

| Diretório | Tecnologias | Descrição |
|---|---|---|
| `apps/web` | React, TypeScript e Vite | Site do portfólio. |
| `apps/api` | Node.js, Express e TypeScript | API para projetos e estatísticas. |
| `apps/mobile` | React Native e Expo | Aplicativo mobile. |
| `packages/shared` | TypeScript | Dados e tipos compartilhados entre as aplicações. |

### Tecnologias e bibliotecas

**Principal:** React 19, TypeScript, Vite, Node.js, Express, React Native e Expo.

**Bibliotecas:** Swiper, Chart.js, tsParticles, Vanilla Tilt, Iconify e Simple Icons.

**Serviços:** GitHub REST API, itch.io e ipwho.is.

### Executar localmente

Requisitos: Node.js e npm.

```bash
npm install
npm run dev         # inicia o site e a API
npm run dev:web     # inicia apenas o site
npm run dev:api     # inicia apenas a API
npm run dev:mobile  # inicia o app mobile com Expo
npm run build       # compila shared, web e API
npm run typecheck   # verifica os tipos TypeScript
```

O site roda em `http://localhost:5173` e a API em `http://localhost:3333`.

### API

- `GET /api/health` — status da API.
- `GET /api/projects` e `GET /api/projects/:id` — lista e detalhes dos projetos.
- `GET /api/projects/:id/stats?lang=pt|en` — estatísticas e atividade no GitHub.
- `GET /api/downloads` — dados de downloads do itch.io.

No deploy do GitHub Pages, o site funciona sem o back-end: quando a API não está disponível, utiliza dados estáticos e consulta direta à API do GitHub.

---

## 🇺🇸 English

### About

My personal portfolio, created to showcase projects, skills and experience in web development, game development and Game Design.

The website features projects from my education, with detail pages, galleries, gameplay videos and links to repositories, websites and itch.io releases.

### Features

- Project catalog organized by categories.
- Project detail pages with images, videos, links and statistics.
- 3D carousel for web projects, built with Swiper.
- Playable itch.io game previews embedded in the website.
- GitHub commit statistics and itch.io download counts.
- Brazilian Portuguese and English support.
- Responsive interface, animations and interactive elements.
- Mobile app built with React Native and Expo.

### Structure

The project uses an npm workspaces monorepo:

| Directory | Technologies | Description |
|---|---|---|
| `apps/web` | React, TypeScript and Vite | Portfolio website. |
| `apps/api` | Node.js, Express and TypeScript | API for projects and statistics. |
| `apps/mobile` | React Native and Expo | Mobile application. |
| `packages/shared` | TypeScript | Shared data and types across applications. |

### Technologies and libraries

**Core:** React 19, TypeScript, Vite, Node.js, Express, React Native and Expo.

**Libraries:** Swiper, Chart.js, tsParticles, Vanilla Tilt, Iconify and Simple Icons.

**Services:** GitHub REST API, itch.io and ipwho.is.

### Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev         # starts the website and API
npm run dev:web     # starts only the website
npm run dev:api     # starts only the API
npm run dev:mobile  # starts the mobile app with Expo
npm run build       # builds shared, web and API
npm run typecheck   # checks TypeScript types
```

The website runs at `http://localhost:5173` and the API at `http://localhost:3333`.

### API

- `GET /api/health` — API status.
- `GET /api/projects` and `GET /api/projects/:id` — project list and details.
- `GET /api/projects/:id/stats?lang=pt|en` — statistics and GitHub activity.
- `GET /api/downloads` — itch.io download data.

On GitHub Pages, the website runs without the back end. When the API is unavailable, it uses static data and fetches GitHub information directly.

---

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)

---
