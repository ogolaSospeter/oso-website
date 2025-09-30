const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Create ClientTestimonial table
  await prisma.$executeRaw`
    CREATE TABLE IF NOT EXISTS "ClientTestimonial" (
      "id" TEXT PRIMARY KEY,
      "author" TEXT NOT NULL,
      "position" TEXT NOT NULL,
      "quote" TEXT NOT NULL,
      "imageSrc" TEXT NOT NULL
    );
  `;

  // Populate ClientTestimonial with sample data
  await prisma.$executeRaw`
    INSERT INTO "ClientTestimonial" ("id", "author", "position", "quote", "imageSrc") VALUES
      ('1', 'Sarah Chen', 'Long-time Customer', 'OSO SOFTNOVA has transformed our digital presence. Their team''s expertise and dedication have helped us achieve remarkable growth in our online operations.', '/placeholder.jpg?height=100&width=100'),
      ('2', 'Michael Rodriguez', 'Repeat Client', 'Working with OSO SOFTNOVA has been a game-changer for our business. Their innovative solutions and technical expertise have helped us stay ahead of the competition.', '/placeholder.jpg?height=100&width=100'),
      ('3', 'Emma Thompson', 'Referral Partner', 'The team at OSO SOFTNOVA consistently delivers exceptional results. Their attention to detail and commitment to quality make them our go-to technology partner.', '/placeholder.jpg?height=100&width=100'),
      ('4', 'John Smith', 'Freelance Developer', 'OSO SOFTNOVA provided excellent support and resources that helped me deliver high-quality projects on time.', '/placeholder.jpg?height=100&width=100'),
      ('5', 'Lisa Johnson', 'Independent Consultant', 'The collaboration with OSO SOFTNOVA was seamless and professional. Their team''s expertise was invaluable to our project success.', '/placeholder.jpg?height=100&width=100');
  `;

  // Create EmployeeTestimonial table
  await prisma.$executeRaw`
    CREATE TABLE IF NOT EXISTS "EmployeeTestimonial" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL,
      "role" TEXT NOT NULL,
      "image" TEXT NOT NULL,
      "content" TEXT NOT NULL
    );
  `;

  // Populate EmployeeTestimonial with sample data
  await prisma.$executeRaw`
    INSERT INTO "EmployeeTestimonial" ("id", "name", "role", "image", "content") VALUES
      ('1', 'Alex Johnson', 'Senior Developer', '/placeholder.jpg?height=100&width=100', 'Working at OSO SOFTNOVA has been incredibly rewarding. I''ve had the opportunity to work on challenging projects that have helped me grow both professionally and personally. The collaborative culture and supportive team make this a great place to build a career.'),
      ('2', 'Maya Rodriguez', 'UX/UI Designer', '/placeholder.jpg?height=100&width=100', 'The best thing about OSO SOFTNOVA is how much they value creativity and innovation. I''m encouraged to explore new design approaches and push boundaries. The feedback culture helps me continuously improve my skills while working on exciting projects for diverse clients.'),
      ('3', 'Daniel Kim', 'Project Manager', '/placeholder.jpg?height=100&width=100', 'The leadership at OSO SOFTNOVA truly cares about employee growth and well-being. I''ve been supported in pursuing professional development opportunities, and the work-life balance is excellent. It''s refreshing to work at a company that genuinely values its people.'),
      ('4', 'Sophia Lee', 'QA Engineer', '/placeholder.jpg?height=100&width=100', 'The quality assurance process at OSO SOFTNOVA is top-notch. I appreciate the emphasis on thorough testing and continuous improvement, which ensures we deliver reliable products to our clients.'),
      ('5', 'James Wilson', 'DevOps Engineer', '/placeholder.jpg?height=100&width=100', 'The DevOps practices at OSO SOFTNOVA are cutting-edge. I enjoy the challenge of optimizing our deployment pipelines and infrastructure, which directly contributes to our team''s efficiency and success.');
  `;

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 