const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Grant permissions to the database user
  await prisma.$executeRaw`GRANT ALL PRIVILEGES ON SCHEMA public TO your_database_user;`;

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 