import { Hospede } from "../../domain/entities/Hospede.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

type Entrada = { nome: string; cpf: string; idade: number };

export class CriarHospede {
  constructor(private readonly repositorio: HospedeRepository) {}

  async executar(dados: Entrada): Promise<Hospede> {
    const hospede = Hospede.criar(dados);

    const existente = await this.repositorio.buscarPorCpf(hospede.cpf);
    if (existente) {
      throw new Error("CPF já cadastrado");
    }

    await this.repositorio.salvar(hospede);
    return hospede;
  }
}