export type TipoRepositorio = "memoria" | "prisma";

export type Env = {
  port: number;
  databaseUrl: string | undefined;
  repositorio: TipoRepositorio;
};

export function lerEnv(origem: NodeJS.ProcessEnv = process.env): Env {
  const port = origem["PORT"] ? Number(origem["PORT"]) : 3333;
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error("PORT deve ser um número inteiro positivo");
  }

  const repositorio = origem["REPOSITORIO"] ?? "memoria";
  if (repositorio !== "memoria" && repositorio !== "prisma") {
    throw new Error('REPOSITORIO deve ser "memoria" ou "prisma"');
  }

  return { port, databaseUrl: origem["DATABASE_URL"], repositorio };
}
