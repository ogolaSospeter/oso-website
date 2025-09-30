import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET() {
  try {
   
    const services = await prisma.service.findMany({
      orderBy: {
        title: "asc",
      },
    })

    return NextResponse.json(services)
  } catch (error) {
    console.error("[SERVICES_GET]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
 
    const body = await req.json()
    const { title, slug, description, overview, benefits, process, technologies, icon, image } = body

    if (!title || !slug || !description) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const service = await prisma.service.create({
      data: {
        id:slug.toLowerCase(),
        title,
        slug,
        description,
        overview,
        benefits,
        process,
        technologies,
        icon,
        image,
      },
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error("[SERVICES_POST]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
} 