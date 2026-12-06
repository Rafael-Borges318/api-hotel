import { criarApp } from "./app.js";
import { AtualizarHospede } from "./application/use-cases/AtualizarHospede.js";
import { BuscarHospede } from "./application/use-cases/BuscarHospede.js";
import { CriarHospede } from "./application/use-cases/CriarHospede.js";
import { ListarHospedes } from "./application/use-cases/ListarHospedes.js";
import { RemoverHospede } from "./application/use-cases/RemoverHospede.js";
import { lerEnv } from "./config/env.js";
import type { HospedeRepository } from "./domain/repositories/HospedeRepository.js";
import { HospedeController } from "./http/controllers/HospedeController.js";
import { HospedeRepositoryEmMemoria } from "./infra/database/HospedeRepositoryEmMemoria.js";

const env = lerEnv();

async function criarRepositorio(): Promise<HospedeRepository> {
  if (env.repositorio === "prisma") {
    const { obterPrisma } = await import("./infra/database/prisma.js");
    const { HospedeRepositoryPrisma } = await import("./infra/database/HospedeRepositoryPrisma.js");
    return new HospedeRepositoryPrisma(obterPrisma(env.databaseUrl));
  }
  return new HospedeRepositoryEmMemoria();
}

const repositorio = await criarRepositorio();
const hospedeController = new HospedeController({
  criarHospede: new CriarHospede(repositorio),
  listarHospedes: new ListarHospedes(repositorio),
  buscarHospede: new BuscarHospede(repositorio),
  atualizarHospede: new AtualizarHospede(repositorio),
  removerHospede: new RemoverHospede(repositorio),
});

criarApp({ hospedeController }).listen(env.port, () => {
  console.log(`API rodando em http://localhost:${env.port} (repositório: ${env.repositorio})`);
});
