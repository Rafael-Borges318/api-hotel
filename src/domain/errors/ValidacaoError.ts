export class ValidacaoError extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ValidacaoError";
  }
}
