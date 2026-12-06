export class NaoEncontradoError extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "NaoEncontradoError";
  }
}
