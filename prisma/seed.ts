import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

// Jobs data
const jobsData = [
  {
    id: 'senior-full-stack-developer',
    slug: 'senior-full-stack-developer',
    title: 'Senior Full Stack Developer',
    description: 'Lead the development of modern web applications using React, Node.js, and cloud technologies. Collaborate with cross-functional teams to deliver high-quality solutions.',
    requirements: [
      '5+ years experience in full stack development',
      'Expertise in React, Node.js, and TypeScript',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Strong problem-solving and communication skills',
      'Ability to mentor junior developers',
    ],
    qualifications: [
      'Bachelor\'s degree in Computer Science or related field',
      'Proven track record of delivering production-grade applications',
      'Experience with CI/CD and DevOps practices',
    ],
    responsibilities: [
      'Lead development of new features and improvements',
      'Mentor junior developers and conduct code reviews',
      'Collaborate with product and design teams',
      'Ensure code quality and best practices',
    ],
        jobType: 'Full-time',
    remuneration: '$4,000 - $6,000/month (negotiable)',
    datePosted: '2024-06-01',
    dateClosing: '2024-07-01',
    status: 'closed',
  },
  {
    id: 'ux-ui-designer',
        slug: 'ux-ui-designer',
        title: 'UX/UI Designer',
    description: 'Design intuitive and visually appealing user interfaces for web and mobile applications. Work closely with product managers and developers to create seamless user experiences.',
    requirements: [
      '3+ years experience in UI/UX design',
      'Proficiency with Figma, Sketch, or Adobe XD',
      'Strong portfolio of design projects',
      'Understanding of user-centered design principles',
    ],
    qualifications: [
      'Bachelor\'s degree in Design or related field',
      'Excellent communication and teamwork skills',
    ],
    jobType: 'Full-time',
    remuneration: '$2,500 - $4,000/month',
    datePosted: '2024-05-20',
    dateClosing: '2024-06-20',
    status: 'filled',
    responsibilities: [
      'Conduct user research and usability testing',
      'Create wireframes, prototypes, and high-fidelity designs',
      'Collaborate with developers to implement designs',
      'Stay updated on design trends and best practices',
    ],
  },
  {
    id: 'mobile-app-developer',
    slug: 'mobile-app-developer',
    title: 'Mobile App Developer',
    description: 'Develop and maintain cross-platform mobile applications using React Native and Flutter. Collaborate with designers and backend engineers to deliver high-quality mobile experiences.',
    requirements: [
      '2+ years experience in mobile app development',
      'Experience with React Native and/or Flutter',
      'Familiarity with REST APIs and mobile UI patterns',
    ],
    qualifications: [
      'Bachelor\'s degree in Computer Science or related field',
      'Portfolio of published mobile apps',
    ],
    jobType: 'Contract',
    remuneration: '$2,000 - $3,500/month (project-based)',
    datePosted: '2024-06-05',
    dateClosing: '2024-07-05',
    status: 'closed',
    responsibilities: [
      'Design and implement mobile app features',
      'Optimize app performance and user experience',
      'Collaborate with backend developers to integrate APIs',
      'Test and debug applications on multiple devices',
    ],
  },
  {
    id: 'volunteer-developer-2025',
    slug: 'volunteer-developer-2025',
    title: 'Volunteer Developer (Summer 2025)',
    description: 'Support the development team in coding, testing, documentation, and UI/UX improvements. Gain hands-on experience in a collaborative, real-world software environment.',
    requirements: [
      'Current undergraduate student in Computer Science or related field',
      'Good understanding of UI/UX design principles',
      'Experience with at least 2 frontend frameworks (e.g., React, Vue, Angular, Svelte)',
      'Basic knowledge of backend technologies (Node.js, Express, or similar)',
      'Strong communication and teamwork skills',
      'Eagerness to learn and contribute to real projects',
    ],
    qualifications: [
      'Portfolio or examples of previous projects (personal, academic, or open source)',
      'Familiarity with version control (Git)',
      'Ability to work independently and as part of a team',
    ],
    jobType: 'Internship',
    remuneration: 'Volunteer (unpaid, with mentorship and certificate upon completion)',
    datePosted: '2025-06-01',
    dateClosing: '2025-06-10',
    status: 'closed',
    responsibilities: [
      'Assist in coding and debugging tasks',
      'Participate in code reviews and team meetings',
      'Contribute to UI/UX design improvements',
      'Document code and project processes',
      'Learn from experienced developers and contribute to team projects',
    ],
  },
  {
    id: 'co-founder-2025',
    slug: 'co-founder-2025',
    title: 'Co-Founder (Technical/Business)',
    description: 'Join as a Co-Founder to help shape the vision, strategy, and execution of our growing tech company. This is a unique opportunity to take a leadership role, drive innovation, and make a significant impact from the ground up.',
    requirements: [
      'Entrepreneurial mindset with a passion for building and scaling startups',
      'Strong background in either technology (software engineering, product development) or business (operations, marketing, sales)',
      'Proven leadership and decision-making skills',
      'Excellent communication and networking abilities',
      'Ability to commit significant time and energy to the venture',
      'Experience in fundraising, partnerships, or business development is a plus',
    ],
    qualifications: [
      'Bachelor\'s degree or higher in a relevant field (or equivalent experience)',
      'Track record of launching or growing a business, product, or team',
      'Visionary thinking and a collaborative spirit',
    ],
        jobType: 'Full-time',
    remuneration: 'Equity-based (significant ownership stake, negotiable)',
    datePosted: '2024-06-10',
    dateClosing: '2024-12-31',
    status: 'active',
    responsibilities: [
      'Define and execute the company\'s vision and strategy',
      'Lead product development and innovation efforts',
      'Build and manage a high-performing team',
      'Drive business development, partnerships, and fundraising efforts',
      'Represent the company in industry events and networking opportunities',
      'Foster a culture of collaboration, creativity, and excellence',
    ],
  },
];

