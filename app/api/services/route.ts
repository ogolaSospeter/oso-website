import { NextRequest, NextResponse } from 'next/server';
import { getAllServices } from '@/lib/repositories/services';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const relatedTo = searchParams.get('relatedTo');
  const limit = parseInt(searchParams.get('limit') || '4');

  const services = await getAllServices();
  
  if (relatedTo) {
    // Filter out the current service and limit the results
    const related = services
      .filter(service => service.slug !== relatedTo)
      .slice(0, limit);
    return NextResponse.json(related);
  }

  return NextResponse.json(services);
} 