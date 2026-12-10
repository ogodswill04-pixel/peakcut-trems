import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(
      new URL("/?instagram=cancelled", request.url)
    );
  }

  return NextResponse.json({
    message: "Instagram authorization received.",
    status: "Token exchange still needs to be configured.",
  });
}
