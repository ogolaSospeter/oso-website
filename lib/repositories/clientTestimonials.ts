import { PrismaClient, ClientTestimonial } from '@prisma/client';
const prisma = new PrismaClient();

// Initial testimonials data
const initialTestimonials = [
  {
    id: "1",
    author: "Sarah Johnson",
    position: "CTO, TechCorp Inc.",
    quote: "OSO SOFTNOVA delivered our project on time and exceeded our expectations. Their team was professional and responsive throughout the entire process.",
    imageSrc: "/placeholder.jpg?height=100&width=100"
  },
  {
    id: "2",
    author: "Michael Chen",
    position: "CEO, GrowthStart",
    quote: "Working with OSO SOFTNOVA was a game-changer for our business. Their innovative solutions helped us streamline operations and increase revenue.",
    imageSrc: "/placeholder.jpg?height=100&width=100"
  },
  {
    id: "3",
    author: "Emily Rodriguez",
    position: "Director of Digital, InnovateCo",
    quote: "The team at OSO SOFTNOVA truly understands our business needs. They've become a trusted partner in our digital transformation journey.",
    imageSrc: "/placeholder.jpg?height=100&width=100"
  }
];

// Function to seed the database with initial testimonials
export async function seedClientTestimonials() {
  try {
    // Check if testimonials already exist
    const existingCount = await prisma.clientTestimonial.count();
    if (existingCount === 0) {
      // Create all testimonials
      await prisma.clientTestimonial.createMany({
        data: initialTestimonials,
        skipDuplicates: true,
      });
    } else {
    }
  } catch (error) {
    console.error('Error seeding client testimonials:', error);
  }
}

// Function to get all client testimonials
export async function getClientTestimonials(): Promise<ClientTestimonial[]> {
  try {
    return await prisma.clientTestimonial.findMany();
  } catch (error) {
    console.error('Error fetching client testimonials:', error);
    return [];
  }
}

// Function to add a new client testimonial
export async function addClientTestimonial(testimonial: Omit<ClientTestimonial, 'id'>): Promise<ClientTestimonial | null> {
  try {
    return await prisma.clientTestimonial.create({
      data: {
        ...testimonial,
        id: Math.random().toString(36).substr(2, 9), // Generate a random ID
      },
    });
  } catch (error) {
    console.error('Error adding client testimonial:', error);
    return null;
  }
}

// Function to update a client testimonial
export async function updateClientTestimonial(id: string, testimonial: Partial<Omit<ClientTestimonial, 'id'>>): Promise<ClientTestimonial | null> {
  try {
    return await prisma.clientTestimonial.update({
      where: { id },
      data: testimonial,
    });
  } catch (error) {
    console.error('Error updating client testimonial:', error);
    return null;
  }
}

//Get client testimonial by ID
export async function getClientTestimonialById(id: string): Promise<ClientTestimonial | null> {
  try {
    return await prisma.clientTestimonial.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error('Error fetching client testimonial by ID:', error);
    return null;
  }
}

// Function to delete a client testimonial
export async function deleteClientTestimonial(id: string): Promise<boolean> {
  try {
    await prisma.clientTestimonial.delete({
      where: { id },
    });
    return true;
  } catch (error) {
    console.error('Error deleting client testimonial:', error);
    return false;
  }
} 