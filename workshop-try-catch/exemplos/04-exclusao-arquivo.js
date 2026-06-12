/**
 * EXEMPLO 4 — Exclusão de arquivo inexistente com o módulo fs
 *
 * O que acontece: fs.unlinkSync() lança um erro ENOENT quando tentamos
 * remover um arquivo que não existe. Sem try...catch o programa quebraria.
 *
 * Como rodar: node exemplos/04-exclusao-arquivo.js
 */

const fs = require('fs')
const path = require('path')

// -----------------------------------------------------------------------
// Caso 1: Tentar excluir um arquivo que não existe
// -----------------------------------------------------------------------
console.log('--- Caso 1: Excluindo arquivo inexistente ---')

try {
  fs.unlinkSync('./index.html') // arquivo não existe
  console.log('Arquivo excluído com sucesso!')
} catch (erro) {
  console.error('Erro ao excluir arquivo:', erro.message)
  // Saída: ENOENT: no such file or directory, unlink './index.html'
}

// -----------------------------------------------------------------------
// Caso 2: Criar um arquivo e depois excluí-lo com sucesso
// -----------------------------------------------------------------------
console.log('\n--- Caso 2: Excluindo arquivo existente ---')

const caminhoArquivo = path.join(__dirname, 'temp-exclusao.txt')
fs.writeFileSync(caminhoArquivo, 'Arquivo temporário para o exemplo')

try {
  fs.unlinkSync(caminhoArquivo)
  console.log('Arquivo excluído com sucesso!')
} catch (erro) {
  console.error('Erro ao excluir arquivo:', erro.message)
}

// -----------------------------------------------------------------------
// Dica bônus: verificar existência antes de excluir (sem lançar erro)
// -----------------------------------------------------------------------
console.log('\n--- Dica: verificar antes de excluir ---')

const arquivoDica = './nao-existe.txt'

if (fs.existsSync(arquivoDica)) {
  fs.unlinkSync(arquivoDica)
  console.log('Arquivo excluído.')
} else {
  console.log('Arquivo não existe, nada a excluir.')
}