// Projects data
const projectsData = [
  {
    id: 'e-commerce-platform',
    slug: 'e-commerce',
    title: 'E-Commerce Platform',
    description: 'A comprehensive online shopping solution with advanced features including product management, payment processing, and customer analytics.',
    category: 'Web Development',
    image: '/optimized/logo.png',
    caseStudyUrl: '/portfolio/e-commerce',
    tags: ['E-commerce', 'Web Development', 'Payment Processing'],
    orderIndex: 1,
  },
  {
    id: 'healthcare-app',
    slug: 'healthcare-app',
    title: 'Healthcare App',
    description: 'Mobile application for patient management and telemedicine, enabling secure video consultations and medical record access.',
    category: 'Mobile Development',
    image: '/optimized/health.png',
    caseStudyUrl: '/portfolio/healthcare-app',
  },
  {
    id: 'fintech-solution',
    slug: 'fintech-solution',
    title: 'FinTech Solution',
    description: 'Secure financial management platform with AI-powered insights, transaction monitoring, and regulatory compliance features.',
    category: 'Enterprise Software',
    image: '/optimized/finance.png',
    caseStudyUrl: '/portfolio/fintech-solution',
  },
  {
    id: 'logistics-system',
    slug: 'logistics-system',
    title: 'Logistics Management System',
    description: 'End-to-end logistics management solution with real-time tracking, route optimization, and inventory management.',
    category: 'Enterprise Software',
    image: '/optimized/logo.png',
    caseStudyUrl: '/portfolio/logistics-system',
  },
  {
    id: 'educational-platform',
    slug: 'educational-platform',
    title: 'Educational Platform',
    description: 'Online learning platform with course management, interactive content, and progress tracking for students and educators.',
        category: 'Web Development',
    image: '/optimized/education.png',
    caseStudyUrl: '/portfolio/educational-platform',
  },
  {
    id: 'fitness-app',
    slug: 'fitness-app',
    title: 'Fitness Tracking App',
    description: 'Mobile application for tracking workouts, nutrition, and health metrics with personalized recommendations.',
        category: 'Mobile Development',
    image: '/optimized/fitness.png',
    caseStudyUrl: '/portfolio/fitness-app',
  },
];

