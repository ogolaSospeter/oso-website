import { NextRequest, NextResponse } from 'next/server';
import { getAllProjects, addProject } from '@/lib/repositories/projects';

export async function GET() {
  const projects = await getAllProjects();
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  await addProject(data);
  return NextResponse.json({ success: true });
} 