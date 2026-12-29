import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    const expectedUser = process.env.FOUNDER_USERNAME;
    const expectedPass = process.env.FOUNDER_PASSWORD;
    const secret = process.env.FOUNDER_AUTH_SECRET || "fallback_internal_secret";

    if (!expectedUser || !expectedPass) {
      return NextResponse.json(
        { success: false, error: "Founders credentials not configured on server" },
        { status: 500 }
      );
    }

    // Constant-time comparison to avoid timing attacks
    const userMatch = crypto.timingSafeEqual(
      Buffer.from(username || ""),
      Buffer.from(expectedUser)
    );
    const passMatch = crypto.timingSafeEqual(
      Buffer.from(password || ""),
      Buffer.from(expectedPass)
    );

    if (!userMatch || !passMatch) {
      return NextResponse.json(
        { success: false, error: "Access Denied: Invalid Founders Credentials" },
        { status: 401 }
      );
    }

    // Sign a cryptographically verified token
    const timestamp = Date.now();
    const payload = `${expectedUser}:${timestamp}`;
    const signature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
    const token = `${payload}:${signature}`;

    // Set secure HTTP-only cookie
    const cookieStore = cookies();
    cookieStore.set("he_founder_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return NextResponse.json({ success: true, message: "Founders vault unlocked" });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Invalid credentials format" },
      { status: 401 }
    );
  }
}
