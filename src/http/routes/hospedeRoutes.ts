import { Router } from "express";
import type { HospedeController } from "../controllers/HospedeController.js";

export function criarHospedeRoutes(controller: HospedeController): Router {
  const router = Router();
  router.post("/hospedes", controller.criar);
  return router;
}
