import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function createPrisma() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  let client;
  if (url && authToken) {
    client = createClient({ url, authToken });
  } else {
    client = createClient({ url: "file:prisma/dev.db" });
  }

  const adapter = new PrismaLibSql(client);
  return new PrismaClient({ adapter } as never);
}

export const prisma = globalForPrisma.prisma || createPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
