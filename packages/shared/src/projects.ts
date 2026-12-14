import type { Project, ProjectCategory } from "./types.js";
import { sameText } from "./types.js";

/**
 * Categorias dos projetos.
 *
 * Para criar uma categoria nova (ex.: "sites", "apps"):
 * 1. Adicione um item em `projectCategories` abaixo, com um `id` novo.
 * 2. Use esse mesmo id no campo `category` dos projetos dessa categoria.
 * 3. Pronto: site, mobile e API criam a seção automaticamente.
 *
 * A ordem desta lista e a ordem das seções no site. O numero dos projetos
 * (01, 02, 03...) e calculado automaticamente dentro da categoria.
 */
export const projectCategories: ProjectCategory[] = [
  {
    id: "games",
    label: sameText("PORTFÓLIO / 01"),
    title: { pt: "Desenvolvimento de jogos", en: "Game development" },
    description: {
      pt: "Uma seleção de projetos que desenvolvi ou participei, explorando programação, Game Design e criação de experiências interativas.",
      en: "A selection of projects I've developed or contributed to, exploring programming, Game Design and interactive experiences.",
    },
  },
];

/**
 * Catalogo unico de projetos.
 * Migrado do index.html (cards/dialogs) + scripts/projetos.js (github).
 * Adicionar um projeto = copiar o modelo abaixo, colar no array e trocar os
 * valores (web, mobile e API leem daqui).
 *
 * Modelo para copiar:
 *
 * {
 *   id: "nome-do-projeto",              // unico, usado nas estatisticas
 *   category: "games",                  // id de uma entrada em projectCategories
 *   title: "Nome do Projeto",
 *   summary: { pt: "...", en: "..." },  // texto curto do card
 *   description: { pt: "...", en: "..." }, // texto longo do detalhe
 *   cover: "assets/projetos/<slug>/capa.png",
 *   // previewVideo: "assets/projetos/<slug>/preview.mp4", // opcional (hover)
 *   links: [
 *     { kind: "github", url: "https://github.com/...", label: { pt: "Ver no GitHub", en: "View on GitHub" } },
 *     { kind: "itch", url: "https://....itch.io/...", label: { pt: "Jogar no itch.io", en: "Play on itch.io" } },
 *   ],
 *   tags: [sameText("React"), { pt: "Site", en: "Website" }],
 *   gallery: [
 *     { type: "image", src: "assets/projetos/<slug>/foto-01.png", alt: "...", caption: { pt: "...", en: "..." } },
 *   ],
 *   github: { owner: "usuario", repo: "repositorio" }, // ou null, se nao tiver repo publico
 * },
 *
 * Nao precisa informar numero: 01, 02, 03... vem da ordem na categoria.
 * Coloque os arquivos do projeto em `apps/web/public/assets/projetos/<slug>/`.
 * Se o projeto tiver downloads no itch.io, adicione o par id -> URL em
 * `.github/workflows/atualizar-downloads.yml` (dicionario `projetos`).
 */
