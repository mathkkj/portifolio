import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // caminhos relativos: funciona no GitHub Pages (/portifolio/), na Vercel (raiz) e local
  base: "./",
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // dev: /api -> Express (apps/api). Em producao estatica, o front usa fallback.
      "/api": "http://localhost:3333",
    },
  },
});
