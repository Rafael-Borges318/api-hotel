import type { Request, Response } from "express";
import type { AtualizarHospede } from "../../application/use-cases/AtualizarHospede.js";
import type { BuscarHospede } from "../../application/use-cases/BuscarHospede.js";
import type { CriarHospede } from "../../application/use-cases/CriarHospede.js";
import type { ListarHospedes } from "../../application/use-cases/ListarHospedes.js";
import type { RemoverHospede } from "../../application/use-cases/RemoverHospede.js";
import type { DadosHospede } from "../../domain/entities/Hospede.js";
import { ValidacaoError } from "../../domain/errors/ValidacaoError.js";

function lerCorpo(body: unknown): DadosHospede {
  const { nome, cpf, idade } = (body ?? {}) as Record<string, unknown>;

  if (typeof nome !== "string" || typeof cpf !== "string" || typeof idade !== "number") {
    throw new ValidacaoError("Envie nome (texto), cpf (texto) e idade (número)");
  }
  return { nome, cpf, idade };
}

function idDe(req: Request): string {
  return String(req.params["id"]);
}

export type CasosDeUsoHospede = {
  criarHospede: CriarHospede;
  listarHospedes: ListarHospedes;
  buscarHospede: BuscarHospede;
  atualizarHospede: AtualizarHospede;
  removerHospede: RemoverHospede;
};

export class HospedeController {
  constructor(private readonly casosDeUso: CasosDeUsoHospede) {}

  criar = async (req: Request, res: Response): Promise<void> => {
    const hospede = await this.casosDeUso.criarHospede.executar(lerCorpo(req.body));
    res.status(201).json(hospede);
  };

  listar = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json(await this.casosDeUso.listarHospedes.executar());
  };

  buscar = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json(await this.casosDeUso.buscarHospede.executar(idDe(req)));
  };

  atualizar = async (req: Request, res: Response): Promise<void> => {
    const hospede = await this.casosDeUso.atualizarHospede.executar(
      idDe(req),
      lerCorpo(req.body),
    );
    res.status(200).json(hospede);
  };

  remover = async (req: Request, res: Response): Promise<void> => {
    await this.casosDeUso.removerHospede.executar(idDe(req));
    res.status(204).send();
  };
}
