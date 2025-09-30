import { NextRequest, NextResponse } from 'next/server';
import { getAllTeamMembers, getTeamsByDepartment, addTeamMember, updateTeamMember, deleteTeamMember, getTeamMemberById } from '@/lib/repositories/teams';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const department = searchParams.get('department');
  if (department) {
    const teams = await getTeamsByDepartment(department as any);
    return NextResponse.json(teams);
  }
  const teams = await getAllTeamMembers();
  return NextResponse.json(teams);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  const id = data.id || uuidv4();
  await addTeamMember({ ...data, id });
  return NextResponse.json({ success: true, id });
}

export async function PUT(req: NextRequest) {
  const data = await req.json();
  if (!data.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await updateTeamMember(data.id, data);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await deleteTeamMember(id);
  return NextResponse.json({ success: true });
} 