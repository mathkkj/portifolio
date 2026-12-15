import type { ContactLink, OrbitIcon, SkillGroup } from "./types.js";
import { sameText } from "./types.js";

export const contactLinks: ContactLink[] = [
  { numero: "01", type: "Email", label: "matheuscabralr@gmail.com", href: "mailto:matheuscabralr@gmail.com" },
  { numero: "02", type: "LinkedIn", label: "Matheus Cabral", href: "https://www.linkedin.com/in/matheus-cabral-2a4a52412/", external: true },
  { numero: "03", type: "Telefone", label: "+55 (21) 98542-3938", href: "tel:+5521985423938" },
  { numero: "04", type: "itch.io", label: "mathkkj.itch.io", href: "https://mathkkj.itch.io/", external: true },
  { numero: "05", type: "GitHub", label: "github.com/mathkkj", href: "https://github.com/mathkkj", external: true },
];

export const skillGroups: SkillGroup[] = [
  {
    numero: "01",
    title: { pt: "Habilidades Técnicas", en: "Hard Skills" },
    items: [
      { pt: "Programação de Jogos", en: "Game Programming" },
      { pt: "Sistemas de Gameplay", en: "Gameplay Systems" },
      { pt: "Design de Jogos", en: "Game Design" },
      { pt: "Design de Níveis", en: "Level Design" },
      sameText("GDScript"),
      sameText("JavaScript"),
      sameText("HTML & CSS"),
      sameText("Node.js & Express"),
      sameText("React & TypeScript"),
      { pt: "Desenvolvimento Web", en: "Web Development" },
      { pt: "Edição de Vídeo", en: "Video Editing" },
    ],
  },
  {
    numero: "02",
    title: { pt: "Habilidades Interpessoais", en: "Soft Skills" },
    items: [
      { pt: "Liderança de Projetos", en: "Project Leadership" },
      { pt: "Coordenação de Equipes", en: "Team Coordination" },
      { pt: "Colaboração Interdisciplinar", en: "Interdisciplinary Collaboration" },
      { pt: "Resolução Criativa de Problemas", en: "Creative Problem-Solving" },
      { pt: "Planejamento de Projetos", en: "Project Planning" },
      { pt: "Comunicação Técnica", en: "Technical Communication" },
      { pt: "Organização", en: "Organization" },
    ],
  },
  {
    numero: "03",
    title: { pt: "Ferramentas", en: "Tools" },
    tools: true,
    items: [
      sameText("Godot Engine"),
      sameText("Construct"),
      sameText("Git"),
      sameText("GitHub"),
      sameText("VS Code"),
      sameText("npm"),
      sameText("Vite"),
      sameText("Vercel & Netlify"),
      sameText("Fedora Linux"),
    ],
  },
];

/** icones orbitais dos personagens (migrado de scripts/orbit_icons.js) */
export const orbitIcons: OrbitIcon[] = [
  { nome: "GitHub", icone: "simple-icons:github", cor: "181717", fundo: true },
  { nome: "Git", icone: "simple-icons:git", cor: "F05032" },
  { nome: "HTML", icone: "simple-icons:html5", cor: "E34F26" },
  { nome: "CSS", icone: "simple-icons:css", cor: "663399" },
  { nome: "JavaScript", icone: "simple-icons:javascript", cor: "F7DF1E" },
  { nome: "TypeScript", icone: "simple-icons:typescript", cor: "3178C6" },
  { nome: "Python", icone: "simple-icons:python", cor: "FFD43B" },
  { nome: "React", icone: "simple-icons:react", cor: "61DAFB" },
  { nome: "Node.js", icone: "simple-icons:nodedotjs", cor: "5FA04E" },
  { nome: "Express", icone: "simple-icons:express", cor: "000000", fundo: true },
  { nome: "PostgreSQL", icone: "simple-icons:postgresql", cor: "4169E1" },
  { nome: "Supabase", icone: "simple-icons:supabase", cor: "3FCF8E" },
  { nome: "JSON", icone: "simple-icons:json", cor: "000000", fundo: true },
  { nome: "Godot", icone: "simple-icons:godotengine", cor: "478CBF" },
  { nome: "itch.io", icone: "simple-icons:itchdotio", cor: "FA5C5C" },
  { nome: "Expo Snack", icone: "simple-icons:expo", cor: "000020", fundo: true },
  { nome: "Construct 2", icone: "mdi:gamepad-variant", cor: "FFFFFF" },
  { nome: "Linux", icone: "simple-icons:linux", cor: "000000", fundo: true },
];
