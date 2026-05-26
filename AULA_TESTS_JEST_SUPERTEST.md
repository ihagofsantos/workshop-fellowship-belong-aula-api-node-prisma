# Testes de Software com Jest e Supertest

## 1. O que são Testes

### Definição

**Testes de software** são verificações automatizadas que confirmam se o código se comporta como esperado. Em outras palavras, são pequenos programas que validam se outros programas funcionam corretamente.

```javascript
// Um exemplo simples de teste
const assert = require('assert');

function sum(a, b) {
    return a + b
}

const result = sum(2, 2)
const expected = 4

assert.equal(result, expected)

```

### Contexto e Importância

**Por que testar?**
- **Qualidade**: Garante que o código funciona como planejado
- **Confiança**: Permite modificar código com segurança
- **Documentação**: Testes servem como documentação viva do comportamento
- **Economia**: Encontrar bugs precocemente custa menos

**Analogia**: Pense em testes como uma lista de verificação que um piloto faz antes de decolar. Cada item verificado garante que o avião está seguro para voar. Se algo não passa na verificação, melhor descobrir antes de decolar!

---

## 2. Para que Servem os Testes

### Principais Finalidades

1. **Validação de Funcionalidade**: Garante que cada parte do sistema faz o que deveria fazer
2. **Prevenção de Regressões**: Evita que mudanças quebrem funcionalidades existentes
3. **Documentação Viva**: Testes documentam como o código deve se comportar
4. **Facilita Refatoração**: Permite melhorar o código sem medo de quebrar coisas
5. **Design Orientado a Testes**: Testes bem escritos levam a código melhor estruturado

### Cenário Real

Imagine um e-commerce:
- **Sem testes**: Você muda o cálculo de frete e não sabe se quebrou o cálculo de desconto
- **Com testes**: Ao mudar o frete, os testes de desconto continuam passando, indicando que não quebrou nada

---

## 3. Diferentes Tipos de Testes

### Visão Geral

Existem três tipos principais de testes, cada um com um nível diferente de abrangência:

```javascript
┌─────────────────────────────────────┐
│      TESTES END-TO-END (E2E)        │  ← Testa tudo (usuário, interface, banco, APIs)
│    Teste mais lento e caro          │
├─────────────────────────────────────┤
│      TESTES DE INTEGRAÇÃO           │  ← Testa partes integradas (API + Banco)
│         Teste médio                 │
├─────────────────────────────────────┤
│         TESTES UNITÁRIOS            │  ← Testa uma função isolada
│        Teste rápido e barato        │
└─────────────────────────────────────┘
```

### Comparação Detalhada

| Tipo de Teste | Escopo | Velocidade | Custo | Exemplo |
|---------------|--------|------------|-------|---------|
| **Unitário** | Uma função/classe | Muito rápido (ms) | Baixo | Testar `soma(2, 3)` |
| **Integração** | Múltiplos componentes juntos | Médio (segundos) | Médio | Testar API + Banco de Dados |
| **E2E** | Sistema completo | Lento (minutos) | Alto | Testar fluxo de compra completo |

---

## 4. Pirâmide de Testes

### Definição

A **Pirâmide de Testes** é um modelo que define a proporção ideal de cada tipo de teste em um projeto:

```
        ▲
       /E\E\          ← Poucos testes E2E (10%)
      /     \
     /Integração\    ← Testes de integração (30%)
    /_____________\
   /               \
  /   Unitários     \  ← Muitos testes unitários (60%)
 /___________________\
```

### Por que essa pirâmide?

- **Testes unitários são rápidos**: Executam em milissegundos
- **Testes unitários são baratos**: Fáceis de escrever e manter
- **Testes unitários pinpointam bugs**: Apenas a função que falha é identificada
- **Testes E2E são caros**: Requerem navegador completo, banco, etc.
- **Testes E2E são lentos**: Levam minutos para executar

### Regra de Ouro

**Quanto mais baixo na pirâmide, mais testes você deve ter.**

---

## 5. Testes Unitários

### Definição

**Testes unitários** verificam o comportamento de uma **unidade isolada** de código, geralmente uma função única, sem depender de outros sistemas (banco de dados, APIs externas, etc.).

### Características Principais

- **Isolados**: Não dependem de fatores externos
- **Rápidos**: Executam em milissegundos
- **Determinísticos**: Mesma entrada → mesma saída sempre
- **Independentes**: A ordem de execução não importa

### Exemplo Prático

