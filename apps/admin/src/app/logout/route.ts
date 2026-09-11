import { NextResponse } from 'next/server';
import { ADMIN_COOKIE } from '../../lib/auth';

export async function POST(request: Request) {
  const url = new URL('/login', request.url);
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(ADMIN_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
