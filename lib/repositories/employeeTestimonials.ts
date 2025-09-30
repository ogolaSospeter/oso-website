import { PrismaClient, EmployeeTestimonial } from '@prisma/client';
const prisma = new PrismaClient();

// Initial testimonials data
const initialTestimonials = [
  {
    id: "1",
    name: "Alex Johnson",
    role: "Senior Developer",
    image: "/placeholder.jpg?height=100&width=100",
    content: "Working at OSO SOFTNOVA has been incredibly rewarding. I've had the opportunity to work on challenging projects that have helped me grow both professionally and personally. The collaborative culture and supportive team make this a great place to build a career."
  },
  {
    id: "2",
    name: "Maya Rodriguez",
    role: "UX/UI Designer",
    image: "/placeholder.jpg?height=100&width=100",
    content: "The best thing about OSO SOFTNOVA is how much they value creativity and innovation. I'm encouraged to explore new design approaches and push boundaries. The feedback culture helps me continuously improve my skills while working on exciting projects for diverse clients."
  },
  {
    id: "3",
    name: "Daniel Kim",
    role: "Project Manager",
    image: "/placeholder.jpg?height=100&width=100",
    content: "The leadership at OSO SOFTNOVA truly cares about employee growth and well-being. I've been supported in pursuing professional development opportunities, and the work-life balance is excellent. It's refreshing to work at a company that genuinely values its people."
  }
];

// Function to seed the database with initial testimonials
export async function seedEmployeeTestimonials() {
  try {
    // Check if testimonials already exist
    const existingCount = await prisma.employeeTestimonial.count();
    if (existingCount === 0) {
      // Create all testimonials
      await prisma.employeeTestimonial.createMany({
        data: initialTestimonials,
        skipDuplicates: true,
      });
    } else {
    }
  } catch (error) {
    console.error('Error seeding employee testimonials:', error);
  }
}

// Function to get all employee testimonials
export async function getEmployeeTestimonials(): Promise<EmployeeTestimonial[]> {
  try {
    return await prisma.employeeTestimonial.findMany();
  } catch (error) {
    console.error('Error fetching employee testimonials:', error);
    return [];
  }
}

//Get employee testimonial by ID
export async function getEmployeeTestimonialById(id: string): Promise<EmployeeTestimonial | null> {
  try {
    return await prisma.employeeTestimonial.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error('Error fetching employee testimonial by ID:', error);
    return null;
  }
}

// Function to add a new employee testimonial
export async function addEmployeeTestimonial(testimonial: Omit<EmployeeTestimonial, 'id'>): Promise<EmployeeTestimonial | null> {
  try {
    return await prisma.employeeTestimonial.create({
      data: {
        ...testimonial,
        id: Math.random().toString(36).substr(2, 9), // Generate a random ID
      },
    });
  } catch (error) {
    console.error('Error adding employee testimonial:', error);
    return null;
  }
}

// Function to update an employee testimonial
export async function updateEmployeeTestimonial(id: string, testimonial: Partial<Omit<EmployeeTestimonial, 'id'>>): Promise<EmployeeTestimonial | null> {
  try {
    return await prisma.employeeTestimonial.update({
      where: { id },
      data: testimonial,
    });
  } catch (error) {
    console.error('Error updating employee testimonial:', error);
    return null;
  }
}

// Function to delete an employee testimonial
export async function deleteEmployeeTestimonial(id: string): Promise<boolean> {
  try {
    await prisma.employeeTestimonial.delete({
      where: { id },
    });
    return true;
  } catch (error) {
    console.error('Error deleting employee testimonial:', error);
    return false;
  }
} 