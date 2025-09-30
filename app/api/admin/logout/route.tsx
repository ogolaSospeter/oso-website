import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

//Handle admin logout and redirect to login page
export async function DELETE(req: NextRequest) {
    try {
      // Clear the auth token cookie
      (await cookies()).set("auth-token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: -1 // Expire the cookie immediately
      });
  
      return NextResponse.json({ message: 'Logged out successfully' });
    } catch (error) {
      console.error("Logout error:", error);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  }