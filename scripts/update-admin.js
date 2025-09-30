const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  try {
    // Delete all existing admin users
    await prisma.admin.deleteMany();

    // Create new admin user
    const password_hash = await bcrypt.hash('Admin@2025', 10);
    const admin = await prisma.admin.create({
      data: {
        username: 'Admin',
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