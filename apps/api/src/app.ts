
import cors from "cors";
import express from "express";
import { projectsRouter } from "./routes/projects.js";
import { downloadsRouter } from "./routes/downloads.js";

export const app = express();

app.use(
  cors({
    origin:
      process.env.CORS_ORIGIN?.split(",") ?? [
        "http://localhost:5173",
        "http://localhost:8081",
      ],
  }),
);

app.use(express.json());

app.get(
  "/api/health",
  (_req: express.Request, res: express.Response) => {
    res.json({
      ok: true,
      service: "portifolio-api",
      uptime: process.uptime(),
    });
  },
);

// Rotas da API
app.use("/api/projects", projectsRouter);
app.use("/api/downloads", downloadsRouter);

// Rota não encontrada
app.use(
  (_req: express.Request, res: express.Response) => {
    res.status(404).json({ error: "Rota não encontrada" });
  },
);

// Tratamento de erros
app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(err);
    res.status(500).json({ error: "Erro interno" });
  },
);
