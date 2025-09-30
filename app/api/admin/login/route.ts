import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { cookies } from "next/headers"
import { sign } from "jsonwebtoken"

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export async function POST(req: NextRequest) {
  try {
    const { usernameOrEmail, password } = await req.json();
    
    if (!usernameOrEmail || !password) {
      return NextResponse.json({ error: 'Username/Email and password are required' }, { status: 400 });
    }

    // Find admin by either username or email
    const admin = await prisma.admin.findFirst({
      where: {
        OR: [
          { username: usernameOrEmail },
          { email: usernameOrEmail }
        ]
      }
    });

    if (!admin) {
      return NextResponse.json({ error: 'Invalid Admin Credentials' }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password_hash);

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid Admin Credentials' }, { status: 401 });
    }

    // Create JWT token
    const token = sign(
      { 
        id: admin.id,
        username: admin.username,
        email: admin.email
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Set cookie
    (await
      // Set cookie
      cookies()).set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 0.5 // 30 minutes
    });

    // Return user data without sensitive information
    return NextResponse.json({
      id: admin.id,
      username: admin.username,
      email: admin.email
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

