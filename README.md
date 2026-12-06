# api-hotel

API REST de cadastro de hóspedes de hotel, feita para treinar arquitetura em camadas com Node 24, TypeScript, Express 5 e Prisma (SQLite).

## Estrutura de pastas

`src/domain` guarda as regras de negócio (entidades, erros, validadores e interfaces de repositório), `src/application` os casos de uso, `src/infra` as implementações de persistência (memória e Prisma), `src/http` controllers, rotas e middlewares, `src/config` a leitura de variáveis de ambiente, e só `src/server.ts` conhece todas as camadas e monta as peças (a dependência sempre aponta para dentro).

## Como rodar

```bash
npm install
cp .env.example .env     # opcional: sem .env usa PORT=3333 e REPOSITORIO=memoria
npm run dev              # desenvolvimento
npm run build && npm start
npm test
```

## Variáveis de ambiente

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `PORT` | `3333` | Porta HTTP |
| `REPOSITORIO` | `memoria` | `memoria` ou `prisma` |
| `DATABASE_URL` | — | Obrigatória com `REPOSITORIO=prisma` |

## Endpoints

| Método | Rota | Sucesso |
| --- | --- | --- |
| GET | `/health` | 200 |
| POST | `/hospedes` | 201 |
| GET | `/hospedes` | 200 |
| GET | `/hospedes/:id` | 200 |
| PUT | `/hospedes/:id` | 200 |
| DELETE | `/hospedes/:id` | 204 |

Corpo do POST/PUT: `{ "nome": "Ana Souza", "cpf": "529.982.247-25", "idade": 30 }`.
Erros: 400 (validação), 404 (não encontrado), 409 (CPF já cadastrado), 500 (erro interno).

## Banco de dados (SQLite + Prisma)

O banco é um arquivo local em `data/hotel.db` (pasta ignorada pelo git). Com `DATABASE_URL="file:./data/hotel.db"` no `.env`:

```bash
npm run prisma:migrate   # aplica as migrações existentes
# e então, no .env: REPOSITORIO=prisma
```

O cliente Prisma é gerado em `src/generated/` (ignorado pelo git) no `npm install` ou com `npm run prisma:generate`. Para criar novas migrações em desenvolvimento: `npx prisma migrate dev --name <nome>`.
