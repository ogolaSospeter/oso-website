-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT NOT NULL, -- JSON array
  qualifications TEXT NOT NULL, -- JSON array
  jobType TEXT NOT NULL,
  remuneration TEXT NOT NULL,
  datePosted TEXT NOT NULL,
  dateClosing TEXT NOT NULL,
  status TEXT NOT NULL
);

-- Job Applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id TEXT PRIMARY KEY,
  jobId TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  contactAddress TEXT,
  resumeUrl TEXT,
  coverLetterUrl TEXT,
  submittedAt TEXT NOT NULL,
  FOREIGN KEY (jobId) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  caseStudyUrl TEXT,
  tags TEXT, -- JSON array
  orderIndex INTEGER
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id TEXT PRIMARY KEY,
  author TEXT NOT NULL,
  position TEXT,
  quote TEXT NOT NULL,
  imageSrc TEXT
);

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  overview TEXT,
  image TEXT,
  benefits TEXT, -- JSON array
  process TEXT, -- JSON array
  technologies TEXT -- JSON array
);

-- Team table
CREATE TABLE IF NOT EXISTS team (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  image TEXT,
  bio TEXT,
  shortBio TEXT,
  department TEXT,
  socialLinks TEXT, -- JSON object
  featured INTEGER DEFAULT 0
); 