```javascript
// ❌ FUNÇÃO A SER TESTADA (calculadora.js)
function somar(a, b) {
  return a + b;
}

function dividir(a, b) {
  if (b === 0) {
    throw new Error('Não é possível dividir por zero');
  }
  return a / b;
}

// ✅ TESTE UNITÁRIO (calculadora.test.js)
describe('Calculadora', () => {
  test('deve somar dois números corretamente', () => {
    expect(somar(2, 3)).toBe(5);
    expect(somar(-1, 1)).toBe(0);
    expect(somar(10, -5)).toBe(5);
  });

  test('deve dividir dois números', () => {
    expect(dividir(10, 2)).toBe(5);
  });

  test('deve lançar erro ao dividir por zero', () => {
    expect(() => dividir(10, 0)).toThrow('Não é possível dividir por zero');
  });
});
```

**Explicação**:
- `describe()` agrupa testes relacionados
- `test()` define um caso de teste
- `expect()` faz uma afirmação sobre o resultado
- `toBe()` verifica igualdade estrita

---

## 6. Testes End-to-End (E2E)

### Definição

**Testes E2E** simulam o comportamento de um usuário real, navegando pela aplicação completa, desde a interface até o banco de dados, passando por todas as camadas.

### Características Principais

- **Completo**: Testa o fluxo inteiro
- **Lento**: Requer navegador ou ambiente completo
- **Fragilidade**: Pequenas mudanças podem quebrar o teste
- **Caro**: Mais difícil de escrever e manter

### Exemplo Prático

```javascript
// Teste E2E (usando Cypress como exemplo)
describe('Fluxo de Compra', () => {
  it('deve completar uma compra com sucesso', () => {
    // 1. Visita a página
    cy.visit('/produtos');

    // 2. Adiciona produto ao carrinho
    cy.get('[data-testid="produto-1"]').click();
    cy.get('[data-testid="adicionar-carrinho"]').click();

    // 3. Vai para o carrinho
    cy.visit('/carrinho');

    // 4. Preenche dados de entrega
    cy.get('[data-testid="endereco"]').type('Rua das Flores, 123');
    cy.get('[data-testid="pagar"]').click();

    // 5. Verifica sucesso
    cy.contains('Compra realizada com sucesso!').should('be.visible');
  });
});
```

**Explicação**: Este teste simula um usuário completo adicionando um produto e finalizando uma compra. Ele testa toda a aplicação: frontend, backend, banco de dados, pagamentos, etc.

---

## 7. Testes de Integração

### Definição

**Testes de integração** verificam se diferentes componentes do sistema funcionam bem juntos. Eles ficam entre os testes unitários e os testes E2E.

### Características Principais

- **Múltiplos componentes**: Testa duas ou mais partes integradas
- **Velocidade média**: Mais lentos que unitários, mais rápidos que E2E
- **Realistas**: Usam dependências reais ou simuladas
- **Úteis para APIs**: Testam endpoints HTTP completos

### Exemplo Prático com Supertest

```javascript
// integração.test.js
const request = require('supertest');
const app = require('./app'); // Sua aplicação Express

describe('API de Usuários - Integração', () => {
  it('deve criar um novo usuário', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({
        nome: 'João Silva',
        email: 'joao@example.com'
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.nome).toBe('João Silva');
    expect(response.body.email).toBe('joao@example.com');
  });

  it('deve listar todos os usuários', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });
});
```

**Explicação**:
- Este teste verifica se a API responde corretamente
- Não testamos cada função isoladamente (isso é para unitários)
- Não testamos o navegador (isso é para E2E)
- Testamos o fluxo completo da requisição HTTP

---

## 8. Jest - Framework de Testes

### Definição

**Jest** é um framework de testes JavaScript criado pelo Facebook, focado em simplicidade e facilidade de uso. Funciona "out of the box" para a maioria dos projetos JavaScript.

### 8.1 Testes Básicos no Jest

#### Estrutura de um Teste

```javascript
// math.test.js
const { somar, multiplicar } = require('./math');

describe('Funções Matemáticas', () => {
  // Teste simples
  test('2 + 2 deve ser 4', () => {
    expect(somar(2, 2)).toBe(4);
  });

  // Teste com múltiplas verificações
  test('multiplicação funciona corretamente', () => {
    expect(multiplicar(3, 4)).toBe(12);
    expect(multiplicar(-2, 5)).toBe(-10);
    expect(multiplicar(0, 100)).toBe(0);
  });

  // Teste com BEFORE EACH (executa antes de cada teste)
  let valor;
  beforeEach(() => {
    valor = 10;
  });

  test('valor deve ser 10', () => {
    expect(valor).toBe(10);
  });
});
```

