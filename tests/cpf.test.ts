import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cpfValido } from "../src/domain/validators/cpf.js";

describe("cpfValido", () => {
  it("aceita CPF válido sem pontuação", () => {
    assert.equal(cpfValido("52998224725"), true);
  });

  it("aceita CPF válido com pontuação", () => {
    assert.equal(cpfValido("529.982.247-25"), true);
  });

  it("rejeita dígito verificador errado", () => {
    assert.equal(cpfValido("52998224726"), false);
  });

  it("rejeita todos os dígitos iguais", () => {
    assert.equal(cpfValido("11111111111"), false);
  });

  it("rejeita tamanho errado", () => {
    assert.equal(cpfValido("5299822472"), false);
    assert.equal(cpfValido("529982247250"), false);
  });
});
