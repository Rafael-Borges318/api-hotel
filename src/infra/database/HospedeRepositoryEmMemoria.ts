import { Hospede } from "../../domain/entities/Hospede.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";

export class HospedeRepositoryEmMemoria implements HospedeRepository {
  private hospedes = new Map<string, Hospede>();

  async salvar(hospede: Hospede): Promise<void> {
    this.hospedes.set(hospede.id, hospede);
  }

  async buscarPorId(id: string): Promise<Hospede | null> {
    return this.hospedes.get(id) ?? null;
  }

  async buscarPorCpf(cpf: string): Promise<Hospede | null> {
    return [...this.hospedes.values()].find((h) => h.cpf === cpf) ?? null;
  }

  async listar(): Promise<Hospede[]> {
    return [...this.hospedes.values()];
  }

  async remover(id: string): Promise<void> {
    this.hospedes.delete(id);
  }
}