import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get("he_founder_session");

  if (!sessionCookie || !sessionCookie.value) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const parts = sessionCookie.value.split(":");
    if (parts.length !== 3) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const [user, timestamp, receivedSig] = parts;
    const expectedUser = process.env.FOUNDER_USERNAME;
    const secret = process.env.FOUNDER_AUTH_SECRET || "fallback_internal_secret";

    if (user !== expectedUser) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const payload = `${user}:${timestamp}`;
    const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("hex");

    const sigMatch = crypto.timingSafeEqual(
      Buffer.from(receivedSig),
      Buffer.from(expectedSig)
    );

    if (!sigMatch) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({ authenticated: true, user });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
