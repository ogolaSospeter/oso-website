const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Drop the entire schema
  await prisma.$executeRaw`DROP SCHEMA public CASCADE;`;

  // Recreate the schema
  await prisma.$executeRaw`CREATE SCHEMA public;`;

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 