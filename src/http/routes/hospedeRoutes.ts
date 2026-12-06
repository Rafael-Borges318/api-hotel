import { Router } from "express";
import type { HospedeController } from "../controllers/HospedeController.js";

export function criarHospedeRoutes(controller: HospedeController): Router {
  const router = Router();
  router.post("/hospedes", controller.criar);
  router.get("/hospedes", controller.listar);
  router.get("/hospedes/:id", controller.buscar);
  router.put("/hospedes/:id", controller.atualizar);
  router.delete("/hospedes/:id", controller.remover);
  return router;
}
