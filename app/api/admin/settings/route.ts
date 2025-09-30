import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET() {
  try {
    const settings = await prisma.settings.findFirst()
    return NextResponse.json(settings)
  } catch (error) {
    console.error("[SETTINGS_GET]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const {
      siteName,
      siteDescription,
      contactEmail,
      supportEmail,
      phoneNumber,
      address,
      facebookUrl,
      twitterUrl,
      linkedinUrl,
      instagramUrl,
      enableBlog,
      enableTestimonials,
      enableNewsletter,
      maintenanceMode,
      themeMode,
      lightThemeColor,
      darkThemeColor,
    } = body

    const settings = await prisma.settings.upsert({
      where: {
        id: "1", // We'll use a single settings record
      },
      update: {
        siteName,
        siteDescription,
        contactEmail,
        supportEmail,
        phoneNumber,
        address,
        facebookUrl,
        twitterUrl,
        linkedinUrl,
        instagramUrl,
        enableBlog,
        enableTestimonials,
        enableNewsletter,
        maintenanceMode,
        themeMode,
        lightThemeColor,
        darkThemeColor,
      },
      create: {
        id: "1",
        siteName,
        siteDescription,
        contactEmail,
        supportEmail,
        phoneNumber,
        address,
        facebookUrl,
        twitterUrl,
        linkedinUrl,
        instagramUrl,
        enableBlog,
        enableTestimonials,
        enableNewsletter,
        maintenanceMode,
        themeMode,
        lightThemeColor,
        darkThemeColor,
      },
    })

    return NextResponse.json(settings)
  } catch (error) {
    console.error("[SETTINGS_PUT]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
} 