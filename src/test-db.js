import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pkg from "pg";
import "dotenv/config";
console.log("DB URL =", process.env.DATABASE_URL);

const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function testDB() {
  try {
    const result = await prisma.$queryRaw`SELECT NOW()`;
    console.log("DB Connected Successfully");
    console.log(result);
  } catch (err) {
    console.error("DB Connection Failed");
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

testDB();