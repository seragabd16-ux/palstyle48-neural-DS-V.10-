import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

let dbUrl = process.env.DATABASE_URL;

// Fix URL if it contains unencoded special characters in the password
function fixUrl(urlStr: string | undefined): string {
  if (!urlStr) return '';
  try {
    const url = new URL(urlStr);
    url.password = encodeURIComponent(decodeURIComponent(url.password));
    return url.toString();
  } catch (e) {
    return urlStr;
  }
}

dbUrl = fixUrl(dbUrl);

const pool = new Pool({ connectionString: dbUrl });
const adapter = new PrismaPg(pool);

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') global.prisma = prisma;
