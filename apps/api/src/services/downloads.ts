import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export interface DownloadsFile {
  updated_at?: string;
  downloads: Record<string, number | null>;
}

const here = dirname(fileURLToPath(import.meta.url));

/** caminhos provaveis do estatisticas.json (dev tsx, build dist, deploy) */
const candidates = [
  process.env.DOWNLOADS_FILE,
  resolve(here, "../../../../apps/web/public/dados/estatisticas.json"),
  resolve(here, "../../../apps/web/public/dados/estatisticas.json"),
  resolve(here, "../../../../public/dados/estatisticas.json"),
  resolve(process.cwd(), "apps/web/public/dados/estatisticas.json"),
  resolve(process.cwd(), "public/dados/estatisticas.json"),
].filter(Boolean) as string[];

let cache: { at: number; data: DownloadsFile } | null = null;
const TTL_MS = 5 * 60 * 1000;

export async function readDownloads(): Promise<DownloadsFile> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;
  const path = candidates.find((p) => existsSync(p));
  if (!path) return { downloads: {} };
  try {
    const parsed = JSON.parse(await readFile(path, "utf8")) as DownloadsFile;
    const data: DownloadsFile = { updated_at: parsed.updated_at, downloads: parsed.downloads ?? {} };
    cache = { at: Date.now(), data };
    return data;
  } catch {
    return { downloads: {} };
  }
}
