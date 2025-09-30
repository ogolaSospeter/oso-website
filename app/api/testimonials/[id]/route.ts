import { NextRequest, NextResponse } from 'next/server';
import { 
  getEmployeeTestimonialById, 
  updateEmployeeTestimonial, 
  deleteEmployeeTestimonial 
} from '@/lib/repositories/employeeTestimonials';
import { 
  getClientTestimonialById, 
  updateClientTestimonial, 
  deleteClientTestimonial 
} from '@/lib/repositories/clientTestimonials';
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');

  let testimonial = null;
  if (type === 'employee') {
    testimonial = await getEmployeeTestimonialById(params.id);
  } else if (type === 'client') {
    testimonial = await getClientTestimonialById(params.id);
  }

  if (!testimonial) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(testimonial);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const data = await req.json();

  let testimonial = null;
  if (type === 'employee') {
    testimonial = await updateEmployeeTestimonial(params.id, data);
  } else if (type === 'client') {
    testimonial = await updateClientTestimonial(params.id, data);
  }

  if (!testimonial) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(testimonial);
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")

    if (!type || !["client", "employee"].includes(type)) {
      return NextResponse.json(
        { error: "Invalid testimonial type" },
        { status: 400 }
      )
    }

    await prisma.testimonial.delete({
      where: {
        id: params.id,
        type: type as "client" | "employee",
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting testimonial:", error)
    return NextResponse.json(
      { error: "Failed to delete testimonial" },
      { status: 500 }
    )
  }
} 