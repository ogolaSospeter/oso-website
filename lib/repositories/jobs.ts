import { PrismaClient, Job } from '@prisma/client';
const prisma = new PrismaClient();

export async function getAllJobs(): Promise<Job[]> {
  return prisma.job.findMany({
    orderBy: {
      datePosted: 'desc'
    }
  });
}

export async function getJobById(id: string): Promise<Job | null> {
  return prisma.job.findUnique({ where: { id } });
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  return prisma.job.findUnique({ where: { slug } });
}

export async function getActiveJobs(): Promise<Job[]> {
  return prisma.job.findMany({ where: { status: 'active' } });
}

export async function addJob(job: any): Promise<Job> {
  return prisma.job.create({
    data: {
      ...job,
      datePosted: new Date(job.datePosted),
      dateClosing: new Date(job.dateClosing),
    }
  });
}

export async function updateJob(id: string, job: any): Promise<Job> {
  return prisma.job.update({
    where: { id },
    data: {
      slug: job.slug,
      title: job.title,
      description: job.description,
      requirements: JSON.stringify(job.requirements),
      qualifications: JSON.stringify(job.qualifications),
      responsibilities: JSON.stringify(job.responsibilities),
      jobType: job.jobType,
      remuneration: job.remuneration,
      datePosted: job.datePosted,
      dateClosing: job.dateClosing,
      status: job.status
    }
  });
}

export async function deleteJob(id: string): Promise<Job> {
  return prisma.job.delete({ where: { id } });
}

function deserializeJob(row: any) {
  return {
    ...row,
    requirements: JSON.parse(row.requirements),
    qualifications: JSON.parse(row.qualifications),
    responsibilities: JSON.parse(row.responsibilities),
  };
} 