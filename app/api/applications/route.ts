import { NextRequest, NextResponse } from 'next/server';
import { addApplication, getAllApplications } from '@/lib/repositories/jobApplications';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      id,
      name,
      email,
      contactAddress,
      jobId,
      coverLetterUrl,
      resumeUrl,
      submittedAt,
    } = body;

    if (!name || !email || !contactAddress || !jobId || !coverLetterUrl || !resumeUrl || !submittedAt) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const application = {
      id,
      name,
      email,
      contactAddress,
      jobId,
      resumeUrl,
      coverLetterUrl,
      status: 'pending',
      submittedAt,
    };

    const result = await addApplication(application);
    return NextResponse.json({ success: true, result }, { status: 200 });
  } catch (error) {
    console.error('DB insert error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const applications = await getAllApplications();
    return NextResponse.json({ applications }, { status: 200 });
  } catch (error) {
    console.error('Error fetching applications:', error);
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}