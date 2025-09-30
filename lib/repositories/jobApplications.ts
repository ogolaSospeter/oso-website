import { PrismaClient, JobApplication, Prisma } from '@prisma/client';
const prisma = new PrismaClient();

export async function getAllApplications(): Promise<JobApplication[]> {
  return prisma.jobApplication.findMany({

  orderBy: {
    submittedAt: 'desc'
  }
  });
}

export async function getApplicationsByJobId(jobId: string): Promise<JobApplication[]> {
  return prisma.jobApplication.findMany({ where: { jobId } });
}

//get applications by job name
export async function getApplicationsByJobName(name: string): Promise<JobApplication[]> {
  return prisma.jobApplication.findMany({
    where: {name
      
    }
  });
}

export async function getApplicationById(id: string): Promise<JobApplication | null> {
  return prisma.jobApplication.findUnique({ where: { id } });
}

export function addApplication(app: any) {
  return prisma.jobApplication.create({
    data: {
      id: app.id,
      jobId: app.jobId,
      name: app.name,
      email: app.email,
      contactAddress: app.contactAddress,
      resumeUrl: app.resumeUrl,
      coverLetterUrl: app.coverLetterUrl,
      submittedAt: app.submittedAt
    }
  });

}

export function deleteApplication(id: string) {
  prisma.jobApplication.delete({ where: { id } });
}

export async function getApplicationByJobIdAndEmailOrPhone(
  jobId: string,
  email: string,
  contactAddress: string
): Promise<JobApplication | null> {
  return prisma.jobApplication.findFirst({
    where: {
      jobId,
      OR: [
        { email },
        { contactAddress }
      ]
    }
  });
}

// export async function getApplicationByJobIdAndEmail(jobId: string, email: string): Promise<JobApplication | null> {
//   return prisma.jobApplication.findFirst({ where: { jobId, email } });
// } 