#### Principais Matchers do Jest

```javascript
// Igualdade
expect(valor).toBe(4);              // Igualdade estrita (===)
expect(valor).toEqual({a: 1});      // Igualdade profunda (objetos/arrays)

// Verificações booleanas
expect(valor).toBeTruthy();         // É verdadeiro
expect(valor).toBeFalsy();          // É falso
expect(valor).toBeNull();           // É null
expect(valor).toBeUndefined();      // É undefined

// Números
expect(valor).toBeGreaterThan(10);  // Maior que
expect(valor).toBeLessThan(100);    // Menor que
expect(valor).toBeCloseTo(0.3);     // Números flutuantes

// Strings
expect(valor).toMatch(/regex/);     // Corresponde a expressão regular
expect(valor).toContain('texto');   // Contém substring

// Arrays
expect(array).toContain('item');    // Contém o item
expect(array).toHaveLength(3);      // Tem tamanho específico

// Exceções
expect(() => funcao()).toThrow();   // Lança exceção
expect(() => funcao()).toThrow('Erro específico'); // Exceção com mensagem
```

### 8.2 Mocks, Stubs e Spies

#### 8.2.1 Mock Functions (Funções Simuladas)

**O que são?**
Funções simuladas que substituem funções reais em testes. Elas permitem controlar o comportamento e verificar como foram chamadas.

```javascript
// Função que usa callback
function processarItens(itens, callback) {
  itens.forEach(item => callback(item));
}

// Teste com mock
test('deve chamar o callback para cada item', () => {
  const mockCallback = jest.fn(x => x * 2); // Mock com implementação

  processarItens([1, 2, 3], mockCallback);

  // Verifica se foi chamado 3 vezes
  expect(mockCallback.mock.calls).toHaveLength(3);

  // Verifica argumentos de cada chamada
  expect(mockCallback.mock.calls[0][0]).toBe(1);  // Primeira chamada, primeiro argumento
  expect(mockCallback.mock.calls[1][0]).toBe(2);  // Segunda chamada
  expect(mockCallback.mock.calls[2][0]).toBe(3);  // Terceira chamada

  // Verifica retornos
  expect(mockCallback.mock.results[0].value).toBe(2); // 1 * 2
  expect(mockCallback.mock.results[1].value).toBe(4); // 2 * 2
});
```

**Propriedades úteis de um mock:**
- `mock.calls`: Array com todas as chamadas e seus argumentos
- `mock.results`: Array com todos os retornos
- `mock.instances`: Instâncias criadas (se for um construtor)

#### 8.2.2 Return Values (Definindo Retornos)

```javascript
test('mock com valor de retorno fixo', () => {
  const mockFn = jest.fn();

  mockFn.mockReturnValueOnce(10);      // Primeira chamada retorna 10
  mockFn.mockReturnValueOnce(20).mockReturnValueOnce(30); // Próximas: 20, 30
  mockFn.mockReturnValue(100);         // Demais chamadas retornam 100

  expect(mockFn()).toBe(10);
  expect(mockFn()).toBe(20);
  expect(mockFn()).toBe(30);
  expect(mockFn()).toBe(100);
  expect(mockFn()).toBe(100);
});

test('mock com implementação', () => {
  const mockFn = jest.fn((a, b) => a + b);

  expect(mockFn(2, 3)).toBe(5);
  expect(mockFn(10, 5)).toBe(15);

  // Pode mudar a implementação
  mockFn.mockImplementation((a, b) => a * b);

  expect(mockFn(2, 3)).toBe(6);
});
```

#### 8.2.3 Spies (Espionando Funções)

**O que são?**
Spies permitem "observar" funções reais, verificando **se foram chamadas**, **quantas vezes** e com **quais argumentos**, **sem substituir seu comportamento**.

```javascript
// userService.js
class UserService {
  constructor() {
    this.chamadas = [];
  }

  salvarUsuario(usuario) {
    // Lógica real...
    this.chamadas.push(usuario);
    return { id: Date.now(), ...usuario };
  }
}

// Teste com spy
test('spy de método de classe', () => {
  const service = new UserService();

  // Cria um spy para o método salvarUsuario
  const spy = jest.spyOn(service, 'salvarUsuario');

  service.salvarUsuario({ nome: 'João' });
  service.salvarUsuario({ nome: 'Maria' });

  // Verifica que o método foi chamado
  expect(spy).toHaveBeenCalledTimes(2);

  // Verifica com quais argumentos foi chamado
  expect(spy).toHaveBeenCalledWith({ nome: 'João' });
  expect(spy).toHaveBeenCalledWith({ nome: 'Maria' });

  // Restaura a implementação original
  spy.mockRestore();
});
```

