import { NextResponse } from "next/server";

const DIRECT_ACCESS_CODE = "SATMASTERY2026";

export async function POST(request: Request) {
  const formData = await request.formData();
  const code = String(formData.get("code") ?? "").trim();
  const origin = new URL(request.url).origin;

  if (code !== DIRECT_ACCESS_CODE) {
    return NextResponse.redirect(`${origin}/auth?direct=invalid`);
  }

  const response = NextResponse.redirect(`${origin}/dashboard`);
  response.cookies.set({
    name: "sat_direct_access",
    value: "1",
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });

  return response;
}