// Testimonials data
const clienttestimonialsData = [
  {
    id: 'testimonial-1',
    name: 'Sarah Johnson',
    role: 'CTO',
    company: 'TechCorp Inc.',
    content: 'OSO SOFTNOVA delivered our project on time and exceeded our expectations. Their team was professional and responsive throughout the entire process.',
    image: '/optimized/logo.png',
    type: 'client',
  },
  {
    id: 'testimonial-2',
    name: 'Michael Chen',
    role: 'CEO',
    company: 'GrowthStart',
    content: 'Working with OSO SOFTNOVA was a game-changer for our business. Their innovative solutions helped us streamline operations and increase revenue.',
    image: '/optimized/logo.png',
    type: 'client',
  },
  {
    id: 'testimonial-3',
    name: 'Emily Rodriguez',
    role: 'Director of Digital',
    company: 'InnovateCo',
    content: 'The team at OSO SOFTNOVA truly understands our business needs. They\'ve become a trusted partner in our digital transformation journey.',
    image: '/optimized/logo.png',
    type: 'client',
  },
];

// Employee testimonials data
const employeetestimonialsData = [
  {
    id: 'testimonial-1',
    name: 'John Doe',
    role: 'Software Engineer',
    content: 'Working at OSO SOFTNOVA has been an incredible experience. The team is supportive, and the projects are challenging and rewarding.',
    image: '/optimized/logo.png',
    type: 'employee',
  },
  {
    id: 'testimonial-2',
    name: 'Jane Smith',
    role: 'UI/UX Designer',
    content: 'I love the creative freedom I have at OSO SOFTNOVA. The company values innovation and encourages us to push boundaries in design.',
    image: '/optimized/logo.png',
    type: 'employee',
  },
  {
    id: 'testimonial-3',
    name: 'Alice Johnson',
    role: 'Project Manager',
    content: 'The collaborative culture at OSO SOFTNOVA makes every project enjoyable. We work together to achieve great results for our clients.',
    image: '/optimized/logo.png',
    type: 'employee',
  },
];

