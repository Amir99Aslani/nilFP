import 'server-only';
import mongoose from 'mongoose';

// One shared connection. In dev, Next reloads modules often, so the cache lives on globalThis.
type MongooseCache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

const g = globalThis as typeof globalThis & { _mongoose?: MongooseCache };
const cache: MongooseCache = g._mongoose ?? (g._mongoose = { conn: null, promise: null });

export async function connectDB() {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');

  cache.promise ??= mongoose.connect(uri);
  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null; // let the next request try again
    throw error;
  }
  return cache.conn;
}
