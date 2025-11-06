import { NextResponse } from "next/server";

export async function POST(request) {
  const { email, password } = await request.json();

  const valid = email === "user@example.com" && password === "password123";
  if (!valid) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  // Demo cookie for 1 day
  res.cookies.set({
    name: "auth-token",
    value: "demo-token",
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24
  });
  return res;
}

export const dynamic = "force-dynamic";