#### 8.2.4 Stubs (Substituindo Módulos)

**O que são?**
Stubs substituem módulos ou dependências inteiras, permitindo isolar completamente o código em teste.

```javascript
// api.js
const axios = require('axios');

async function buscarUsuario(id) {
  const resposta = await axios.get(`https://api.exemplo.com/users/${id}`);
  return resposta.data;
}

// api.test.js
const axios = require('axios');
const { buscarUsuario } = require('./api');

jest.mock('axios'); // Substitui o módulo axios inteiro

test('deve buscar usuário da API', async () => {
  // Configura o stub
  axios.get.mockResolvedValue({
    data: { id: 1, nome: 'João Silva', email: 'joao@email.com' }
  });

  const usuario = await buscarUsuario(1);

  // Verifica
  expect(axios.get).toHaveBeenCalledWith('https://api.exemplo.com/users/1');
  expect(usuario).toEqual({
    id: 1,
    nome: 'João Silva',
    email: 'joao@email.com'
  });
});

test('deve tratar erro de API', async () => {
  axios.get.mockRejectedValue(new Error('Erro na API'));

  await expect(buscarUsuario(1)).rejects.toThrow('Erro na API');
});
```

**Diferença entre Mock e Stub:**
- **Mock**: Função simulada, você controla o comportamento
- **Stub**: Substitui um módulo inteiro, você controla o comportamento das funções do módulo
- **Spy**: Observa uma função real sem alterar seu comportamento

### 8.3 Exemplo Completo com Jest

```javascript
// userController.js
class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  async criarUsuario(req, res) {
    try {
      const { nome, email } = req.body;

      if (!nome || !email) {
        return res.status(400).json({ error: 'Nome e email são obrigatórios' });
      }

      const usuario = await this.userService.criarUsuario({ nome, email });
      return res.status(201).json(usuario);
    } catch (error) {
      return res.status(500).json({ error: 'Erro interno' });
    }
  }
}

// userController.test.js
const UserController = require('./userController');

describe('UserController', () => {
  let controller;
  let mockUserService;
  let mockReq;
  let mockRes;

  beforeEach(() => {
    // Cria mocks para as dependências
    mockUserService = {
      criarUsuario: jest.fn()
    };

    mockReq = {
      body: {}
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    controller = new UserController(mockUserService);
  });

  test('deve criar usuário com sucesso', async () => {
    mockReq.body = { nome: 'João', email: 'joao@email.com' };
    mockUserService.criarUsuario.mockResolvedValue({
      id: 1,
      nome: 'João',
      email: 'joao@email.com'
    });

    await controller.criarUsuario(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith({
      id: 1,
      nome: 'João',
      email: 'joao@email.com'
    });
  });

  test('deve retornar erro quando faltam dados', async () => {
    mockReq.body = { nome: 'João' };

    await controller.criarUsuario(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'Nome e email são obrigatórios'
    });
  });
});
```

---

## 9. Supertest - Testes de Integração HTTP

### Definição

**Supertest** é uma biblioteca para testar servidores HTTP (como APIs Express) de forma simples e expressiva. Ela trabalha com frameworks de teste como Jest ou Mocha.

### 9.1 Configuração Básica

```javascript
// Instalação
// npm install --save-dev supertest express

// app.js - Sua aplicação Express
const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
```

### 9.2 Testes Básicos com Supertest

```javascript
// app.test.js
const request = require('supertest');
const app = require('./app');

describe('API Health Check', () => {
  test('GET /api/health deve retornar status ok', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect('Content-Type', /json/) // Verifica se é JSON
      .expect(200); // Verifica status HTTP

    expect(response.body).toEqual({ status: 'ok' });
  });
});
```

### 9.3 Testando CRUD Completo

```javascript
// app.js com CRUD de usuários
const express = require('express');
const app = express();
app.use(express.json());

let usuarios = [];

app.get('/api/users', (req, res) => {
  res.json(usuarios);
});

app.post('/api/users', (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ error: 'Nome e email obrigatórios' });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email
  };

  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

app.get('/api/users/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));

  if (!usuario) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  res.json(usuario);
});

