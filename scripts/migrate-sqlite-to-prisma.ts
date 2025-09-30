import { PrismaClient } from '@prisma/client';
import Database from 'better-sqlite3';

const prisma = new PrismaClient();
const sqliteDb = new Database('../db/database.db'); // Adjust path if needed


interface TestimonialRow {
  id: string;
  author: string;
  position: string;
  quote: string;
  imageSrc: string;
}

interface JobRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  requirements: string;
  qualifications: string;
  jobType: string;
  remuneration: string;
  datePosted: string;  // Or `Date` if properly parsed
  dateClosing: string; // Or `Date`
  status: string;
}

interface JobApplicationRow {
  id: string;
  jobId: string;
  name: string;
  email: string;
  contactAddress: string;
  resumeUrl: string;
  coverLetterUrl: string;
  submittedAt: string; // Or `Date`
}

interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  overview: string;
  benefits: string;
  process: string;
  technologies: string;
  icon: string;
  image: string;
}

interface TeamRow {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  shortBio: string;
  department: string;
  socialLinks: string;
  featured: boolean;
}

interface AdminRow {
  id: string;
  username: string;
  password_hash: string;
}

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  image: string;
  caseStudyUrl: string;
  tags: string;
  orderIndex: number;
}



async function migrateProjects() {
  const rows = sqliteDb.prepare('SELECT * FROM projects').all() as ProjectRow[];
  for (const row of rows) {
    await prisma.project.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        slug: row.slug,
        title: row.title,
        description: row.description,
        category: row.category,
        image: row.image,
        caseStudyUrl: row.caseStudyUrl,
        tags: typeof row.tags === 'string' ? row.tags : JSON.stringify(row.tags || []),
        orderIndex: row.orderIndex || 0,
      },
    });
  }
}

async function migrateTestimonials() {
  const rows = sqliteDb.prepare('SELECT * FROM testimonials').all() as TestimonialRow[];
  for (const row of rows) {
    await prisma.testimonial.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        author: row.author,
        position: row.position,
        quote: row.quote,
        imageSrc: row.imageSrc,
      },
    });
  }
}

async function migrateJobs() {
  const rows = sqliteDb.prepare('SELECT * FROM jobs').all() as JobRow[];
  for (const row of rows) {
    await prisma.job.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        slug: row.slug,
        title: row.title,
        description: row.description,
        requirements: row.requirements,
        qualifications: row.qualifications,
        jobType: row.jobType,
        remuneration: row.remuneration,
        datePosted: row.datePosted,
        dateClosing: row.dateClosing,
        status: row.status,
      },
    });
  }
}

async function migrateJobApplications() {
  const rows = sqliteDb.prepare('SELECT * FROM job_applications').all() as JobApplicationRow[];
  for (const row of rows) {
    await prisma.jobApplication.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        jobId: row.jobId,
        name: row.name,
        email: row.email,
        contactAddress: row.contactAddress,
        resumeUrl: row.resumeUrl,
        coverLetterUrl: row.coverLetterUrl,
        submittedAt: row.submittedAt,
      },
    });
  }
}

async function migrateServices() {
  const rows = sqliteDb.prepare('SELECT * FROM services').all () as ServiceRow[];
  for (const row of rows) {
    await prisma.service.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        slug: row.slug,
        title: row.title,
        description: row.description,
        overview: row.overview,
        benefits: row.benefits,
        process: row.process,
        technologies: row.technologies,
        icon: row.icon,
        image: row.image,
      },
    });
  }
}

async function migrateTeam() {
  const rows = sqliteDb.prepare('SELECT * FROM team').all() as TeamRow[];
  for (const row of rows) {
    await prisma.team.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        name: row.name,
        role: row.role,
        image: row.image,
        bio: row.bio,
        shortBio: row.shortBio,
        department: row.department,
        socialLinks: row.socialLinks,
        featured: !!row.featured,
      },
    });
  }
  ('Team migrated!');
}

async function migrateAdmins() {
  const rows = sqliteDb.prepare('SELECT * FROM admins').all() as AdminRow[];
  for (const row of rows) {
    await prisma.admin.upsert({
      where: { id: row.id },
      update: {},
      create: {
        id: row.id,
        username: row.username,
        password_hash: row.password_hash,
      },
    });
  }
}

async function main() {
  await migrateProjects();
  await migrateTestimonials();
  await migrateJobs();
  await migrateJobApplications();
  await migrateServices();
  await migrateTeam();
  await migrateAdmins();
  await prisma.$disconnect();
  sqliteDb.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}); 