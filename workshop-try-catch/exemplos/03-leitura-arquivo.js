/**
 * EXEMPLO 3 — Leitura de arquivo inexistente com o módulo fs
 *
 * O que acontece: fs.readFileSync() lança um erro ENOENT quando o arquivo
 * não existe. Com try...catch conseguimos capturar esse erro e reagir a ele.
 *
 * Como rodar: node exemplos/03-leitura-arquivo.js
 */

const fs = require('fs')
const path = require('path')

// -----------------------------------------------------------------------
// Caso 1: Tentativa de ler um arquivo que não existe
// -----------------------------------------------------------------------
console.log('--- Caso 1: Arquivo inexistente ---')

try {
  const conteudo = fs.readFileSync('./arquivo-que-nao-existe.txt', { encoding: 'utf8' })
  console.log('Conteúdo:', conteudo)
} catch (erro) {
  console.error('Erro ao ler arquivo:', erro.message)
  // Saída: ENOENT: no such file or directory, open './arquivo-que-nao-existe.txt'
}

// -----------------------------------------------------------------------
// Caso 2: Criamos um arquivo e depois lemos com sucesso
// -----------------------------------------------------------------------
console.log('\n--- Caso 2: Arquivo existente ---')

const caminhoArquivo = path.join(__dirname, 'temp-leitura.txt')

// Cria o arquivo temporário para o exemplo funcionar
fs.writeFileSync(caminhoArquivo, 'Olá, workshop! 🎉')

try {
  const conteudo = fs.readFileSync(caminhoArquivo, { encoding: 'utf8' })
  console.log('Conteúdo lido:', conteudo) // Olá, workshop! 🎉
} catch (erro) {
  console.error('Erro ao ler arquivo:', erro.message)
} finally {
  // Limpa o arquivo criado para o exemplo
  if (fs.existsSync(caminhoArquivo)) {
    fs.unlinkSync(caminhoArquivo)
  }
}
