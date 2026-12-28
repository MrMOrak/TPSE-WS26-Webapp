import { NextResponse, type NextRequest } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:8000';

/** Asks the backend, because only the backend knows whether a session is still valid. */
async function isLoggedIn(request: NextRequest): Promise<boolean> {
  const session = request.cookies.get('session');
  if (!session) return false; // no cookie, so there is nothing to ask
  try {
    const response = await fetch(`${BACKEND_URL}/auth/status`, {
      headers: { Cookie: `session=${session.value}` },
    });
    return response.ok;
  } catch {
    return false; // backend not reachable
  }
}

/** Next.js runs this before every page: without a valid session, only the login page is reachable. */
export async function proxy(request: NextRequest) {
  const loggedIn = await isLoggedIn(request);
  const isLoginPage = request.nextUrl.pathname === '/login';

  if (!loggedIn && !isLoginPage) return NextResponse.redirect(new URL('/login', request.url));
  if (loggedIn && isLoginPage) return NextResponse.redirect(new URL('/', request.url));
  return NextResponse.next();
}

export const config = {
  // Skip /api (the backend protects itself), Next.js internals and files with an extension (images, icons)
  matcher: ['/((?!api/|_next/|.*\\..*).*)'],
};