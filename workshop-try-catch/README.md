# Workshop — Tratamento de Erros com `try...catch` em Node.js

## O que é `try...catch`?

Imagine que você está cozinhando e pede para alguém buscar um ingrediente na geladeira.  
Você não sabe se o ingrediente está lá — ele **pode** não estar.

- O bloco **`try`** é a tentativa: *"tente buscar o ingrediente"*  
- O bloco **`catch`** é o plano B: *"se não tiver, faça outra coisa"*  
- O bloco **`finally`** é o que acontece de qualquer jeito: *"independente do resultado, feche a geladeira"*

### Sintaxe

```js
try {
  // código que pode falhar
} catch (erro) {
  // o que fazer quando falhar
} finally {
  // executa SEMPRE (com ou sem erro) — opcional
}
```

### Por que usar?

Sem `try...catch`, um erro em qualquer ponto do código **encerra o programa** imediatamente.  
Com ele, você **captura** o erro, exibe uma mensagem amigável e mantém o sistema funcionando.

---

## Lançando erros manualmente com `throw`

Além de capturar erros gerados pelo JavaScript, você pode **criar e lançar seus próprios erros**:

```js
function validarIdade(idade) {
  if (idade < 0) {
    throw new Error('Idade não pode ser negativa')
  }
  return idade
}

try {
  validarIdade(-5)
} catch (erro) {
  console.error(erro.message) // Idade não pode ser negativa
}
```

---

## Estrutura do Projeto

```
workshop-try-catch/
├── package.json
├── README.md          ← você está aqui
└── exemplos/
    ├── 01-json-parse.js        → Parseando JSON inválido
    ├── 02-validacao-cpf.js     → Lançando erros com throw
    ├── 03-leitura-arquivo.js   → Lendo arquivo com fs
    ├── 04-exclusao-arquivo.js  → Excluindo arquivo com fs
    ├── 05-async-await.js       → try...catch com async/await
    ├── 06-finally.js           → O bloco finally
    └── 07-erro-customizado.js  → Criando classes de erro próprias
```

---

## Exemplos

### 01 — Parseando JSON inválido

`JSON.parse()` lança um `SyntaxError` se a string não for um JSON válido.

```js
try {
  const usuario = JSON.parse('{ nome: "Bruno" }') // chave sem aspas = inválido
  console.log(usuario.nome)
} catch (erro) {
  console.error('JSON inválido:', erro.message)
}
```

**Quando usar:** sempre que receber dados externos (API, arquivo, formulário) que precisam ser parseados.

---

### 02 — Validação com `throw`

Use `throw new Error(...)` para sinalizar que uma regra de negócio foi violada.

```js
function validarCpf(numero) {
  const pattern = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/
  if (!pattern.test(numero)) {
    throw new Error(`CPF "${numero}" está em formato inválido`)
  }
  return numero.replace(/\D/g, '')
}

try {
  validarCpf('999.999.99999') // traço faltando
} catch (erro) {
  console.error(erro.message)
}
```

---

### 03 — Lendo arquivo com `fs`

O módulo nativo `fs` lança `ENOENT` quando o arquivo não existe.

```js
const fs = require('fs')

try {
  const conteudo = fs.readFileSync('./arquivo.txt', { encoding: 'utf8' })
  console.log(conteudo)
} catch (erro) {
  console.error('Erro ao ler arquivo:', erro.message)
  // ENOENT: no such file or directory, open './arquivo.txt'
}
```

---

### 04 — Excluindo arquivo com `fs`

Mesma lógica: `fs.unlinkSync()` também lança `ENOENT` se o arquivo não existir.

```js
const fs = require('fs')

try {
  fs.unlinkSync('./arquivo.txt')
  console.log('Arquivo excluído!')
} catch (erro) {
  console.error('Erro ao excluir:', erro.message)
}
```

---

### 05 — `try...catch` com `async/await`

Funções assíncronas (Promises) também podem falhar. Envolva o `await` em um `try...catch`.

```js
async function buscarDados() {
  try {
    const resultado = await buscarUsuario(99) // pode rejeitar a Promise
    console.log(resultado)
  } catch (erro) {
    console.error('Erro na busca:', erro.message)
  }
}
```

> **Regra:** onde há `await`, considere um `try...catch`.

---

### 06 — O bloco `finally`

`finally` executa **sempre**, com ou sem erro. Use para liberar recursos.

```js
try {
  // operação que pode falhar
} catch (erro) {
  console.error(erro.message)
} finally {
  // fecha conexão, remove arquivo temporário, etc.
  console.log('Limpeza concluída.')
}
```

| Situação       | `try` | `catch` | `finally` |
|----------------|-------|---------|-----------|
| Sem erro       | ✅    | ❌      | ✅        |
| Com erro       | ❌*   | ✅      | ✅        |

\* *para na linha do erro e vai para o `catch`*

---

### 07 — Erros customizados (avançado)

Crie classes que estendem `Error` para representar erros do seu domínio.

```js
class ErroNaoEncontrado extends Error {
  constructor(recurso) {
    super(`${recurso} não encontrado`)
    this.name = 'ErroNaoEncontrado'
    this.statusCode = 404
  }
}

try {
  throw new ErroNaoEncontrado('Usuário #99')
} catch (erro) {
  if (erro instanceof ErroNaoEncontrado) {
    console.error(`[${erro.statusCode}] ${erro.message}`)
    // [404] Usuário #99 não encontrado
  }
}
```

**Benefício:** você pode tratar diferentes tipos de erro de formas diferentes usando `instanceof`.

---

## Como rodar os exemplos

```bash
# entre na pasta do workshop
cd workshop-try-catch

# rode qualquer exemplo diretamente
node exemplos/01-json-parse.js
node exemplos/05-async-await.js

# ou use os scripts do package.json
npm run ex1
npm run ex7
```

---

## Resumo rápido

| Conceito | O que faz |
|---|---|
| `try { }` | Envolve o código que **pode** falhar |
| `catch (erro) { }` | Captura o erro e permite tratá-lo |
| `finally { }` | Executa **sempre**, ideal para limpeza |
| `throw new Error()` | Lança um erro manualmente |
| `erro.message` | Mensagem descritiva do erro |
| `erro instanceof Classe` | Verifica o tipo do erro |

---

## Referências

- [JavaScript: try...catch — DevMedia](https://www.devmedia.com.br/javascript-try-catch/41019)
- [Error — MDN Web Docs](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Error)
- [try...catch — MDN Web Docs](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/try...catch)
