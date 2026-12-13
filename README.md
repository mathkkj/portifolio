# mathdev. — Personal Portfolio

## Estrutura atual (React + Node)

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

### 🇧🇷 Português (Brasil)

O **mathdev.** é meu portfólio pessoal, desenvolvido para apresentar meus projetos, habilidades e experiências nas áreas de desenvolvimento de jogos, Game Design e desenvolvimento web.

O site reúne projetos desenvolvidos ao longo da minha formação, com páginas de detalhes, galerias de imagens, vídeos de gameplay e links para seus respectivos repositórios e versões no itch.io.

### ✨ Funcionalidades

- **Apresentação de projetos:** cards interativos com detalhes, imagens e previews em vídeo.
- **Sobre mim:** apresentação pessoal, habilidades técnicas e ferramentas.
- **Internacionalização:** suporte a português brasileiro e inglês, com seleção automática de idioma.
- **Estatísticas:** integração com a API do GitHub para exibir atividade e commits dos projetos, além de estatísticas de downloads.
- **Experiência interativa:** animações, efeitos visuais, partículas e transições.
- **Contato:** acesso às minhas redes, GitHub, itch.io e currículo para download.
- **Design responsivo:** adaptado para diferentes tamanhos de tela.

### 🛠️ Tecnologias e ferramentas

- HTML5
- CSS3
- JavaScript (Vanilla)
- Git & GitHub
- GitHub REST API
- Chart.js
- tsParticles
- Vanilla Tilt
- ipwho.is

### 🌐 Acesse

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)

---

### 🇺🇸 English

**mathdev.** is my personal portfolio, developed to showcase my projects, skills and experience in game development, Game Design and web development.

The website brings together projects created throughout my education, featuring interactive project details, image galleries, gameplay previews and links to their respective repositories and itch.io releases.

### ✨ Features

- **Project showcase:** interactive cards with project details, images and video previews.
- **About me:** personal introduction, technical skills and tools.
- **Internationalization:** Brazilian Portuguese and English support with automatic language selection.
- **Statistics:** GitHub API integration to display project activity and commit statistics, alongside download statistics.
- **Interactive experience:** animations, visual effects, particles and transitions.
- **Contact:** access to my social links, GitHub, itch.io and downloadable resume.
- **Responsive design:** adapted for different screen sizes.

### 🛠️ Technologies & Tools

- HTML5
- CSS3
- JavaScript (Vanilla)
- Git & GitHub
- GitHub REST API
- Chart.js
- tsParticles
- Vanilla Tilt
- ipwho.is

### 🌐 Visit

[mathkkj.github.io/portifolio](https://mathkkj.github.io/portifolio)
