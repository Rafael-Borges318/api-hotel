import type { Hospede } from "../../domain/entities/Hospede.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

export class ListarHospedes {
  constructor(private readonly repositorio: HospedeRepository) {}

  async executar(): Promise<Hospede[]> {
    return this.repositorio.listar();
  }
}
