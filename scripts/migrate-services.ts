import { PrismaClient } from '@prisma/client';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const prisma = new PrismaClient();

async function migrateServices() {
  try {
    // Open SQLite database
    const db = await open({
      filename: './db/database.db',
      driver: sqlite3.Database
    });

    // Get all services from SQLite
    const services = await db.all('SELECT * FROM services');

    // Migrate each service to Prisma
    for (const service of services) {
      try {
        await prisma.service.create({
          data: {
            id: service.id,
            title: service.title,
            slug: service.slug,
            description: service.description,
            overview: service.overview || null,
            image: service.image || null,
            benefits: service.benefits ? JSON.stringify(service.benefits) : null,
            process: service.process ? JSON.stringify(service.process) : null,
            technologies: service.technologies ? JSON.stringify(service.technologies) : null,
            icon: service.icon || null
          }
        });
      } catch (error) {
        console.error(`Error migrating service ${service.title}:`, error);
      }
    }
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

migrateServices(); 