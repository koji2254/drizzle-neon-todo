import { handleGoogleCallback } from "@/lib/auth/google";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");

  if (error) {
    return NextResponse.redirect(
      new URL("/auth/login?error=google_failed", req.url)
    );
  }

  if (!code || !state) {
    return NextResponse.redirect(
      new URL("/auth/login?error=missing_data", req.url)
    );
  }

  try {
    await handleGoogleCallback(code, state);

    return NextResponse.redirect(
      new URL("/dashboard", req.url)
    );
  } catch (err) {
    return NextResponse.redirect(
      new URL("/auth/login?error=auth_error", req.url)
    );
  }
}