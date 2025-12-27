import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["error", "warn"],
});

// Prevent multiple instances in development (Next.js / Nodemon hot reload)
if (process.env.NODE_ENV !== "production") global.prisma = global.prisma || prisma;

export default prisma;
