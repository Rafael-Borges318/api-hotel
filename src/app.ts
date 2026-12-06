import express from "express";
import type { Express } from "express";
import type { HospedeController } from "./http/controllers/HospedeController.js";
import { tratarErros } from "./http/middlewares/tratarErros.js";
import { criarHospedeRoutes } from "./http/routes/hospedeRoutes.js";

export function criarApp(dependencias: { hospedeController: HospedeController }): Express {
  const app = express();
  app.use(express.json());

  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.use(criarHospedeRoutes(dependencias.hospedeController));
  app.use(tratarErros);

  return app;
}
