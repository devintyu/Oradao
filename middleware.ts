import { NextRequest, NextResponse } from 'next/server';

// Routes that require authentication
const PROTECTED_PATHS = [
  '/dashboard',
  '/reading/oracle',
  '/compatibility',
  '/account',
];

// Routes only for unauthenticated users
const AUTH_ONLY_PATHS = ['/sign-in', '/sign-up', '/forgot-password'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authCookie = request.cookies.get('oradao_auth')?.value;
  const isAuthenticated = Boolean(authCookie);

  const isProtected = PROTECTED_PATHS.some(p => pathname.startsWith(p));
  const isAuthOnly = AUTH_ONLY_PATHS.some(p => pathname.startsWith(p));

  if (isProtected && !isAuthenticated) {
    const url = request.nextUrl.clone();
    url.pathname = '/sign-in';
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthOnly && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/reading/oracle/:path*',
    '/compatibility/:path*',
    '/account/:path*',
    '/sign-in',
    '/sign-up',
    '/forgot-password',
  ],
};