// Services data
const servicesData = [
  {
    id: 'web-development',
        slug: 'web-development',
        title: 'Web Development',
    description: 'Custom websites and web applications built with cutting-edge technologies',
    overview: 'We build scalable, secure, and high-performance web solutions tailored to your business needs.',
    image: '/optimized/web.png',
    benefits: [
      'Responsive and modern design',
      'SEO optimized',
      'Fast and secure',
    ],
    process: [
      'Requirement analysis',
      'UI/UX design',
      'Development',
      'Testing & QA',
      'Deployment',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'mobile-apps',
    slug: 'mobile-apps',
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile apps for iOS and Android',
    overview: 'We create high-quality mobile applications for both iOS and Android platforms.',
    image: '/optimized/mobile.png',
    benefits: [
      'Cross-platform support',
      'Smooth user experience',
      'App store deployment',
    ],
    process: [
      'Concept & wireframing',
      'UI/UX design',
      'Development',
      'Testing',
      'Launch',
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    id: 'cloud-solutions',
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services',
    overview: 'We help businesses migrate to and scale on the cloud securely and efficiently.',
    image: '/optimized/cloud.png',
    benefits: [
      'Scalable infrastructure',
      'Cost-effective',
      'High availability',
    ],
    process: [
      'Assessment',
      'Planning',
      'Migration',
      'Optimization',
    ],
    technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes'],
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'User-centered design that enhances user experience and engagement',
    overview: 'Our design team crafts intuitive and engaging interfaces for web and mobile.',
    image: '/optimized/uiux.png',
    benefits: [
      'User research',
      'Wireframing & prototyping',
      'Usability testing',
    ],
    process: [
      'Research',
      'Wireframing',
      'Prototyping',
      'Testing',
    ],
    technologies: ['Figma', 'Sketch', 'Adobe XD'],
  },
  {
    id: 'custom-software',
    slug: 'custom-software',
    title: 'Custom Software',
    description: 'Bespoke software solutions tailored to your specific business requirements',
    overview: 'We develop custom software to solve unique business challenges.',
    image: '/optimized/custom.png',
    benefits: [
      'Tailored to your needs',
      'Scalable architecture',
      'Ongoing support',
    ],
    process: [
      'Consultation',
      'Design',
      'Development',
      'Deployment',
    ],
    technologies: ['Node.js', 'Python', 'Java', 'C#'],
  },
  {
    id: 'ai-ml',
    slug: 'ai-ml',
    title: 'AI & ML Solutions',
    description: 'Intelligent applications powered by artificial intelligence and machine learning',
    overview: 'We build AI-powered solutions to automate and optimize your business processes.',
    image: '/optimized/aiml.png',
    benefits: [
      'Data-driven insights',
      'Process automation',
      'Predictive analytics',
    ],
    process: [
      'Data collection',
      'Model development',
      'Integration',
      'Monitoring',
    ],
    technologies: ['TensorFlow', 'PyTorch', 'scikit-learn', 'Python'],
  },
];

// Team data
const teamData = [
  {
    id: "ogola-sospeter",
    name: "Ogola Sospeter",
    role: "CEO & Founder",
    image: "/optimized/founder.jpg",
    bio: "With over 5 years of experience in Software Development, Software Engineering and Business Leadership, Ogola founded OSO SOFTNOVA with a vision to create innovative solutions that drive business growth. His expertise in strategic planning and technology implementation helps our clients achieve their digital transformation goals.",
    shortBio: "With over 5 years of experience in Software Development, Software Engineering and Business Leadership.",
    department: "leadership",
    socialLinks: { linkedin: "https://linkedin.com/in/ogola-sospeter", twitter: "https://twitter.com/ogolasospeter" },
    featured: 1
  },
  {
    id: "maria-rodriguez",
    name: "Maria Rodriguez",
    role: "CTO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "A technology visionary with expertise in cloud architecture and AI solutions, Maria leads our technical strategy and ensures we stay at the forefront of innovation. With a background in enterprise solutions and emerging technologies, she guides our development teams to create scalable, future-proof applications.",
    shortBio: "A technology visionary with expertise in cloud architecture and AI solutions.",
    department: "leadership",
    socialLinks: { linkedin: "https://linkedin.com/in/maria-rodriguez", github: "https://github.com/mariarodriguez" },
    featured: 1
  },
  {
    id: "michael-chen",
    name: "Michael Chen",
    role: "COO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "With a background in operations and business strategy, Michael oversees our day-to-day operations and ensures efficient delivery of our services to clients. His focus on operational excellence and process optimization helps maintain our high standards of quality and client satisfaction.",
    shortBio: "Expert in operations and business strategy, ensuring efficient delivery of our services.",
    department: "leadership",
    socialLinks: { linkedin: "https://linkedin.com/in/michael-chen", twitter: "https://twitter.com/michaelchen" },
    featured: 0
  },
  {
    id: "sarah-wilson",
    name: "Sarah Wilson",
    role: "CFO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Sarah brings 10+ years of financial expertise to OSO SOFTNOVA, overseeing all financial operations and strategic planning. Her ability to align financial strategies with business objectives ensures our sustainable growth and ability to invest in innovation.",
    shortBio: "Financial expert guiding our long-term growth and investment strategies.",
    department: "leadership",
    socialLinks: { linkedin: "https://linkedin.com/in/sarah-wilson" },
    featured: 0
  },
  {
    id: "david-chen",
    name: "David Chen",
    role: "Lead Developer",
    image: "/placeholder.svg?height=200&width=200",
    bio: "Full-stack developer with a passion for creating elegant, efficient code and solving complex technical challenges. David leads our development team, overseeing architecture decisions and ensuring code quality across all projects.",
    shortBio: "Full-stack developer with a passion for creating elegant, efficient code.",
    department: "development",
    socialLinks: { github: "https://github.com/davidchen", linkedin: "https://linkedin.com/in/david-chen" },
    featured: 1
  },
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    role: "Frontend Developer",
    image: "/placeholder.svg?height=200&width=200",
    bio: "Specializes in creating responsive, user-friendly interfaces with expertise in React, Vue, and modern CSS frameworks. Sarah's attention to detail and user-centric approach results in intuitive and engaging user experiences.",
    shortBio: "Expert in creating responsive interfaces with modern frontend frameworks.",
    department: "development",
    socialLinks: { github: "https://github.com/sarahjohnson", linkedin: "https://linkedin.com/in/sarah-johnson" },
    featured: 0
  },
  {
    id: "alex-kumar",
    name: "Alex Kumar",
    role: "Backend Developer",
    image: "/placeholder.svg?height=200&width=200",
    bio: "Expert in building scalable backend systems with Node.js, Python, and cloud infrastructure services. Alex specializes in database optimization, API development, and serverless architectures.",
    shortBio: "Expert in building scalable backend systems and cloud infrastructure.",
    department: "development",
    socialLinks: { github: "https://github.com/alexkumar", linkedin: "https://linkedin.com/in/alex-kumar" },
    featured: 0
  },
];

async function main() {
  try {
    // Create admin user
    const hashedPassword = await bcrypt.hash('WhoBeThat🤣😂', 10);
    const admin = await prisma.admin.create({
      data: {
        id: 'admin-1',
        username: 'Ogola Sospeter',
        email: 'ososoftnovasolutions@gmail.com',
        password_hash: hashedPassword
      }
    });

    // Create jobs
    for (const job of jobsData) {
      const createdJob = await prisma.job.create({
        data: {
          id: job.id,
          slug: job.slug,
          title: job.title,
          description: job.description,
          requirements: JSON.stringify(job.requirements),
          qualifications: JSON.stringify(job.qualifications),
          responsibilities: JSON.stringify(job.responsibilities),
          jobType: job.jobType,
          remuneration: job.remuneration,
          datePosted: new Date(job.datePosted),
          dateClosing: new Date(job.dateClosing),
          status: job.status,
        }
      });
    }

    // Create projects
    let orderIndex = 1;
    for (const project of projectsData) {
      const createdProject = await prisma.project.create({
        data: {
          id: project.id,
          slug: project.slug,
          title: project.title,
          description: project.description,
          category: project.category,
          image: project.image,
          caseStudyUrl: project.caseStudyUrl,
          tags: JSON.stringify(project.tags || []),
          orderIndex: orderIndex++,
        }
      });
    }

    // Create client testimonials
    for (const testimonial of clienttestimonialsData) {
      const createdTestimonial = await prisma.clientTestimonial.create({
        data: {
          id: testimonial.id,
          author: testimonial.name,
          imageSrc: testimonial.image,
          position: testimonial.role + (testimonial.company ? ` - ${testimonial.company}` : ''),
          quote: testimonial.content,
        }
      });
    }

    // Create employee testimonials
    for (const testimonial of employeetestimonialsData) {
      const createdTestimonial = await prisma.employeeTestimonial.create({
    data: {
          id: testimonial.id,
          name: testimonial.name,
          role: testimonial.role,
          content: testimonial.content,
          image: testimonial.image,
        }
      });
    }

    // Create services
    for (const service of servicesData) {
      const createdService = await prisma.service.create({
        data: {
          id: service.id,
          slug: service.slug,
          title: service.title,
          description: service.description,
          overview: service.overview,
          image: service.image,
          benefits: JSON.stringify(service.benefits),
          process: JSON.stringify(service.process),
          technologies: JSON.stringify(service.technologies),
        }
      });
    }

    // Create team members
    for (const member of teamData) {
      const createdMember = await prisma.team.create({
        data: {
          id: member.id,
          name: member.name,
          role: member.role,
          image: member.image,
          bio: member.bio,
          shortBio: member.shortBio,
          department: member.department,
          socialLinks: JSON.stringify(member.socialLinks),
          featured: Boolean(member.featured),
        }
      });
    }

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
