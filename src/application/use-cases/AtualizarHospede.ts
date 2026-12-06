import type { DadosHospede, Hospede } from "../../domain/entities/Hospede.js";
import { ConflitoError } from "../../domain/errors/ConflitoError.js";
import { NaoEncontradoError } from "../../domain/errors/NaoEncontradoError.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

export class AtualizarHospede {
  constructor(private readonly repositorio: HospedeRepository) {}

  async executar(id: string, dados: DadosHospede): Promise<Hospede> {
    const existente = await this.repositorio.buscarPorId(id);
    if (!existente) {
      throw new NaoEncontradoError("Hóspede não encontrado");
    }

    const atualizado = existente.atualizar(dados);

    const comMesmoCpf = await this.repositorio.buscarPorCpf(atualizado.cpf);
    if (comMesmoCpf && comMesmoCpf.id !== id) {
      throw new ConflitoError("CPF já cadastrado");
    }

    await this.repositorio.salvar(atualizado);
    return atualizado;
  }
}
