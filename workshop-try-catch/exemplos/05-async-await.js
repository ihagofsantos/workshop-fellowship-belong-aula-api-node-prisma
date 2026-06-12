/**
 * EXEMPLO 5 — try...catch com async/await (Promises)
 *
 * O que acontece: funções assíncronas (async/await) também podem lançar
 * erros. Para capturá-los, basta envolver o `await` dentro de um try...catch.
 *
 * Analogia: imagine que você faz um pedido de pizza (Promise). Você ESPERA
 * (await) a entrega. Se a pizzaria cancelar (rejeitar a Promise), o catch
 * cuida da situação.
 *
 * Como rodar: node exemplos/05-async-await.js
 */

// -----------------------------------------------------------------------
// Simulando uma chamada assíncrona (como buscar dados de um banco/API)
// -----------------------------------------------------------------------

/**
 * Simula a busca de um usuário por ID.
 * Rejeita a Promise se o ID for inválido.
 *
 * @param {number} id
 * @returns {Promise<{id: number, nome: string}>}
 */
function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    const usuarios = {
      1: { id: 1, nome: 'Alice' },
      2: { id: 2, nome: 'Bob' },
    }

    setTimeout(() => {
      if (usuarios[id]) {
        resolve(usuarios[id])
      } else {
        reject(new Error(`Usuário com id ${id} não encontrado`))
      }
    }, 100) // simula 100ms de latência
  })
}

// -----------------------------------------------------------------------
// Caso 1: ID válido — resolve normalmente
// -----------------------------------------------------------------------
async function exemploCaso1() {
  console.log('--- Caso 1: ID válido ---')

  try {
    const usuario = await buscarUsuario(1)
    console.log('Usuário encontrado:', usuario)
  } catch (erro) {
    console.error('Erro:', erro.message)
  }
}

// -----------------------------------------------------------------------
// Caso 2: ID inválido — catch é acionado
// -----------------------------------------------------------------------
async function exemploCaso2() {
  console.log('\n--- Caso 2: ID inválido ---')

  try {
    const usuario = await buscarUsuario(99)
    console.log('Usuário encontrado:', usuario)
  } catch (erro) {
    console.error('Erro capturado:', erro.message)
    // Saída: Usuário com id 99 não encontrado
  }
}

// -----------------------------------------------------------------------
// Executar os exemplos em sequência
// -----------------------------------------------------------------------
async function main() {
  await exemploCaso1()
  await exemploCaso2()
}

main()
