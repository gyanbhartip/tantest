import { drizzle } from 'drizzle-orm/node-postgres';
import { env } from '../env';
import * as schema from './schema.ts';

export const db = drizzle(env.VITE_DB_URL, { schema });
