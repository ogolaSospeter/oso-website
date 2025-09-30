import { PrismaClient, Project } from '@prisma/client';
const prisma = new PrismaClient();

export async function getAllProjects(): Promise<Project[]> {
  return prisma.project.findMany({ orderBy: { orderIndex: 'asc' } });
}

export async function getProjectById(id: string): Promise<Project | null> {
  return prisma.project.findUnique({ where: { id } });
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return prisma.project.findUnique({ where: { slug } });
}

export async function addProject(project: any): Promise<Project> {
  return prisma.project.create({ data: project });
}

export async function updateProject(id: string, project: any): Promise<Project> {
  return prisma.project.update({
    where: { id },
    data: project,
  });
}

export async function deleteProject(id: string): Promise<Project> {
  return prisma.project.delete({ where: { id } });
}