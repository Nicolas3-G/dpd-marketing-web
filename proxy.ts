import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  const embedded = request.nextUrl.pathname.startsWith('/survey') && request.nextUrl.searchParams.get('embed') === 'app';
  headers.set('x-dpd-app-embed', embedded ? '1' : '0');
  const android = request.nextUrl.searchParams.get('platform') === 'android' || /Android/i.test(request.headers.get('user-agent') ?? '');
  headers.set('x-dpd-android-embed', embedded && android ? '1' : '0');
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: '/survey/:path*' };
