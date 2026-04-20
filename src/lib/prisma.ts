import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient as SqlitePrismaClient } from "@/generated/prisma/client";
import { PrismaClient as PostgresPrismaClient } from "@/generated/prisma-pg/client";

type AppPrismaClient = SqlitePrismaClient;

// Singleton pattern: avoid exhausting the connection pool during HMR in dev.
const globalForPrisma = globalThis as unknown as {
  prisma: AppPrismaClient | undefined;
};

function getConnectionString(): string {
  const value = process.env.DATABASE_URL;
  if (!value) {
    throw new Error("DATABASE_URL is required");
  }
  return value;
}

function createPrismaClient(): AppPrismaClient {
  const connectionString = getConnectionString();

  if (connectionString.startsWith("file:")) {
    return new SqlitePrismaClient({
      adapter: new PrismaBetterSqlite3({
        url: connectionString.replace(/^file:/, ""),
      }),
    });
  }

  return new PostgresPrismaClient({
    adapter: new PrismaPg({ connectionString }),
  }) as unknown as AppPrismaClient;
}

export const prisma =
  globalForPrisma.prisma ??
  createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
