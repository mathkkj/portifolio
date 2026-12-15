export type Locale = "pt" | "en";

export interface LocalizedText {
  pt: string;
  en: string;
}

/**
 * Origem do link (define o icone exibido no site):
 * - "github": repositorio no GitHub;
 * - "itch": pagina do jogo no itch.io;
 * - "web": site publicado do projeto (icone de globo, mdi:web).
 * Para projetos web, crie o link com kind "web" e a url do site.
 */
export type ProjectLinkKind = "github" | "itch" | "web";

export interface ProjectLink {
  kind: ProjectLinkKind;
  url: string;
  label: LocalizedText;
}

export interface ProjectMedia {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: LocalizedText;
}

export interface GithubRepo {
  owner: string;
  repo: string;
}

export interface Project {
  /** id usado nas estatísticas (dados/estatisticas.json) e na API */
  itchEmbedUrl?: string;
  id: string;
  /** categoria do projeto — deve existir em projectCategories (projects.ts) */
  category: string;
  title: string;
  summary: LocalizedText;
  description: LocalizedText;
  cover: string;
  /** vídeo de preview no card (hover); undefined = sem preview */
  previewVideo?: string;
  links: ProjectLink[];
  tags: LocalizedText[];
  gallery: ProjectMedia[];
  github: GithubRepo | null;
  
}

export interface ProjectCategory {
  /** id usado no campo category dos projetos (ex.: "games", "sites") */
  id: string;
  /** rotulo da secao no site (ex.: "PORTFÓLIO / 01") */
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ContactLink {
  numero: string;
  type: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface SkillGroup {
  numero: string;
  title: LocalizedText;
  items: LocalizedText[];
  tools?: boolean;
}

export interface OrbitIcon {
  nome: string;
  icone: string;
  cor: string;
  fundo?: boolean;
}

export interface ProjectStats {
  id: string;
  /** total de commits ou null quando nao ha repo/sem dados */
  commits: number | string | null;
  /** downloads no itch.io ou null */
  downloads: number | null;
  chart: { labels: string[]; values: number[] } | null;
}

export function text(locale: Locale, value: LocalizedText): string {
  return value[locale];
}

export function sameText(value: string): LocalizedText {
  return { pt: value, en: value };
}
