import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"));
  res.cookies.set({ name: "auth-token", value: "", maxAge: 0, httpOnly: true, path: "/" });
  return res;
}

export const dynamic = "force-dynamic";
