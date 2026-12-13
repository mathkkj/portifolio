import type { Project } from "./types.js";
import { sameText } from "./types.js";

/**
 * Catalogo unico de projetos.
 * Migrado do index.html (cards/dialogs) + scripts/projetos.js (github).
 * Adicionar um projeto = adicionar um item aqui (web, mobile e API leem daqui).
 */
export const projects: Project[] = [
  {
    id: "rogue-nave",
    numero: "01",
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
    numero: "02",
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
    ],
    github: null,
  },
  {
    id: "thirty-seconds",
    numero: "03",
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
    id: "distortia",
    numero: "04",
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
    id: "the-arcanum-corsaires",
    numero: "05",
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
        src: "assets/projetos/tac/icon.jpeg",
        alt: "the arcanum Corsaires - imagem 01",
        caption: { pt: "Imagem do projeto.", en: "Project image." },
      },
    ],
    github: { owner: "Night-22", repo: "projeto_gg" },
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
