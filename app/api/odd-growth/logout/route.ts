import { NextRequest, NextResponse } from 'next/server';
import { readConfig, REVIEW_PATH } from '@/lib/odd-growth/config';
import { SESSION_COOKIE, sessionCookieOptions } from '@/lib/odd-growth/session';

export async function POST(request: NextRequest) {
  const config = readConfig();
  const response = NextResponse.redirect(
    new URL(REVIEW_PATH, config?.appUrl || request.url),
  );
  response.cookies.set(SESSION_COOKIE, '', sessionCookieOptions(0));
  return response;
}
