import { seedEmployeeTestimonials } from '../lib/repositories/employeeTestimonials';
import { seedClientTestimonials } from '../lib/repositories/clientTestimonials';

async function main() {
  try {
    await Promise.all([
      seedEmployeeTestimonials(),
      seedClientTestimonials()
    ]);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding testimonials:', error);
    process.exit(1);
  }
}

main(); 