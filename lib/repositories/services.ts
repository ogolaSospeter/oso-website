import { PrismaClient, Service } from '@prisma/client';
const prisma = new PrismaClient();

export async function getAllServices(): Promise<Service[]> {
  const rows = await prisma.service.findMany();
  return rows.map(deserializeService);
}

export async function getServiceBySlug(slug: string) {
  const row = await prisma.service.findFirst({
    where: {
      slug: slug,
    },
  });
  return row ? deserializeService(row) : null;
}

function deserializeService(row: any) {
  return {
    ...row,
    benefits: row.benefits ? JSON.parse(row.benefits) : [],
    process: row.process ? JSON.parse(row.process) : [],
    technologies: row.technologies ? JSON.parse(row.technologies) : [],
  };
} 