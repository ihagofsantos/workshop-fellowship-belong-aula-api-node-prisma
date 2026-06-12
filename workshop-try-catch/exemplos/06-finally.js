/**
 * EXEMPLO 6 — O bloco finally
 *
 * O que acontece: o bloco `finally` é executado SEMPRE, independente de
 * ter ocorrido um erro ou não. É ideal para liberar recursos, fechar
 * conexões, apagar arquivos temporários, etc.
 *
 * Fluxo:
 *   - Sem erro: try → finally
 *   - Com erro:  try → catch → finally
 *
 * Como rodar: node exemplos/06-finally.js
 */

const fs = require('fs')
const path = require('path')

// -----------------------------------------------------------------------
// Caso 1: finally executado após SUCESSO
// -----------------------------------------------------------------------
console.log('--- Caso 1: finally após sucesso ---')

try {
  console.log('[try]   Executando operação...')
  const resultado = JSON.parse('{ "ok": true }')
  console.log('[try]   Resultado:', resultado)
} catch (erro) {
  console.error('[catch] Erro:', erro.message)
} finally {
  console.log('[finally] Sempre executa! Limpando recursos...')
}

// -----------------------------------------------------------------------
// Caso 2: finally executado após ERRO
// -----------------------------------------------------------------------
console.log('\n--- Caso 2: finally após erro ---')

try {
  console.log('[try]   Tentando fazer parse de JSON inválido...')
  JSON.parse('{ json invalido }')
} catch (erro) {
  console.error('[catch] Erro capturado:', erro.message)
} finally {
  console.log('[finally] Sempre executa! Fechando conexão imaginária...')
}

// -----------------------------------------------------------------------
// Caso 3: Exemplo prático — leitura de arquivo com limpeza garantida
// -----------------------------------------------------------------------
console.log('\n--- Caso 3: limpeza garantida de arquivo temporário ---')

const arquivoTemp = path.join(__dirname, 'temp-finally.txt')

// Cria um arquivo temporário para simular um recurso aberto
fs.writeFileSync(arquivoTemp, 'dados temporários')

try {
  console.log('[try]   Lendo arquivo temporário...')
  const conteudo = fs.readFileSync(arquivoTemp, { encoding: 'utf8' })
  console.log('[try]   Conteúdo:', conteudo)

  // Simulando um erro após a leitura
  throw new Error('Falha ao processar os dados')
} catch (erro) {
  console.error('[catch] Erro:', erro.message)
} finally {
  // O arquivo é excluído INDEPENDENTE se deu erro ou não
  if (fs.existsSync(arquivoTemp)) {
    fs.unlinkSync(arquivoTemp)
    console.log('[finally] Arquivo temporário removido com sucesso.')
  }
}
