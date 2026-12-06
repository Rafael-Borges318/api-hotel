import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { AtualizarHospede } from "../src/application/use-cases/AtualizarHospede.js";
import { BuscarHospede } from "../src/application/use-cases/BuscarHospede.js";
import { CriarHospede } from "../src/application/use-cases/CriarHospede.js";
import { RemoverHospede } from "../src/application/use-cases/RemoverHospede.js";
import { ConflitoError } from "../src/domain/errors/ConflitoError.js";
import { NaoEncontradoError } from "../src/domain/errors/NaoEncontradoError.js";
import { ValidacaoError } from "../src/domain/errors/ValidacaoError.js";
import { HospedeRepositoryEmMemoria } from "../src/infra/database/HospedeRepositoryEmMemoria.js";

const CPF_A = "529.982.247-25";
const CPF_B = "111.444.777-35";

describe("casos de uso de hóspede", () => {
  let repositorio: HospedeRepositoryEmMemoria;
  let criar: CriarHospede;

  beforeEach(() => {
    repositorio = new HospedeRepositoryEmMemoria();
    criar = new CriarHospede(repositorio);
  });

  it("cria um hóspede e normaliza o CPF", async () => {
    const hospede = await criar.executar({ nome: " Ana Souza ", cpf: CPF_A, idade: 30 });

    assert.equal(hospede.nome, "Ana Souza");
    assert.equal(hospede.cpf, "52998224725");
    assert.equal((await repositorio.listar()).length, 1);
  });

  it("rejeita dados inválidos com ValidacaoError", async () => {
    await assert.rejects(criar.executar({ nome: "Ana", cpf: "123", idade: 30 }), ValidacaoError);
  });

  it("rejeita CPF duplicado com ConflitoError", async () => {
    await criar.executar({ nome: "Ana Souza", cpf: CPF_A, idade: 30 });

    await assert.rejects(criar.executar({ nome: "Outra Pessoa", cpf: CPF_A, idade: 41 }), ConflitoError);
  });

  it("buscar hóspede inexistente lança NaoEncontradoError", async () => {
    await assert.rejects(new BuscarHospede(repositorio).executar("nao-existe"), NaoEncontradoError);
  });

  it("atualiza um hóspede mantendo id e criadoEm", async () => {
    const original = await criar.executar({ nome: "Ana Souza", cpf: CPF_A, idade: 30 });

    const atualizado = await new AtualizarHospede(repositorio).executar(original.id, {
      nome: "Ana Lima",
      cpf: CPF_A,
      idade: 31,
    });

    assert.equal(atualizado.id, original.id);
    assert.equal(atualizado.criadoEm.getTime(), original.criadoEm.getTime());
    assert.equal(atualizado.nome, "Ana Lima");
    assert.equal(atualizado.idade, 31);
    assert.equal((await repositorio.buscarPorId(original.id))?.nome, "Ana Lima");
  });

  it("atualizar hóspede inexistente lança NaoEncontradoError", async () => {
    await assert.rejects(
      new AtualizarHospede(repositorio).executar("nao-existe", { nome: "Ana Souza", cpf: CPF_A, idade: 30 }),
      NaoEncontradoError,
    );
  });

  it("atualizar para o CPF de outro hóspede lança ConflitoError", async () => {
    await criar.executar({ nome: "Ana Souza", cpf: CPF_A, idade: 30 });
    const segundo = await criar.executar({ nome: "Bruno Lima", cpf: CPF_B, idade: 40 });

    await assert.rejects(
      new AtualizarHospede(repositorio).executar(segundo.id, { nome: "Bruno Lima", cpf: CPF_A, idade: 40 }),
      ConflitoError,
    );
  });

  it("remove um hóspede", async () => {
    const hospede = await criar.executar({ nome: "Ana Souza", cpf: CPF_A, idade: 30 });

    await new RemoverHospede(repositorio).executar(hospede.id);

    assert.equal(await repositorio.buscarPorId(hospede.id), null);
  });

  it("remover hóspede inexistente lança NaoEncontradoError", async () => {
    await assert.rejects(new RemoverHospede(repositorio).executar("nao-existe"), NaoEncontradoError);
  });
});
