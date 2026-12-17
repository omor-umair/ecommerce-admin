import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.product.deleteMany({});
  console.log("All products deleted.");
}

main().finally(() => prisma.$disconnect());