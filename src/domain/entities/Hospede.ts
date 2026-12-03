import { cpfValido } from "../validators/cpf.js";

export class Hospede {
  private constructor(
    public readonly id: string,
    public readonly nome: string,
    public readonly cpf: string,
    public readonly idade: number,
    public readonly criadoEm: Date,
  ) {}

  static criar(dados: { nome: string; cpf: string; idade: number }): Hospede {
    const nome = dados.nome.trim();

    if (nome.length < 2) {
      throw new Error("Nome é obrigatório");
    }
    if (!cpfValido(dados.cpf)) {
      throw new Error("CPF inválido");
    }
    if (!Number.isInteger(dados.idade) || dados.idade <= 0) {
      throw new Error("Idade deve ser um número inteiro positivo");
    }

    return new Hospede(
      crypto.randomUUID(),
      nome,
      dados.cpf.replace(/\D/g, ""),
      dados.idade,
      new Date(),
    );
  }
}