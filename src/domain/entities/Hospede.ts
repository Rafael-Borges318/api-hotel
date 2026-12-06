import { ValidacaoError } from "../errors/ValidacaoError.js";
import { cpfValido } from "../validators/cpf.js";

export type DadosHospede = { nome: string; cpf: string; idade: number };
export type DadosHospedeSalvo = DadosHospede & { id: string; criadoEm: Date };

export class Hospede {
  private constructor(
    public readonly id: string,
    public readonly nome: string,
    public readonly cpf: string,
    public readonly idade: number,
    public readonly criadoEm: Date,
  ) {}

  static criar(dados: DadosHospede): Hospede {
    const validados = Hospede.validar(dados);
    return new Hospede(
      crypto.randomUUID(),
      validados.nome,
      validados.cpf,
      validados.idade,
      new Date(),
    );
  }

  static restaurar(dados: DadosHospedeSalvo): Hospede {
    return new Hospede(dados.id, dados.nome, dados.cpf, dados.idade, dados.criadoEm);
  }

  atualizar(dados: DadosHospede): Hospede {
    const validados = Hospede.validar(dados);
    return new Hospede(this.id, validados.nome, validados.cpf, validados.idade, this.criadoEm);
  }

  private static validar(dados: DadosHospede): DadosHospede {
    const nome = dados.nome.trim();

    if (nome.length < 2) {
      throw new ValidacaoError("Nome é obrigatório");
    }
    if (!cpfValido(dados.cpf)) {
      throw new ValidacaoError("CPF inválido");
    }
    if (!Number.isInteger(dados.idade) || dados.idade <= 0) {
      throw new ValidacaoError("Idade deve ser um número inteiro positivo");
    }

    return { nome, cpf: dados.cpf.replace(/\D/g, ""), idade: dados.idade };
  }
}
