import { PrismaClient } from '@prisma/client';
import { registerPrismaClient, clearPrismaClient } from '../shared/database/prisma';

// Cliente Prisma para testes
let prisma: PrismaClient;

/**
 * Cria e retorna o cliente Prisma para testes.
 * Usa um banco SQLite em memória para isolamento completo.
 */
export function getTestPrismaClient(): PrismaClient {
  if (!prisma) {
    // Usa SQLite em memória para testes
    process.env.DATABASE_URL = 'file:./test.db?connection_limit=1';
    prisma = new PrismaClient({
      log: ['error', 'warn'],
    });
  }

  return prisma;
}

/**
 * Limpa todas as tabelas do banco de dados de testes.
 * Executa após cada teste para garantir isolamento.
 */
export async function cleanupDatabase(): Promise<void> {
  const client = getTestPrismaClient();

  // Limpa a tabela Product em ordem de dependências
  await client.product.deleteMany();
}

/**
 * Configura o banco de dados antes dos testes.
 * Executa uma vez antes de todos os testes.
 */
export async function setupDatabase(): Promise<void> {
  const { execSync } = require('child_process');

  try {
    // Cria e conecta o cliente de testes
    const client = getTestPrismaClient();
    await client.$connect();

    // Registra o cliente no módulo prisma.ts para garantir que todos usem a mesma instância
    registerPrismaClient(client);

    // Executa as migrations do Prisma para criar as tabelas
    // Usa db push para sincronizar o schema com o banco de testes
    execSync('npx prisma db push --skip-generate', {
      stdio: 'inherit',
      env: { ...process.env, DATABASE_URL: 'file:./test.db?connection_limit=1' }
    });
  } catch (error) {
    console.error('Erro ao configurar banco de dados de testes:', error);
    throw error;
  }
}

/**
 * Fecha a conexão com o banco de dados.
 * Executa após todos os testes.
 */
export async function teardownDatabase(): Promise<void> {
  const client = getTestPrismaClient();

  try {
    await client.$disconnect();

    // Limpa o cliente registrado
    clearPrismaClient();
  } catch (error) {
    console.error('Erro ao fechar conexão com banco de dados:', error);
    throw error;
  }
}

// Exporta o cliente para uso nos testes
export { getTestPrismaClient as prismaTest };
