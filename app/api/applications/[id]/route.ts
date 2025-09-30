import { NextRequest, NextResponse } from 'next/server';
import { getApplicationById, deleteApplication } from '@/lib/repositories/jobApplications';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const app = await getApplicationById(params.id);
  if (!app) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(app);
}


export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  await deleteApplication(params.id);
  return NextResponse.json({ success: true });
} 