export const projects: Project[] = [
  {
    id: "rogue-nave",
    category: "games",
    title: "RogueNave",
    summary: {
      pt: "Um roguelike com exploração procedural, combate e chefes.",
      en: "A roguelike featuring procedural exploration, combat and bosses.",
    },
    description: {
      pt: "Roguelite de ação ambientado em uma escola brasileira, com combate, exploração e diferentes tipos de inimigos. Idealizei e dirigi o projeto, liderando Game Design e programação, além de coordenar as equipes de arte, áudio, música e narrativa. Atuei principalmente no desenvolvimento de mecânicas, Level Design e sistemas de inimigos.",
      en: "Action roguelite set in a Brazilian school, featuring combat, exploration, and various enemy types. I conceived and directed the project, leading Game Design and programming, as well as coordinating the art, audio, music, and narrative teams. My main focus was developing gameplay mechanics, Level Design, and enemy systems.",
    },
    cover: "assets/projetos/roguenave/preview_roguenave-02.png",
    previewVideo: "assets/projetos/roguenave/preview.mp4",
    links: [
      {
        kind: "github",
        url: "https://github.com/mathkkj/ROGUENAVE",
        label: { pt: "Ver no GitHub", en: "View on GitHub" },
      },
      {
        kind: "itch",
        url: "https://mathkkj.itch.io/roguenave",
        label: { pt: "Jogar no itch.io", en: "Play on itch.io" },
      },
    ],
    tags: [
      sameText("Godot"),
      sameText("GDScript"),
      sameText("Game Dev"),
      sameText("Game Design"),
      { pt: "Direção", en: "Direction" },
    ],
    gallery: [
      {
        type: "image",
        src: "assets/projetos/roguenave/foto-01.jpg",
        alt: "RogueNave - imagem principal",
        caption: {
          pt: "Concept art dos personagens principais do projeto, apresentados da esquerda para a direita: Multimídia (Rumy), Programador (Onxy/Fable) e Fullstack (Ariel).",
          en: "Concept art of the project's main characters, shown from left to right: Multimedia (Rumy), Programmer (Onxy/Fable), and Fullstack (Ariel).",
        },
      },
      {
        type: "image",
        src: "assets/projetos/roguenave/foto-02.jpeg",
        alt: "RogueNave - segunda imagem",
        caption: {
          pt: "Concept art do personagem Programador (Onxy).",
          en: "Concept art of the Programmer character (Onxy).",
        },
      },
    ],
    github: { owner: "mathkkj", repo: "ROGUENAVE" },
  },
  {
    id: "pesque-e-pegue",
    category: "games",
    title: "Pesque e Pegue",
    summary: {
      pt: "Vencedor da Pizza Jam 2025: um clicker de pesca com captura de peixes, vendas e melhorias.",
      en: "Winner of Pizza Jam 2025: a fishing clicker with fish catching, selling, and upgrades.",
    },
    description: {
      pt: "Vencedor da Pizza Jam 2025, Pesque e Pegue é um jogo clicker em que você pesca, vende peixes e compra melhorias para expandir sua produção e acumular riquezas. Desenvolvido utilizando exclusivamente os nós Control da Godot, seguindo as restrições da Jam.",
      en: "Winner of Pizza Jam 2025, Pesque e Pegue is a clicker game where you catch fish, sell them, and purchase upgrades to expand your fishing operation and build wealth. Developed exclusively using Godot's Control nodes, following the Jam's restrictions.",
    },
    cover: "assets/projetos/pesque_e_pegue/icon.png",
    previewVideo: "assets/projetos/pesque_e_pegue/preview.mp4",
    links: [
      {
        kind: "itch",
        url: "https://mathkkj.itch.io/pesqueepague",
        label: { pt: "Jogar no itch.io", en: "Play on itch.io" },
      },
    ],
    tags: [
      sameText("Godot Engine"),
      sameText("Control Nodes"),
      sameText("Gameplay Programming"),
      sameText("Game Design"),
    ],
    gallery: [
      {
        type: "image",
        src: "assets/projetos/pesque_e_pegue/imagem-01.png",
        alt: "Pesque e Pegue - imagem 01",
        caption: { pt: "Foto do menu do jogo", en: "Game menu screenshot" },
      },
      {
        type: "image",
        src: "assets/projetos/pesque_e_pegue/imagem-02.png",
        alt: "Pesque e Pegue - imagem 02",
        caption: { pt: "Print da gameplay", en: "Screenshot of the gameplay" },
      },
      {
        type: "image",
        src: "assets/projetos/pesque_e_pegue/fundo.png",
        alt: "Pesque e Pegue - imagem 03",
        caption: { pt: "Background do jogo", en: "Game background screenshot" },
      },
    ],
    github: null,
  },
  {
    itchEmbedUrl: "https://itch.io/embed-upload/18623978?color=3e1b44",
    id: "thirty-seconds",
    category: "games",
    title: "30 seconds to the end",
    summary: {
      pt: "Top-down shooter desenvolvido para a GMTK Game Jam 2026.",
      en: "A top-down shooter developed for GMTK Game Jam 2026.",
    },
    description: {
      pt: "Top-down shooter desenvolvido para a GMTK Game Jam 2026, com combate por waves, cronômetro e upgrades roguelike. Idealizei o jogo e programei o gameplay principal, incluindo combate, waves e progressão, em colaboração com a equipe.",
      en: "A top-down shooter developed for GMTK Game Jam 2026, featuring wave-based combat, a timer, and roguelike upgrades. I conceived the game and programmed its core gameplay, including combat, waves, and progression, in collaboration with the team.",
    },
    cover: "assets/projetos/30seconds/icon.png",
    previewVideo: "assets/projetos/30seconds/preview.mp4",
    links: [
      {
        kind: "github",
        url: "https://github.com/mathkkj/GMTK-Jam",
        label: { pt: "Ver no GitHub", en: "View on GitHub" },
      },
      {
        kind: "itch",
        url: "https://ishisahh.itch.io/30-seconds-to-the-end",
        label: { pt: "Jogar no itch.io", en: "Play on itch.io" },
      },
    ],
    tags: [
      sameText("Godot Engine"),
      sameText("Gameplay Programming"),
      sameText("Game Design"),
      sameText("Roguelike Systems"),
    ],
    gallery: [
      {
        type: "image",
        src: "assets/projetos/30seconds/menu.jpeg",
        alt: "30 seconds to the end - imagem 01",
        caption: { pt: "Menu principal do jogo", en: "Game main menu" },
      },
      {
        type: "image",
        src: "assets/projetos/30seconds/gameplay.jpeg",
        alt: "30 seconds to the end - imagem 02",
        caption: { pt: "Print da gameplay do projeto", en: "Screenshot of the project gameplay" },
      },
    ],
    github: { owner: "mathkkj", repo: "GMTK-Jam" },
  },
  {
    itchEmbedUrl: "https://itch.io/embed-upload/20711553?color=b86f50",
    id: "distortia",
    category: "games",
    previewVideo: "assets/projetos/distortia/preview.mp4",
    title: "DISTORTIA",
    summary: {
      pt: "Um jogo clicker sobre conscientização de fake news, feito para um trabalho de português.",
      en: "A clicker game about fake news awareness, made for a Portuguese class project.",
    },
    description: {
      pt: "Jogo educativo desenvolvido no Construct, com uma abordagem bem-humorada sobre a conscientização e o combate à desinformação e às fake news. Criado como projeto escolar, foi um dos meus primeiros trabalhos com desenvolvimento de jogos.",
      en: "An educational game developed in Construct, with a humorous approach to raising awareness and combating misinformation and fake news. Created as a school project, it was one of my first experiences with game development.",
    },
    cover: "assets/projetos/distortia/icon.png",
    links: [
      {
        kind: "itch",
        url: "https://mathkkj.itch.io/distortia",
        label: { pt: "Ver no itch.io", en: "View on itch.io" },
      },
    ],
    tags: [
      sameText("Construct"),
      sameText("Game Development"),
      sameText("Game Design"),
      sameText("Educational Game"),
    ],
    gallery: [
      {
        
        type: "image",
        src: "assets/projetos/distortia/Gameplay_quarto.png",
        alt: "DISTORTIA - imagem 01",
        caption: {
          pt: "Captura de tela da gameplay no quarto da personagem principal.",
          en: "Screenshot of gameplay in the main character's bedroom.",
        },
      },
      {
        type: "image",
        src: "assets/projetos/distortia/gameplay_clicker.png",
        alt: "DISTORTIA - imagem 02",
        caption: {
          pt: "Captura de tela do jogo no site de ver notícias, que pode apresentar notícias falsas ou verdadeiras.",
          en: "Screenshot of the game on the news website, which may feature fake or true news.",
        },
      },
      {
        type: "image",
        src: "assets/projetos/distortia/gameplay_davy.png",
        alt: "DISTORTIA - imagem 03",
        caption: {
          pt: "Captura de tela do site de notícias acessado no computador da personagem principal, onde ela produz fake news. As notícias exibidas podem ser falsas ou verdadeiras, dependendo da quantidade de fake news que o jogador criou.",
          en: "Screenshot of the news website accessed on the main character's computer, where she creates fake news. The stories shown may be false or true, depending on how many fake news stories the player has created.",
        },
      },
    ],
    github: null,
  },
  {
    itchEmbedUrl: "https://itch.io/embed-upload/20853877?color=181c1e",
    id: "the-arcanum-corsaires",
    category: "games",
    previewVideo: "assets/projetos/tac/preview.mp4",
    title: "The Arcanum Corsaires",
    summary: {
      pt: "Metroidvania 2D com combate baseado em reações elementais e escolhas estratégicas.",
      en: "A 2D Metroidvania with strategic combat built around elemental reactions.",
    },
    description: {
      pt: "Metroidvania 2D de ação e exploração, desenvolvido na Godot. O jogo apresenta cinco regiões interconectadas, chefes e habilidades baseadas em elementos mágicos. Idealizei o projeto e liderei o Game Design, planejando o mapa, a progressão e as mecânicas.",
      en: "A 2D action and exploration Metroidvania game developed in Godot. The game features five interconnected regions, bosses, and magic-based abilities. I conceptualized the project and led the Game Design, planning the map, progression, and mechanics.",
    },
    cover: "assets/projetos/tac/icon.jpeg",
    links: [
      {
        kind: "github",
        url: "https://github.com/Night-22/projeto_gg",
        label: { pt: "Ver no GitHub", en: "View on GitHub" },
      },
      {
        kind: "itch",
        url: "https://mathkkj.itch.io/the-arcane-corsaires",
        label: { pt: "Jogar no itch.io", en: "Play on itch.io" },
      },
    ],
    tags: [
      sameText("Godot Engine"),
      sameText("Game Design"),
      sameText("Level Design"),
      sameText("Gameplay Programming"),
      sameText("Metroidvania"),
    ],
    gallery: [
      {
        type: "image",
        src: "assets/projetos/tac/menu.png",
        alt: "the arcanum Corsaires - imagem 01",
        caption: { pt: "Imagem do Menu inicial.", en: "Initial menu screenshot." },
      },
      {
        type: "image",
        src: "assets/projetos/tac/tutorial.png",
        alt: "the arcanum Corsaires - imagem 02",
        caption: { pt: "Imagem do Tutorial.", en: "Tutorial screenshot." },
      },
      {
        type: "image",
        src: "assets/projetos/tac/zona_grama.png",
        alt: "the arcanum Corsaires - imagem 03",
        caption: { pt: "Imagem da Zona de Grama e a feature de pendurar nos cipós.", en: "Screenshot of the Grass Zone and the swing feature." },
      },
      {
        type: "image",
        src: "assets/projetos/tac/zona_fogo.png",
        alt: "the arcanum Corsaires - imagem 04",
        caption: { pt: "Imagem da Zona de Fogo quando você fica muito tempo sem se resfriar na água.", en: "Screenshot of the Fire Zone when you stay too long without cooling down in the water." },
      },
      {
        type: "image",
        src: "assets/projetos/tac/boss_raio.png",
        alt: "the arcanum Corsaires - imagem 05",
        caption: { pt: "Imagem da Rebecca, a mestra dos raios, um boss do jogo.", en: "Screenshot of Rebecca, the lightning master, a boss in the game." },
      },
    ],
    github: { owner: "Night-22", repo: "projeto_gg" },
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

/** Projetos de uma categoria, na ordem em que aparecem no site. */
export function projectsOfCategory(categoryId: string): Project[] {
  return projects.filter((p) => p.category === categoryId);
}

/**
 * Numero exibido do projeto (01, 02, 03...), calculado pela posicao dele
 * dentro da propria categoria. Assim, reordenar ou adicionar projetos
 * nao exige renumerar nada na mao.
 */
export function projectNumber(project: Project): string {
  const index = projectsOfCategory(project.category).findIndex((p) => p.id === project.id);
  return String(Math.max(index, 0) + 1).padStart(2, "0");
}
