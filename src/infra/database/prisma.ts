import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../../generated/prisma/client.js";

let instancia: PrismaClient | undefined;

export function obterPrisma(databaseUrl: string | undefined): PrismaClient {
  if (!instancia) {
    if (!databaseUrl) {
      throw new Error("DATABASE_URL é obrigatória quando REPOSITORIO=prisma");
    }
    mkdirSync(dirname(databaseUrl.replace(/^file:/, "")), { recursive: true });
    instancia = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: databaseUrl }) });
  }
  return instancia;
}
