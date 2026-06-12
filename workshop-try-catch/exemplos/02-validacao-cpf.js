/**
 * EXEMPLO 2 — Lançando erros com throw + validação de CPF
 *
 * O que acontece: usamos `throw new Error(...)` para lançar um erro
 * manualmente quando uma regra de negócio é violada. O bloco catch
 * captura e trata esse erro.
 *
 * Como rodar: node exemplos/02-validacao-cpf.js
 */

/**
 * Valida se um CPF está no formato correto (999.999.999-99).
 *
 * @param {string} numero - CPF a ser validado
 * @returns {string} Somente os dígitos do CPF
 * @throws {Error} Se o formato for inválido
 */
function validarCpf(numero) {
  const pattern = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/

  if (!pattern.test(numero)) {
    throw new Error(`CPF "${numero}" está em formato inválido. Use: 999.999.999-99`)
  }

  return numero.replace(/\D/g, '') // retorna somente os dígitos
}

// -----------------------------------------------------------------------
// Caso 1: CPF no formato errado — catch é acionado
// -----------------------------------------------------------------------
console.log('--- Caso 1: CPF inválido ---')

try {
  const digitos = validarCpf('999.999.99999') // traço faltando
  console.log('Dígitos do CPF:', digitos)
} catch (erro) {
  console.error('Erro de validação:', erro.message)
  // Saída: CPF "999.999.99999" está em formato inválido. Use: 999.999.999-99
}

// -----------------------------------------------------------------------
// Caso 2: CPF no formato correto — try executa sem problemas
// -----------------------------------------------------------------------
console.log('\n--- Caso 2: CPF válido ---')

try {
  const digitos = validarCpf('999.999.999-99')
  console.log('Dígitos do CPF:', digitos) // 99999999999
} catch (erro) {
  console.error('Erro de validação:', erro.message)
}
