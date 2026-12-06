import type { NextFunction, Request, Response } from "express";
import { ConflitoError } from "../../domain/errors/ConflitoError.js";
import { NaoEncontradoError } from "../../domain/errors/NaoEncontradoError.js";
import { ValidacaoError } from "../../domain/errors/ValidacaoError.js";

export function tratarErros(erro: unknown, req: Request, res: Response, next: NextFunction): void {
  if (res.headersSent) {
    next(erro);
    return;
  }

  if (erro instanceof ValidacaoError) {
    res.status(400).json({ erro: erro.message });
  } else if (erro instanceof NaoEncontradoError) {
    res.status(404).json({ erro: erro.message });
  } else if (erro instanceof ConflitoError) {
    res.status(409).json({ erro: erro.message });
  } else if (erro instanceof SyntaxError && "type" in erro && erro.type === "entity.parse.failed") {
    res.status(400).json({ erro: "JSON inválido no corpo da requisição" });
  } else {
    console.error(erro);
    res.status(500).json({ erro: "Erro interno do servidor" });
  }
}
