// prisma.config.ts
import "dotenv/config"
import { defineConfig } from "prisma/config"

export default defineConfig({
  schema: "prisma/schema.prisma",

  // Remove this entire block — it's invalid in Prisma 6+
  // migrations: { path: "prisma/migrations" },

  engine: "classic",
  datasource: {
    url: process.env.DATABASE_URL,
  },
})
