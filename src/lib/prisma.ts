import { PrismaClient } from '@prisma/client';

// Satu instance PrismaClient per proses (hindari koneksi berlebih saat HMR dev).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (import.meta.env.DEV) globalForPrisma.prisma = prisma;
