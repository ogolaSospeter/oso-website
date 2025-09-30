// app/api/admin/register/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
  }

  const existing = await prisma.admin.findUnique({ where: { username } });
  if (existing) {
    return NextResponse.json({ error: 'Username already exists' }, { status: 409 });
  }

  const password_hash = await bcrypt.hash(password, 10);

  const newAdmin = await prisma.admin.create({
    data: { username, password_hash },
  });

  return NextResponse.json({
    success: true,
    admin: { id: newAdmin.id, username: newAdmin.username },
  });
}
