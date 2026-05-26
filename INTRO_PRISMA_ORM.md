# Introducao ao Prisma ORM

## O que e Prisma ORM

Prisma ORM e uma ferramenta para trabalhar com banco de dados usando JavaScript ou TypeScript de forma mais simples e segura.

Ele ajuda a modelar tabelas, gerar consultas e controlar mudancas no banco.

## Como o Prisma funciona

No fluxo mais comum, voce trabalha com 3 partes principais:

- `schema.prisma`: define o banco e os models
- `migrate`: cria e aplica mudancas no banco
- `Prisma Client`: permite fazer consultas no codigo

## Schema

O arquivo `schema.prisma` e o ponto central da configuracao.

Nele voce define:

- o banco usado
- os models
- a geracao do client

Exemplo:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model Product {
  id          Int      @id @default(autoincrement())
  name        String
  description String?
  price       Float
  stock       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## Migrate

Migrate e o recurso usado para versionar alteracoes no banco de dados.

Quando voce muda o schema, o Prisma pode gerar uma migration para criar ou atualizar tabelas.

Exemplo:

```bash
npx prisma migrate dev --name init
```

Esse comando:

- compara o schema com o banco
- cria a migration
- aplica a mudanca

## Prisma Client

Prisma Client e o cliente gerado automaticamente para acessar o banco pelo codigo.

Ele oferece autocomplete, tipagem e consultas mais seguras.

Exemplo:

```ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = await prisma.product.findMany();
```

Criando um registro:

```ts
const product = await prisma.product.create({
  data: {
    name: "Mouse",
    price: 150,
    stock: 20,
  },
});
```

## Vantagens

- tipagem automatica com TypeScript
- consultas mais legiveis
- menos SQL manual no dia a dia
- migrations organizadas
- produtividade maior no backend

## Prisma no contexto da API

Em uma API REST, o Prisma fica responsavel por falar com o banco.

Exemplo de uso no service:

```ts
class ProductsService {
  findAll() {
    return prisma.product.findMany();
  }

  create(data: { name: string; price: number; stock: number }) {
    return prisma.product.create({ data });
  }
}
```

## Resumo

Prisma ORM facilita o acesso ao banco com foco em produtividade, tipagem e organizacao.

Ele funciona muito bem em projetos Node.js com TypeScript, especialmente em APIs.