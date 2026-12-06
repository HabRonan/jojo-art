import fs from 'node:fs';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import type { PgDatabase } from 'drizzle-orm/pg-core';
import { bootstrap } from './bootstrap';
import * as schema from './schema';

export type DB = PgDatabase<any, typeof schema>;

const g = globalThis as unknown as { __jkDb?: Promise<DB> };

async function init(): Promise<DB> {
  const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  let db: DB;

  if (url) {
    db = drizzleNeon(neon(url), { schema }) as unknown as DB;
  } else {
    if (process.env.VERCEL) {
      throw new Error('DATABASE_URL is not set. Connect a Neon database to this Vercel project, then redeploy.');
    }
    // Local development with no setup: a real Postgres running inside Node, saved to .data/
    const { PGlite } = await import('@electric-sql/pglite');
    const { drizzle } = await import('drizzle-orm/pglite');
    fs.mkdirSync('./.data', { recursive: true });
    db = drizzle(new PGlite('./.data/pglite'), { schema }) as unknown as DB;
  }

  await bootstrap(db);
  return db;
}

/** One connection per server process. */
export function getDb(): Promise<DB> {
  return (g.__jkDb ??= init().catch((err) => {
    g.__jkDb = undefined;
    throw err;
  }));
}

export { schema };
