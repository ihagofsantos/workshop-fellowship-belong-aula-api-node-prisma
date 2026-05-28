// Define ambiente de teste
process.env.NODE_ENV = 'test';

import '@jest/globals';
import { setupDatabase, teardownDatabase, cleanupDatabase } from './src/tests/setup';

/**
 * Setup global para testes de integração.
 *
 * Este arquivo é executado antes de todos os testes e configura:
 * - Banco de dados separado para testes
 * - Limpeza automática entre testes
 * - Desconexão ao finalizar todos os testes
 */

// Configura o banco antes de todos os testes
beforeAll(async () => {
  await setupDatabase();
});

// Limpa o banco após cada teste
afterEach(async () => {
  await cleanupDatabase();
});

// Fecha conexão após todos os testes
afterAll(async () => {
  await teardownDatabase();
});
