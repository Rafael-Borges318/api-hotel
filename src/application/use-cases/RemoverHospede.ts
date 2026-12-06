import { NaoEncontradoError } from "../../domain/errors/NaoEncontradoError.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

export class RemoverHospede {
  constructor(private readonly repositorio: HospedeRepository) {}

  async executar(id: string): Promise<void> {
    const existente = await this.repositorio.buscarPorId(id);
    if (!existente) {
      throw new NaoEncontradoError("Hóspede não encontrado");
    }
    await this.repositorio.remover(id);
  }
}
