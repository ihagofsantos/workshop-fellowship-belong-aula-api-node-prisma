import { PrismaClient } from "@prisma/client";

// Armazena o cliente Prisma singleton
let prisma: PrismaClient | null = null;

/**
 * Retorna o cliente Prisma singleton.
 * Se estiver em ambiente de teste e um cliente tiver sido registrado,
 * retorna esse cliente. Caso contrário, cria um novo.
 */
function getPrismaClient(): PrismaClient {
  if (prisma) {
    return prisma;
  }

  // Verifica se está em ambiente de teste
  const isTest = process.env.NODE_ENV === 'test' || process.env.DATABASE_URL?.includes('test.db');

  if (isTest) {
    // Em testes, usa o banco de testes
    process.env.DATABASE_URL = 'file:./test.db?connection_limit=1';
    prisma = new PrismaClient({
      log: ['error', 'warn'],
    });
  } else {
    // Em produção/desenvolvimento, usa o cliente padrão
    prisma = new PrismaClient();
  }

  return prisma;
}

/**
 * Registra um cliente Prisma personalizado (usado em testes).
 */
export function registerPrismaClient(client: PrismaClient): void {
  prisma = client;
}

/**
 * Limpa o cliente Prisma registrado (usado em testes).
 */
export function clearPrismaClient(): void {
  prisma = null;
}

// Exporta o cliente singleton
export default getPrismaClient();
