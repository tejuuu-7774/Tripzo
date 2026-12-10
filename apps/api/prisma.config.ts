import dotenv from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, env } from "prisma/config";

const configDirectory = dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: resolve(configDirectory, "../../.env"),
});

const directUrl = process.env.DIRECT_URL?.trim();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { seed: "tsx prisma/seed.ts" },
  datasource: { url: directUrl || env("DATABASE_URL") },
});
