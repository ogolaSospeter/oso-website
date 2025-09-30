const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    // Update the admin user with an email
    const admin = await prisma.admin.update({
      where: { username: 'Admin' },
      data: {
        email: 'admin@ososoftnova.com'
      }
    });
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main(); 