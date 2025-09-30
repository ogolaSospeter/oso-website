import { NextRequest, NextResponse } from 'next/server';
import { getAllJobs, addJob, getJobBySlug } from '@/lib/repositories/jobs';
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');
  if (slug) {
    const job = await getJobBySlug(slug);
    return NextResponse.json(job ? [job] : []);
  }
  const jobs = await getAllJobs();
  return NextResponse.json(jobs);
}

export async function POST(request: Request) {
  try {
    const job = await request.json();
    
    // Create the job in the database
    const createdJob = await prisma.job.create({
      data: {
        ...job,
        datePosted: new Date(job.datePosted),
        dateClosing: new Date(job.dateClosing),
      },
    });

    return NextResponse.json(createdJob);
  } catch (error) {
    console.error("Error creating job:", error);
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 }
    );
  }
} 