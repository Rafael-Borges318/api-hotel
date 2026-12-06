import express from "express";
import { CriarHospede } from "./application/use-cases/CriarHospede.js";
import { HospedeRepositoryEmMemoria } from "./infra/database/HospedeRepositoryEmMemoria.js";
import { HospedeController } from "./http/controllers/HospedeController.js";
import { criarHospedeRoutes } from "./http/routes/hospedeRoutes.js";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const repositorio = new HospedeRepositoryEmMemoria();
const controller = new HospedeController(new CriarHospede(repositorio));
app.use(criarHospedeRoutes(controller));

app.listen(3333, () => {
  console.log("API rodando em http://localhost:3333");
});