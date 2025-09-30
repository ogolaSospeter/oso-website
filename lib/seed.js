const db = require('./db').default;

// Jobs data (copied from app/data/jobs.ts)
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
  },
];

// Projects data (copied from app/data/projects.ts)
const projectsData = [
  {
    id: 'e-commerce-platform',
    slug: 'e-commerce',
    title: 'E-Commerce Platform',
    description: 'A comprehensive online shopping solution with advanced features including product management, payment processing, and customer analytics.',
    category: 'Web Development',
    image: '/optimized/logo.png',
    caseStudyUrl: '/portfolio/e-commerce',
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

// Testimonials from homepage
const testimonialsData = [
  {
    id: 'testimonial-1',
    quote: 'OSO SOFTNOVA delivered our project on time and exceeded our expectations. Their team was professional and responsive throughout the entire process.',
    author: 'Sarah Johnson',
    position: 'CTO, TechCorp Inc.',
    imageSrc: '/optimized/logo.png',
  },
  {
    id: 'testimonial-2',
    quote: 'Working with OSO SOFTNOVA was a game-changer for our business. Their innovative solutions helped us streamline operations and increase revenue.',
    author: 'Michael Chen',
    position: 'CEO, GrowthStart',
    imageSrc: '/optimized/logo.png',
  },
  {
    id: 'testimonial-3',
    quote: 'The team at OSO SOFTNOVA truly understands our business needs. They\'ve become a trusted partner in our digital transformation journey.',
    author: 'Emily Rodriguez',
    position: 'Director of Digital, InnovateCo',
    imageSrc: '/optimized/logo.png',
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

// Seed jobs
const insertJob = db.prepare(`INSERT OR IGNORE INTO jobs (id, slug, title, description, requirements, qualifications, jobType, remuneration, datePosted, dateClosing, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
for (const job of jobsData) {
  insertJob.run(
    job.id,
    job.slug,
    job.title,
    job.description,
    JSON.stringify(job.requirements),
    JSON.stringify(job.qualifications),
    job.jobType,
    job.remuneration,
    job.datePosted,
    job.dateClosing,
    job.status
  );
}

// Seed projects
const insertProject = db.prepare(`INSERT OR IGNORE INTO projects (id, slug, title, description, image, caseStudyUrl, tags, orderIndex) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
let orderIndex = 1;
for (const project of projectsData) {
  insertProject.run(
    project.id,
    project.slug,
    project.title,
    project.description,
    project.image,
    project.caseStudyUrl,
    JSON.stringify(project.tags || []),
    orderIndex++
  );
}

// Seed testimonials
const insertTestimonial = db.prepare(`INSERT OR IGNORE INTO testimonials (id, author, position, quote, imageSrc) VALUES (?, ?, ?, ?, ?)`);
for (const t of testimonialsData) {
  insertTestimonial.run(
    t.id,
    t.author,
    t.position,
    t.quote,
    t.imageSrc
  );
}

// Seed services
const insertService = db.prepare(`INSERT OR IGNORE INTO services (id, slug, title, description, overview, image, benefits, process, technologies) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
for (const s of servicesData) {
  insertService.run(
    s.id,
    s.slug,
    s.title,
    s.description,
    s.overview,
    s.image,
    JSON.stringify(s.benefits),
    JSON.stringify(s.process),
    JSON.stringify(s.technologies)
  );
}

// Seed team
const insertTeam = db.prepare(`INSERT OR IGNORE INTO team (id, name, role, image, bio, shortBio, department, socialLinks, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
for (const t of teamData) {
  insertTeam.run(
    t.id,
    t.name,
    t.role,
    t.image,
    t.bio,
    t.shortBio,
    t.department,
    JSON.stringify(t.socialLinks),
    t.featured
  );
}

const adminId = 'admin-1';
const username = 'Ogola Sospeter';
const passwordHash = '$2b$10$q6O6NEAsHDdbnbnbyXlYzedmNqixCTh3W8ue.KdoC5TyrcCTknfeO';
db.prepare(
  `INSERT OR IGNORE INTO admins (id, username, password_hash) VALUES (?, ?, ?)`
).run(adminId, username, passwordHash);