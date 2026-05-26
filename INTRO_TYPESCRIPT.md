# Introducao ao TypeScript

## O que e TypeScript

TypeScript e uma linguagem que adiciona tipagem estatica ao JavaScript.

Na pratica, ele ajuda a detectar erros antes de executar o codigo e melhora a manutencao do projeto.

## Por que usar

- deixa o codigo mais previsivel
- melhora autocomplete e navegacao no editor
- reduz erros comuns de tipos
- facilita o trabalho em projetos maiores

## Tipos basicos

Os tipos mais usados no dia a dia sao:

- `string`
- `number`
- `boolean`
- `null`
- `undefined`
- `array`
- `object`

Exemplo:

```ts
const productName: string = "Mouse";
const price: number = 150;
const inStock: boolean = true;
const tags: string[] = ["hardware", "accessory"];
```

## Inferencia de tipos

Em muitos casos, o TypeScript consegue descobrir o tipo automaticamente.

```ts
const stock = 10; // number
const category = "electronics"; // string
```

## Interfaces e types

`interface` e `type` servem para descrever formatos de dados.

Eles sao muito usados para objetos, DTOs, parametros e respostas de API.

### Exemplo com interface

```ts
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}
```

### Exemplo com type

```ts
type ProductInput = {
  name: string;
  price: number;
  stock: number;
};
```

## Quando usar interface ou type

- `interface`: mais comum para contratos de objetos
- `type`: util para composicoes, unions e aliases

Na maioria dos casos simples, os dois resolvem bem.

## Exemplo pratico em API

```ts
type CreateProductDto = {
  name: string;
  description?: string;
  price: number;
  stock: number;
};
```

Esse tipo ajuda a garantir que o backend receba os dados esperados.

## Resumo

TypeScript melhora a seguranca do codigo sem mudar a base do JavaScript.

Ele e muito util para APIs, porque ajuda a validar estruturas, reduzir erros e deixar o codigo mais claro.