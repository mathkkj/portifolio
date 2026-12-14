import type { Locale, Project, ProjectStats } from "@portifolio/shared";
import { assetUrl } from "../utils/assetUrl";

const API_BASE: string | null =
  import.meta.env.VITE_API_URL?.replace(/\/+$/, "") || null; const CACHE_TTL_MS = 60 * 60 * 1000;

interface CachedGithub {
  total: number | string;
  chart: { labels: string[]; values: number[] };
}

function groupCommits(commits: unknown[], locale: Locale) {
  const counts = new Map<string, number>();
  for (const item of commits as Array<{ commit?: { author?: { date?: string }; committer?: { date?: string } } }>) {
    const raw = item.commit?.author?.date ?? item.commit?.committer?.date;
    if (!raw) continue;
    const d = new Date(raw);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const keys = [...counts.keys()].sort();
  const fmt = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "pt-BR", { month: "short", year: "2-digit" });
  return {
    labels: keys.map((k) => {
      const [y, m] = k.split("-").map(Number);
      return fmt.format(new Date(y, m - 1, 1));
    }),
    values: keys.map((k) => counts.get(k) ?? 0),
  };
}

/** fallback estatico (GitHub Pages): GitHub API direto + cache em localStorage */
async function fetchGithubDirect(project: Project, locale: Locale): Promise<CachedGithub | null> {
  if (!project.github) return null;
  try {
    const raw = localStorage.getItem(`github-${project.id}`);
    if (raw) {
      const cache = JSON.parse(raw) as { tempo: number; dados: CachedGithub };
      if (Date.now() - cache.tempo < CACHE_TTL_MS) return cache.dados;
    }
  } catch {
    /* continua sem cache */
  }
  try {
    const base = `https://api.github.com/repos/${project.github.owner}/${project.github.repo}`;
    const res = await fetch(`${base}/commits?per_page=100`, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return null;
    const commits = (await res.json()) as unknown[];
    let total: number | string = commits.length === 100 ? "100+" : commits.length;
    const last = res.headers.get("Link")?.match(/<([^>]+)>;\s*rel="?last"?/)?.[1];
    const lastPage = last ? Number(new URL(last).searchParams.get("page") ?? 1) : 1;
    if (lastPage > 1) {
      const r2 = await fetch(`${base}/commits?per_page=100&page=${lastPage}`, { headers: { Accept: "application/vnd.github+json" } });
      if (r2.ok) total = (lastPage - 1) * 100 + ((await r2.json()) as unknown[]).length;
    }
    const dados: CachedGithub = { total, chart: groupCommits(commits, locale) };
    try {
      localStorage.setItem(`github-${project.id}`, JSON.stringify({ tempo: Date.now(), dados }));
    } catch {
      /* cache opcional */
    }
    return dados;
  } catch {
    return null;
  }
}

async function fetchDownloadsFallback(): Promise<Record<string, number | null>> {
  try {
    const res = await fetch(`${assetUrl("dados/estatisticas.json")}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return {};
    const data = (await res.json()) as { downloads?: Record<string, number | null> };
    return data.downloads ?? {};
  } catch {
    return {};
  }
}

/**
 * Estatisticas do projeto: tenta a API do back-end (/api/projects/:id/stats);
 * se ela nao existir (deploy estatico), cai para GitHub direto + json local.
 */

export async function fetchProjectStats(
  project: Project,
  locale: Locale
): Promise<ProjectStats> {
  let apiStats: ProjectStats | null = null;

  // Tenta a API externa somente quando configurada.
  if (API_BASE) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    try {
      const res = await fetch(
        `${API_BASE}/projects/${project.id}/stats?lang=${locale}`,
        { signal: controller.signal }
      );

      if (res.ok) {
        apiStats = (await res.json()) as ProjectStats;
      }
    } catch (error) {
      console.warn("[ProjectStats] API indisponível:", error);
    } finally {
      clearTimeout(timer);
    }
  }

  // Verifica se a API realmente retornou um gráfico utilizável.
  const hasChart =
    Array.isArray(apiStats?.chart?.labels) &&
    apiStats.chart.labels.length > 0 &&
    Array.isArray(apiStats.chart.values) &&
    apiStats.chart.values.length > 0 &&
    apiStats.chart.labels.length === apiStats.chart.values.length;

  // Busca commits diretamente no GitHub quando necessário.
  const [github, downloads]: [CachedGithub | null, Record<string, number | null>] =
    await Promise.all([
      project.github && !hasChart
        ? fetchGithubDirect(project, locale)
        : Promise.resolve(null),

      apiStats?.downloads == null
        ? fetchDownloadsFallback()
        : Promise.resolve({} as Record<string, number | null>),
    ]);

  return {
    id: project.id,

    commits:
      apiStats?.commits ??
      github?.total ??
      null,

    downloads:
      apiStats?.downloads ??
      downloads[project.id] ??
      null,

    chart: hasChart
      ? apiStats!.chart
      : github?.chart ?? null,
  };
}