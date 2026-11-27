import { NextResponse } from "next/server";
import { getJwtFromCookie } from "@/lib/jwtCookie";

async function handler(request, { params }) {
  const { path } = await params;
  const token = await getJwtFromCookie();

  if (!token) {
    return NextResponse.json({ msg: "Unauthorized!" }, { status: 401 });
  }

  const { search } = new URL(request.url);
  const hasBody = !["GET", "HEAD"].includes(request.method);

  let response;

  try {
    response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/${path.join("/")}${search}`,
      {
        method: request.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: hasBody ? await request.text() : undefined,
        cache: "no-store",
      }
    );
  } catch (error) {
    console.error("Proxy request failed:", error);

    return NextResponse.json(
      { msg: "Unable to reach the StudioNest server." },
      { status: 502 }
    );
  }

  // Some upstream errors may not return JSON, so fall back gracefully
  const data = await response.json().catch(() => ({
    msg: "Unexpected response from the StudioNest server.",
  }));

  return NextResponse.json(data, { status: response.status });
}

export {
  handler as GET,
  handler as POST,
  handler as PATCH,
  handler as DELETE,
};
