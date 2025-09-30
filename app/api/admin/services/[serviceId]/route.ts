import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"

interface Params {
  params: {
    serviceId: string
  }
}

export async function PUT(req: Request, { params }: Params) {
  try {
  
    const body = await req.json()
    const { title, slug, description, overview, benefits, process, technologies, icon, image } = body

    if (!title || !slug || !description) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const service = await prisma.service.update({
      where: {
        id: params.serviceId,
      },
      data: {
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
    console.error("[SERVICE_PUT]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: Params) {
  try {
  
    const service = await prisma.service.delete({
      where: {
        id: params.serviceId,
      },
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error("[SERVICE_DELETE]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
} 