app.put('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  usuarios[index] = { ...usuarios[index], ...req.body };
  res.json(usuarios[index]);
});

app.delete('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  usuarios.splice(index, 1);
  res.status(204).send();
});

module.exports = app;

// app.test.js - Testes completos
const request = require('supertest');
const app = require('./app');

describe('API de Usuários', () => {
  beforeEach(() => {
    // Reinicia o array antes de cada teste
    app._router.stack = app._router.stack.filter(
      layer => layer.name !== 'bound dispatch'
    );
  });

  describe('POST /api/users', () => {
    test('deve criar um novo usuário', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ nome: 'João Silva', email: 'joao@email.com' })
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.nome).toBe('João Silva');
      expect(response.body.email).toBe('joao@email.com');
    });

    test('deve retornar erro quando faltam campos', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ nome: 'João' })
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toContain('obrigatórios');
    });
  });

  describe('GET /api/users', () => {
    test('deve listar todos os usuários', async () => {
      // Cria usuários primeiro
      await request(app).post('/api/users').send({ nome: 'João', email: 'joao@email.com' });
      await request(app).post('/api/users').send({ nome: 'Maria', email: 'maria@email.com' });

      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('GET /api/users/:id', () => {
    test('deve retornar usuário específico', async () => {
      const criado = await request(app)
        .post('/api/users')
        .send({ nome: 'João', email: 'joao@email.com' });

      const response = await request(app)
        .get(`/api/users/${criado.body.id}`)
        .expect(200);

      expect(response.body.nome).toBe('João');
    });

    test('deve retornar 404 para usuário inexistente', async () => {
      const response = await request(app)
        .get('/api/users/9999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('PUT /api/users/:id', () => {
    test('deve atualizar um usuário', async () => {
      const criado = await request(app)
        .post('/api/users')
        .send({ nome: 'João', email: 'joao@email.com' });

      const response = await request(app)
        .put(`/api/users/${criado.body.id}`)
        .send({ nome: 'João Silva' })
        .expect(200);

      expect(response.body.nome).toBe('João Silva');
      expect(response.body.email).toBe('joao@email.com'); // Mantido
    });
  });

  describe('DELETE /api/users/:id', () => {
    test('deve deletar um usuário', async () => {
      const criado = await request(app)
        .post('/api/users')
        .send({ nome: 'João', email: 'joao@email.com' });

      await request(app)
        .delete(`/api/users/${criado.body.id}`)
        .expect(204);

      // Verifica que foi deletado
      await request(app)
        .get(`/api/users/${criado.body.id}`)
        .expect(404);
    });
  });
});
```

### 9.4 Supertest com Banco de Dados (Integração Real)

```javascript
// app.test.js - Testes com banco de dados real (in-memory)
const request = require('supertest');
const app = require('./app');
const Database = require('./database'); // Sua conexão com o banco

describe('API com Banco de Dados', () => {
  let db;

  beforeAll(async () => {
    // Configura banco de dados de teste
    db = new Database('test.db');
    await db.connect();
    await db.migrate();
  });

  afterAll(async () => {
    // Limpa e fecha conexão
    await db.disconnect();
  });

  beforeEach(async () => {
    // Limpa tabelas antes de cada teste
    await db.truncateAll();
  });

  test('deve persistir usuário no banco', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ nome: 'João', email: 'joao@email.com' })
      .expect(201);

    // Verifica no banco
    const usuario = await db.findUserById(response.body.id);
    expect(usuario).not.toBeNull();
    expect(usuario.nome).toBe('João');
  });
});
```

### 9.5 Supertest + Jest Async

```javascript
// Usando async/await de forma limpa
describe('Testes Async', () => {
  test('cria e depois busca usuário', async () => {
    // Criar
    const criado = await request(app)
      .post('/api/users')
      .send({ nome: 'João', email: 'joao@email.com' })
      .expect(201);

    // Buscar
    const buscado = await request(app)
      .get(`/api/users/${criado.body.id}`)
      .expect(200);

    expect(buscado.body).toEqual(criado.body);
  });

  test('verifica múltiplos cenários', async () => {
    // Cenário 1
    const user1 = await request(app)
      .post('/api/users')
      .send({ nome: 'João', email: 'joao@email.com' });

    // Cenário 2
    const user2 = await request(app)
      .post('/api/users')
      .send({ nome: 'Maria', email: 'maria@email.com' });

    // Verificação final
    const response = await request(app)
      .get('/api/users')
      .expect(200);

    expect(response.body).toHaveLength(2);
  });
});
```

---

## 💡 Exemplos Adicionais

### Exemplo 1: Testando Validação de Email

```javascript
// validators.js
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// validators.test.js
describe('Validação de Email', () => {
  test('deve aceitar emails válidos', () => {
    expect(validarEmail('joao@email.com')).toBe(true);
    expect(validarEmail('test.user@domain.co.uk')).toBe(true);
    expect(validarEmail('user+tag@gmail.com')).toBe(true);
  });

  test('deve rejeitar emails inválidos', () => {
    expect(validarEmail('joaoemail.com')).toBe(false); // Sem @
    expect(validarEmail('@email.com')).toBe(false); // Sem usuário
    expect(validarEmail('joao@')).toBe(false); // Sem domínio
    expect(validarEmail('joao email.com')).toBe(false); // Com espaço
  });
});
```

**Saída esperada**: Todos os testes passam, indicando que a função valida emails corretamente.

**Explicação**: A função usa uma expressão regular para verificar o formato do email. Os testes cobrem casos válidos e inválidos.

---

### Exemplo 2: Testando Serviço com Mock

```javascript
// pagamentoService.js
class PagamentoService {
  constructor(gatewayApi) {
    this.gatewayApi = gatewayApi;
  }

  async processarPagamento(valor, cartao) {
    try {
      const resposta = await this.gatewayApi.processar(valor, cartao);
      return { sucesso: true, transacaoId: resposta.id };
    } catch (erro) {
      return { sucesso: false, erro: erro.message };
    }
  }
}

// pagamentoService.test.js
describe('PagamentoService', () => {
  let service;
  let mockGateway;

  beforeEach(() => {
    mockGateway = {
      processar: jest.fn()
    };
    service = new PagamentoService(mockGateway);
  });

  test('deve processar pagamento com sucesso', async () => {
    mockGateway.processar.mockResolvedValue({ id: 'tx-123' });

    const resultado = await service.processarPagamento(100, { numero: '1234' });

    expect(resultado.sucesso).toBe(true);
    expect(resultado.transacaoId).toBe('tx-123');
    expect(mockGateway.processar).toHaveBeenCalledWith(100, { numero: '1234' });
  });

  test('deve retornar erro quando gateway falha', async () => {
    mockGateway.processar.mockRejectedValue(new Error('Cartão inválido'));

    const resultado = await service.processarPagamento(100, { numero: '0000' });

    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toBe('Cartão inválido');
  });
});
```

**Saída esperada**: Ambos os testes passam, cobrindo cenários de sucesso e falha.

**Explicação**: O mock substitui o gateway real, permitindo testar o serviço sem depender de uma API externa.

## Resumo

- **Testes são verificações automatizadas** que garantem que o código funciona como esperado
- **Existem três tipos principais**: unitários (rápidos, isolados), integração (componentes juntos) e E2E (sistema completo)
- **Pirâmide de testes** define a proporção ideal: 60% unitários, 30% integração, 10% E2E
- **Jest** é um framework de testes JavaScript completo e fácil de usar
- **Mocks, stubs e spies** são técnicas para isolar código e controlar dependências
- **Supertest** é usado para testar APIs HTTP de forma simples e expressiva
- **Boa prática**: escrever testes junto com o código (TDD) ou logo após criar funcionalidades

## Próximos Passos

- Estudar **TDD (Test-Driven Development)** - escrever testes antes do código
- Aprender sobre **cobertura de código** (code coverage)
- Conhecer ferramentas de **E2E** como Cypress ou Playwright
- Explorar **testes de performance** e **carga**
- Praticar com projetos reais, adicionando testes gradualmente

## Links Úteis
1. [Jest](https://jestjs.io/pt-BR/)
2. [Supertest](https://www.npmjs.com/package/supertest)
3. [O que é desenvolvimento orientado por testes (TDD)?](https://www.ibm.com/br-pt/think/topics/test-driven-development)
4. [Test Driven Development: TDD Simples e Prático](https://www.devmedia.com.br/test-driven-development-tdd-simples-e-pratico/18533)
5. [A pirâmide de testes](https://medium.com/creditas-tech/a-pirâmide-de-testes-a0faec465cc2)
6. [O que é teste unitário](https://aws.amazon.com/pt/what-is/unit-testing/)
7. [O que é Integration Testing?](https://www.ibm.com/br-pt/think/topics/integration-testing)
8. [O que é o teste de ponta a ponta (E2E)?](https://www.ibm.com/br-pt/think/topics/end-to-end-testing)