import { MongoClient, type Db } from 'mongodb';

/**
 * Koneksi MongoDB (driver resmi) untuk seluruh data keuangan DompetHijau.
 * URI diambil dari MONGODB_URI di .env. Nama database diambil dari path URI;
 * jika URI tidak menyertakan nama database, gunakan MONGODB_DB atau "dompethijau".
 */

const globalForMongo = globalThis as unknown as {
  __dhMongoClient?: Promise<MongoClient>;
  __dhMongoUri?: string;
};

function resolveMongoUri(): string {
  if (!process.env.MONGODB_URI) {
    try {
      // Node >= 20.12: muat .env saat server produksi dijalankan langsung.
      process.loadEnvFile?.('.env');
    } catch {
      /* .env mungkin tidak ada (mis. di platform yang mengisi env langsung) */
    }
  }
  const fromVite = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.MONGODB_URI;
  const uri = process.env.MONGODB_URI || fromVite || '';
  if (!uri) throw new Error('MONGODB_URI belum dikonfigurasi di .env');
  return uri;
}

function resolveDbName(uri: string): string {
  try {
    const path = new URL(uri).pathname.replace(/^\//, '').trim();
    if (path) return decodeURIComponent(path);
  } catch {
    /* abaikan */
  }
  return process.env.MONGODB_DB || 'dompethijau';
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = resolveMongoUri();
  if (!globalForMongo.__dhMongoClient || globalForMongo.__dhMongoUri !== uri) {
    globalForMongo.__dhMongoUri = uri;
    globalForMongo.__dhMongoClient = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10_000,
    })
      .connect()
      .catch((error) => {
        globalForMongo.__dhMongoClient = undefined;
        globalForMongo.__dhMongoUri = undefined;
        throw error;
      });
  }
  return globalForMongo.__dhMongoClient;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  const uri = resolveMongoUri();
  return client.db(resolveDbName(uri));
}
