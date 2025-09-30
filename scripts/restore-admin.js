const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  try {
    // Create admin user with original credentials
    const password_hash = await bcrypt.hash('Admin@2025', 10);
    const admin = await prisma.admin.create({
      data: {
        username: 'Admin',
        email: 'admin@ososoftnova.com',
        password_hash: password_hash
      }
    });
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main(); 