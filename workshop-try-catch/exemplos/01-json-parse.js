/**
 * EXEMPLO 1 — Parseando um JSON inválido
 *
 * O que acontece: JSON.parse() lança um SyntaxError se a string não for um
 * JSON válido. Sem try...catch o programa quebraria aqui.
 *
 * Como rodar: node exemplos/01-json-parse.js
 */

// -----------------------------------------------------------------------
// Caso 1: JSON com erro de sintaxe (chave sem aspas)
// -----------------------------------------------------------------------
console.log('--- Caso 1: JSON inválido ---')

try {
  const jsonInvalido = '{ nome: "Bruno", "dataNascimento": "09061993" }' // "nome" sem aspas
  const usuario = JSON.parse(jsonInvalido)

  console.log('Nome:', usuario.nome)
} catch (erro) {
  console.error('Erro ao fazer parse do JSON:', erro.message)
  // Saída esperada: Unexpected token n in JSON at position 2
}

// -----------------------------------------------------------------------
// Caso 2: JSON válido — o código dentro do try executa normalmente
// -----------------------------------------------------------------------
console.log('\n--- Caso 2: JSON válido ---')

try {
  const jsonValido = '{ "nome": "Bruno", "dataNascimento": "09061993" }'
  const usuario = JSON.parse(jsonValido)

  console.log('Nome:', usuario.nome)               // Bruno
  console.log('Nascimento:', usuario.dataNascimento) // 09061993
} catch (erro) {
  // Este bloco NÃO será executado porque não há erro
  console.error('Isso não vai aparecer:', erro.message)
}
