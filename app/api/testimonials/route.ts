import { NextRequest, NextResponse } from 'next/server';
import { getEmployeeTestimonials, addEmployeeTestimonial } from '@/lib/repositories/employeeTestimonials';
import { getClientTestimonials, addClientTestimonial } from '@/lib/repositories/clientTestimonials';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const clientTestimonials = await prisma.clientTestimonial.findMany({
      orderBy: { id: "desc" },
    })

    const employeeTestimonials = await prisma.employeeTestimonial.findMany({
      orderBy: { id: "desc" },
    })

    return NextResponse.json({
      clientTestimonials,
      employeeTestimonials,
    })
  } catch (error) {
    console.error("Error fetching testimonials:", error)
    return NextResponse.json(
      { error: "Failed to fetch testimonials" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { type, name, role, content, image, author, position, quote, imageSrc } = data

    if (type === "client") {
      const testimonial = await prisma.clientTestimonial.create({
        data: {
          id: crypto.randomUUID(),
          author,
          position,
          quote,
          imageSrc,
        },
      })
      return NextResponse.json(testimonial)
    } else if (type === "employee") {
      const testimonial = await prisma.employeeTestimonial.create({
        data: {
          id: crypto.randomUUID(),
          name,
          role,
          content,
          image,
        },
      })
      return NextResponse.json(testimonial)
  } else {
      return NextResponse.json(
        { error: "Invalid testimonial type" },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error("Error creating testimonial:", error)
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 500 }
    )
  }
} 