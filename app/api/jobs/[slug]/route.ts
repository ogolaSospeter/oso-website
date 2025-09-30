import { NextRequest, NextResponse } from 'next/server';
import { updateJob, deleteJob, getJobById, getJobBySlug } from '@/lib/repositories/jobs';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const resolvedParams = await params;
    const data = await req.json();
    await updateJob(resolvedParams.slug, data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating job:', error);
    return NextResponse.json({ error: true }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const resolvedParams = await params;
    await deleteJob(resolvedParams.slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting job:', error);
    return NextResponse.json({ error: true }, { status: 500 });
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const resolvedParams = await params;
    const job = await getJobBySlug(resolvedParams.slug);
    
    if (!job) {
      return new NextResponse('Job not found', { status: 404 });
    }

    return NextResponse.json(job);
  } catch (error) {
    console.error('Error fetching job:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
} 