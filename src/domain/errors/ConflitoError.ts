export class ConflitoError extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ConflitoError";
  }
}
