import type { GithubRepo } from "@portifolio/shared";

export interface GithubCommits {
  total: number | string;
  chart: { labels: string[]; values: number[] };
}

interface GithubCommitItem {
  commit?: { author?: { date?: string }; committer?: { date?: string } };
}

const cache = new Map<string, { at: number; data: GithubCommits }>();
const TTL_MS = 60 * 60 * 1000;

function headers(): Record<string, string> {
  const h: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

export function groupCommitsByMonth(commits: GithubCommitItem[], locale = "pt-BR") {
  const counts = new Map<string, number>();
  for (const item of commits) {
    const raw = item.commit?.author?.date ?? item.commit?.committer?.date;
    if (!raw) continue;
    const d = new Date(raw);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const keys = [...counts.keys()].sort();
  const fmt = new Intl.DateTimeFormat(locale, { month: "short", year: "2-digit" });
  return {
    labels: keys.map((key) => {
      const [y, m] = key.split("-").map(Number);
      return fmt.format(new Date(y, m - 1, 1));
    }),
    values: keys.map((k) => counts.get(k) ?? 0),
  };
}

export async function fetchGithubCommits(repo: GithubRepo, locale = "pt-BR"): Promise<GithubCommits> {
  const key = `${repo.owner}/${repo.repo}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.data;

  const base = `https://api.github.com/repos/${repo.owner}/${repo.repo}`;
  const res = await fetch(`${base}/commits?per_page=100`, { headers: headers() });
  if (!res.ok) throw new Error(`GitHub API ${res.status} em ${key}`);
  const commits = (await res.json()) as GithubCommitItem[];

  let total: number | string;
  if (commits.length === 0) {
    total = 0;
  } else {
    const link = res.headers.get("Link") ?? "";
    const last = link.match(/<([^>]+)>;\s*rel="?last"?/)?.[1];
    const lastPage = last ? Number(new URL(last).searchParams.get("page") ?? 1) : 1;
    if (lastPage > 1) {
      const finalRes = await fetch(`${base}/commits?per_page=100&page=${lastPage}`, { headers: headers() });
      if (!finalRes.ok) throw new Error(`GitHub API ${finalRes.status} em ${key}`);
      const finalCommits = (await finalRes.json()) as unknown[];
      total = (lastPage - 1) * 100 + finalCommits.length;
    } else {
      total = commits.length === 100 ? "100+" : commits.length;
    }
  }

  const data: GithubCommits = { total, chart: groupCommitsByMonth(commits, locale) };
  cache.set(key, { at: Date.now(), data });
  return data;
}
