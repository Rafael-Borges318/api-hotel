import { Hospede } from "../../domain/entities/Hospede.js";
import type { HospedeRepository } from "../../domain/repositories/HospedeRepository.js";
import type { PrismaClient } from "../../generated/prisma/client.js";

export class HospedeRepositoryPrisma implements HospedeRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async salvar(hospede: Hospede): Promise<void> {
    const dados = {
      nome: hospede.nome,
      cpf: hospede.cpf,
      idade: hospede.idade,
      criadoEm: hospede.criadoEm,
    };
    await this.prisma.hospede.upsert({
      where: { id: hospede.id },
      create: { id: hospede.id, ...dados },
      update: dados,
    });
  }

  async buscarPorId(id: string): Promise<Hospede | null> {
    const linha = await this.prisma.hospede.findUnique({ where: { id } });
    return linha ? Hospede.restaurar(linha) : null;
  }

  async buscarPorCpf(cpf: string): Promise<Hospede | null> {
    const linha = await this.prisma.hospede.findUnique({ where: { cpf } });
    return linha ? Hospede.restaurar(linha) : null;
  }

  async listar(): Promise<Hospede[]> {
    const linhas = await this.prisma.hospede.findMany({ orderBy: { criadoEm: "asc" } });
    return linhas.map((linha) => Hospede.restaurar(linha));
  }

  async remover(id: string): Promise<void> {
    await this.prisma.hospede.deleteMany({ where: { id } });
  }
}
