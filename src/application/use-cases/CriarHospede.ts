import { Hospede } from "../../domain/entities/Hospede.js";
import type { DadosHospede } from "../../domain/entities/Hospede.js";
import { ConflitoError } from "../../domain/errors/ConflitoError.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

export class CriarHospede {
  constructor(private readonly repositorio: HospedeRepository) {}

  async executar(dados: DadosHospede): Promise<Hospede> {
    const hospede = Hospede.criar(dados);

    const existente = await this.repositorio.buscarPorCpf(hospede.cpf);
    if (existente) {
      throw new ConflitoError("CPF já cadastrado");
    }

    await this.repositorio.salvar(hospede);
    return hospede;
  }
}
