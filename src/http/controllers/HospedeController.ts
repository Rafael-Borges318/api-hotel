import type { Request, Response } from "express";
import type { CriarHospede } from "../../application/use-cases/CriarHospede.js";

export class HospedeController {
  constructor(private readonly criarHospede: CriarHospede) {}

  criar = async (req: Request, res: Response): Promise<void> => {
    const { nome, cpf, idade } = req.body ?? {};

    if (typeof nome !== "string" || typeof cpf !== "string" || typeof idade !== "number") {
      res.status(400).json({ erro: "Envie nome (texto), cpf (texto) e idade (número)" });
      return;
    }

    try {
      const hospede = await this.criarHospede.executar({ nome, cpf, idade });
      res.status(201).json(hospede);
    } catch (erro) {
      const mensagem = erro instanceof Error ? erro.message : "Erro inesperado";
      res.status(400).json({ erro: mensagem });
    }
  };
}
