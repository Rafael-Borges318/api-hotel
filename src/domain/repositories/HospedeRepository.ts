import type { Hash } from "node:crypto";
import { Hospede } from "../entities/Hospede.js";

export interface HospedeRepository {
  salvar(hospede: Hospede): Promise<void>;
  buscarPorId(id: string): Promise<Hospede | null>;
  buscarPorCpf(cpf: string): Promise<Hospede | null>;
  listar(): Promise<Hospede[]>;
  remover(id: string): Promise<void>;
}