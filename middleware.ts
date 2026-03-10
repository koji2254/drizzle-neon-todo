import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, COOKIE_NAME } from '@/lib/auth/jwt'; // ✅ Import from JWT, not Auth

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  // 1. Verify Token
  const verifiedPayload = token ? await verifyToken(token) : null;

  // 2. Redirect if missing or invalid
  if (!verifiedPayload) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/login';
    // Optional: save the original URL to redirect back after login
    url.searchParams.set('next', request.nextUrl.pathname); 
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'], 
};
