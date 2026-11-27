import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { JWT_COOKIE } from "@/lib/jwtCookie";

export async function DELETE() {
  const cookieStore = await cookies();

  cookieStore.delete(JWT_COOKIE);

  return NextResponse.json({ message: "Token cleared." });
}
