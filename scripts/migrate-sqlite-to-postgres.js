const sqlite3 = require('sqlite3').verbose();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const path = require('path');

const sqlitePath = path.join(__dirname, '../db/database.db');

async function migrate() {
  const db = new sqlite3.Database(sqlitePath);

  const getAll = (query) =>
    new Promise((resolve, reject) => {
      db.all(query, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

  try {
    // === Admins ===
    const admins = await getAll('SELECT * FROM admins');
    for (const a of admins) {
      await prisma.admin.create({
        data: {
          id: a.id,
          username: a.username,
          password_hash: a.password_hash,
        },
      });
    }

    // === Jobs ===
    const jobs = await getAll('SELECT * FROM jobs');
    for (const j of jobs) {
      await prisma.job.create({
        data: {
          id: j.id,
          slug: j.slug,
          title: j.title,
          description: j.description,
          requirements: j.requirements ? JSON.parse(j.requirements) : null,  // Handle null values
          qualifications: j.qualifications ? JSON.parse(j.qualifications) : null,  // Handle null values
          jobType: j.jobType,
          remuneration: j.remuneration,
          datePosted: j.datePosted ? new Date(j.datePosted) : null,
          dateClosing: j.dateClosing ? new Date(j.dateClosing) : null,
          status: j.status,
        },
      });
    }

    // === Job Applications ===
    const apps = await getAll('SELECT * FROM job_applications');
    for (const a of apps) {
      await prisma.jobApplication.create({
        data: {
          id: a.id,
          jobId: a.jobId,
          name: a.name,
          email: a.email,
          resumeUrl: a.resumeUrl || null, // Handle null values
          coverLetterUrl: a.coverLetterUrl || null, // Handle null values
          submittedAt: a.submittedAt ? new Date(a.submittedAt) : null,
          contactAddress: a.contactAddress || null, // Handle null values
        },
      });
    }

    // === Projects ===
    const projects = await getAll('SELECT * FROM projects');
    for (const p of projects) {
      await prisma.project.create({
        data: {
          id: p.id,
          slug: p.slug,
          title: p.title,
          description: p.description,
          image: p.image || null,  // Handle null values
          caseStudyUrl: p.caseStudyUrl || null,  // Handle null values
          tags: p.tags ? JSON.parse(p.tags) : null, // Handle null values
          orderIndex: p.orderIndex || null, // Handle null values
          category: p.category || null, // Handle null values
        },
      });
    }

    // === Services ===
    const services = await getAll('SELECT * FROM services');
    for (const s of services) {
      await prisma.service.create({
        data: {
          id: s.id,
          slug: s.slug,
          title: s.title,
          description: s.description,
          overview: s.overview || null, // Handle null values
          benefits: s.benefits || null, // Handle null values
          process: s.process || null, // Handle null values
          technologies: s.technologies || null, // Handle null values
          icon: s.icon || null, // Handle null values
          image: s.image || null, // Handle null values
        },
      });
    }

    // === Team ===
    const team = await getAll('SELECT * FROM team');
    for (const t of team) {
      await prisma.team.create({
        data: {
          id: t.id,
          name: t.name,
          role: t.role,
          image: t.image || null,  // Handle null values
          bio: t.bio || null,  // Handle null values
          shortBio: t.shortBio || null,  // Handle null values
          department: t.department || null,  // Handle null values
          socialLinks: t.socialLinks ? JSON.parse(t.socialLinks) : null,  // Handle null values
          featured: !!t.featured,
        },
      });
    }

    // === Testimonials ===
    const testimonials = await getAll('SELECT * FROM testimonials');
    for (const t of testimonials) {
      await prisma.testimonial.create({
        data: {
          id: t.id,
          author: t.author,
          position: t.position || null, // Handle null values
          quote: t.quote,
          imageSrc: t.imageSrc || null, // Handle null values
        },
      });
    }
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    db.close();
    await prisma.$disconnect();
  }
}

migrate();




// const sqlite3 = require('sqlite3').verbose();
// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();
// const path = require('path');

// const sqlitePath = path.join(__dirname, '../db/database.db');

// async function migrate() {
//   const db = new sqlite3.Database(sqlitePath);

//   const getAll = (query) =>
//     new Promise((resolve, reject) => {
//       db.all(query, [], (err, rows) => {
//         if (err) reject(err);
//         else resolve(rows);
//       });
//     });

//   try {
//     // === Admins ===
//     const admins = await getAll('SELECT * FROM admins');
//     for (const a of admins) {
//       await prisma.admin.create({
//         data: {
//           id: a.id,
//           username: a.username,
//           password_hash: a.password_hash,
//         },
//       });
//     }

//     // === Jobs ===
//     const jobs = await getAll('SELECT * FROM jobs');
//     for (const j of jobs) {
//       await prisma.job.create({
//         data: {
//           id: j.id,
//           slug: j.slug,
//           title: j.title,
//           description: j.description,
//           requirements: JSON.parse(j.requirements),
//           qualifications: JSON.parse(j.qualifications),
//           jobType: j.jobType,
//           remuneration: j.remuneration,
//           datePosted: new Date(j.datePosted),
//           dateClosing: new Date(j.dateClosing),
//           status: j.status,
//         },
//       });
//     }

//     // === Job Applications ===
//     const apps = await getAll('SELECT * FROM job_applications');
//     for (const a of apps) {
//       await prisma.jobApplication.create({
//         data: {
//           id: a.id,
//           jobId: a.jobId,
//           name: a.name,
//           email: a.email,
//           resumeUrl: a.resumeUrl || undefined,
//           coverLetterUrl: a.coverLetterUrl || undefined,
//           submittedAt: new Date(a.submittedAt),
//           contactAddress: a.contactAddress || undefined,
//         },
//       });
//     }

//     // === Projects ===
//     const projects = await getAll('SELECT * FROM projects');
//     for (const p of projects) {
//       await prisma.project.create({
//         data: {
//           id: p.id,
//           slug: p.slug,
//           title: p.title,
//           description: p.description,
//           image: p.image || undefined,
//           caseStudyUrl: p.caseStudyUrl || undefined,
//           tags: p.tags ? JSON.parse(p.tags) : undefined,
//           orderIndex: p.orderIndex || undefined,
//           category: p.category || undefined,
//         },
//       });
//     }

//     // === Services ===
//     const services = await getAll('SELECT * FROM services');
//     for (const s of services) {
//       await prisma.service.create({
//         data: {
//           id: s.id,
//           slug: s.slug,
//           title: s.title,
//           description: s.description,
//           overview: s.overview || undefined,
//           benefits: s.benefits || undefined,
//           process: s.process || undefined,
//           technologies: s.technologies || undefined,
//           icon: s.icon || undefined,
//           image: s.image || undefined,
//         },
//       });
//     }

//     // === Team ===
//     const team = await getAll('SELECT * FROM team');
//     for (const t of team) {
//       await prisma.team.create({
//         data: {
//           id: t.id,
//           name: t.name,
//           role: t.role,
//           image: t.image || undefined,
//           bio: t.bio || undefined,
//           shortBio: t.shortBio || undefined,
//           department: t.department || undefined,
//           socialLinks: t.socialLinks ? JSON.parse(t.socialLinks) : undefined,
//           featured: !!t.featured,
//         },
//       });
//     }

//     // === Testimonials ===
//     const testimonials = await getAll('SELECT * FROM testimonials');
//     for (const t of testimonials) {
//       await prisma.testimonial.create({
//         data: {
//           id: t.id,
//           author: t.author,
//           position: t.position || undefined,
//           quote: t.quote,
//           imageSrc: t.imageSrc || undefined,
//         },
//       });
//     }

//   } catch (error) {
//     console.error('❌ Migration failed:', error);
//   } finally {
//     db.close();
//     await prisma.$disconnect();
//   }
// }

// migrate();
