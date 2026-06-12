/**
 * EXEMPLO 7 — Erros customizados (Custom Errors)
 *
 * O que acontece: ao estender a classe `Error` do JavaScript podemos criar
 * tipos de erro específicos para o nosso domínio. Isso facilita o tratamento
 * porque podemos diferenciar o tipo de erro com `instanceof`.
 *
 * Casos de uso comuns em APIs:
 *   - ErroNaoEncontrado  → HTTP 404
 *   - ErroNaoAutorizado  → HTTP 401
 *   - ErroValidacao      → HTTP 400
 *
 * Como rodar: node exemplos/07-erro-customizado.js
 */

// -----------------------------------------------------------------------
// Definição das classes de erro customizadas
// -----------------------------------------------------------------------

class ErroNaoEncontrado extends Error {
  constructor(recurso) {
    super(`${recurso} não encontrado`)
    this.name = 'ErroNaoEncontrado'
    this.statusCode = 404
  }
}

class ErroNaoAutorizado extends Error {
  constructor(mensagem = 'Acesso não autorizado') {
    super(mensagem)
    this.name = 'ErroNaoAutorizado'
    this.statusCode = 401
  }
}

class ErroValidacao extends Error {
  constructor(campo, mensagem) {
    super(mensagem)
    this.name = 'ErroValidacao'
    this.statusCode = 400
    this.campo = campo
  }
}

// -----------------------------------------------------------------------
// Funções que usam os erros customizados
// -----------------------------------------------------------------------

const usuarios = [{ id: 1, nome: 'Alice', role: 'admin' }]

function buscarUsuario(id) {
  const usuario = usuarios.find((u) => u.id === id)
  if (!usuario) {
    throw new ErroNaoEncontrado(`Usuário #${id}`)
  }
  return usuario
}

function verificarPermissao(usuario, permissaoNecessaria) {
  if (usuario.role !== permissaoNecessaria) {
    throw new ErroNaoAutorizado(`Usuário "${usuario.nome}" não tem permissão de ${permissaoNecessaria}`)
  }
}

function criarUsuario(dados) {
  if (!dados.nome || dados.nome.trim() === '') {
    throw new ErroValidacao('nome', 'é obrigatório e não pode ser vazio')
  }
  return { id: Date.now(), ...dados }
}

// -----------------------------------------------------------------------
// Função de tratamento genérico de erros (simula um handler de API)
// -----------------------------------------------------------------------
function tratarErro(erro) {
  if (erro instanceof ErroNaoEncontrado) {
    console.error(`[404] ${erro.message}`)
  } else if (erro instanceof ErroNaoAutorizado) {
    console.error(`[401] ${erro.message}`)
  } else if (erro instanceof ErroValidacao) {
    console.error(`[400] Validação falhou — campo "${erro.campo}": ${erro.message}`)
  } else {
    console.error(`[500] Erro inesperado: ${erro.message}`)
  }
}

// -----------------------------------------------------------------------
// Executando os exemplos
// -----------------------------------------------------------------------

console.log('--- Caso 1: Usuário não encontrado ---')
try {
  buscarUsuario(99)
} catch (erro) {
  tratarErro(erro)
}

console.log('\n--- Caso 2: Sem permissão ---')
try {
  const usuario = buscarUsuario(1)
  verificarPermissao(usuario, 'superadmin') // Alice é só 'admin'
} catch (erro) {
  tratarErro(erro)
}

console.log('\n--- Caso 3: Erro de validação ---')
try {
  criarUsuario({ nome: '' })
} catch (erro) {
  tratarErro(erro)
}

console.log('\n--- Caso 4: Todos os passos com sucesso ---')
try {
  const usuario = buscarUsuario(1)
  verificarPermissao(usuario, 'admin')
  console.log(`Acesso liberado para: ${usuario.nome}`)
} catch (erro) {
  tratarErro(erro)
}
