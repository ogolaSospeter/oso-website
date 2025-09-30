import { NextRequest, NextResponse } from 'next/server';
import { getApplicationByJobIdAndEmailOrPhone } from '@/lib/repositories/jobApplications';

export async function POST(req: NextRequest) {
  try {
    const { jobId, email, contactAddress } = await req.json();

    if (!jobId || (!email && !contactAddress)) {
      return NextResponse.json({ error: 'Missing jobId or contact info' }, { status: 400 });
    }

    const existing = await getApplicationByJobIdAndEmailOrPhone(jobId, email, contactAddress);
    return NextResponse.json({ alreadyApplied: !!existing }, { status: 200 });
  } catch (error) {
    console.error('Error during duplicate check:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
