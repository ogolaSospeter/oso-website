import { NextResponse } from "next/server";
import { getServiceBySlug } from "@/lib/repositories/services";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return new NextResponse("Service not found", { status: 404 });
  }

  return NextResponse.json(service);
}
