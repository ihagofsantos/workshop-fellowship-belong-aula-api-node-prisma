# API REST e CRUD

## O que e uma API REST

Uma API REST permite que sistemas se comuniquem pela web usando HTTP.

Ela serve para criar, consultar, atualizar e remover dados de forma padronizada.

## HTTP na pratica

- `GET`: buscar dados
- `POST`: criar dados
- `PUT`: atualizar dados
- `DELETE`: remover dados

## O que e CRUD

CRUD representa as 4 operacoes basicas de um recurso:

- `Create`: criar
- `Read`: ler
- `Update`: atualizar
- `Delete`: remover

## CRUD em uma API de produtos

- `POST /products` -> criar produto
- `GET /products` -> listar produtos
- `GET /products/:id` -> buscar produto por ID
- `PUT /products/:id` -> atualizar produto
- `DELETE /products/:id` -> remover produto

## Body

O body e o corpo da requisicao.

Ele envia dados para a API, normalmente em `POST` e `PUT`.

```json
{
  "name": "Mouse",
  "price": 150,
  "stock": 20
}
```

## Response

Response e a resposta da API para o cliente.

Ela pode trazer dados ou mensagens de erro.

Sucesso:

```json
{
  "id": 1,
  "name": "Mouse",
  "price": 150,
  "stock": 20
}
```

Erro:

```json
{
  "message": "Product not found"
}
```

## Status HTTP comuns

- `200` -> sucesso
- `201` -> criado com sucesso
- `204` -> removido com sucesso
- `400` -> requisicao invalida
- `404` -> nao encontrado
- `500` -> erro interno