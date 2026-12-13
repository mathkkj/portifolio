import express, { Router } from "express";
import { getProject, projects } from "@portifolio/shared";
import type { ProjectStats } from "@portifolio/shared";
import { readDownloads } from "../services/downloads.js";
import { fetchGithubCommits } from "../services/github.js";

export const projectsRouter = Router();

projectsRouter.get("/", (_req: express.Request, res: express.Response) => {
  res.json(projects);
});

projectsRouter.get("/:id", (req: express.Request, res: express.Response) => {
  const project = getProject(req.params.id);
  if (!project) return res.status(404).json({ error: "Projeto não encontrado" });
  return res.json(project);
});

projectsRouter.get("/:id/stats", async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const project = getProject(req.params.id);
    if (!project) return res.status(404).json({ error: "Projeto não encontrado" });

    const locale = req.query.lang === "en" ? "en-US" : "pt-BR";
    const [downloadsFile, github] = await Promise.all([
      readDownloads(),
      project.github
        ? fetchGithubCommits(project.github, locale).catch(() => null)
        : Promise.resolve(null),
    ]);

    const stats: ProjectStats = {
      id: project.id,
      commits: github ? github.total : null,
      downloads: downloadsFile.downloads[project.id] ?? null,
      chart: github ? github.chart : null,
    };
    return res.json(stats);
  } catch (err) {
    return next(err);
  }
});
