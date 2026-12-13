import express, { Router } from "express";
import { readDownloads } from "../services/downloads.js";

export const downloadsRouter = Router();

downloadsRouter.get("/", async (_req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    res.json(await readDownloads());
  } catch (err) {
    next(err);
  }
});
