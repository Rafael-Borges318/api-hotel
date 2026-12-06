import type { Hospede } from "../../domain/entities/Hospede.js";
import { NaoEncontradoError } from "../../domain/errors/NaoEncontradoError.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

export class BuscarHospede {
  constructor(private readonly repositorio: HospedeRepository) {}

  async executar(id: string): Promise<Hospede> {
    const hospede = await this.repositorio.buscarPorId(id);
    if (!hospede) {
      throw new NaoEncontradoError("Hóspede não encontrado");
    }
    return hospede;
  }
}
